// Lazy GLB/WebGL renderer. The Three.js runtime is imported only when a chapter has a verified GLB asset.
(function () {
  'use strict';

  let THREE = null, GLTFLoader = null, FBXLoader = null, OrbitControls = null, KTX2Loader = null, MeshoptDecoder = null, imports = null;
  const mounted = new WeakMap();
  const active = new Set();
  let raf = 0;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEFAULT_CDN_TIMEOUT_MS = 8000;
  const DEFAULT_MODEL_TIMEOUT_MS = 15000;
  const THREE_BASE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0';

  function isHindi() {
    return !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
  }

  function msg(en, hi) {
    return isHindi() ? hi : en;
  }

  function getTimeoutMs(kind) {
    const custom = kind === 'cdn' ? window.VENU_WEBGL_CDN_TIMEOUT_MS : window.VENU_WEBGL_MODEL_TIMEOUT_MS;
    const n = Number(custom);
    if (Number.isFinite(n) && n > 0) return n;
    return kind === 'cdn' ? DEFAULT_CDN_TIMEOUT_MS : DEFAULT_MODEL_TIMEOUT_MS;
  }

  function withTimeout(promise, ms, label) {
    let timer = null;
    const timeoutPromise = new Promise((_, reject) => {
      timer = setTimeout(() => {
        const err = new Error((label || 'Request') + ' timed out after ' + ms + 'ms');
        err.code = 'ETIMEDOUT';
        reject(err);
      }, ms);
    });
    return Promise.race([
      Promise.resolve(promise).finally(() => { if (timer) clearTimeout(timer); }),
      timeoutPromise
    ]);
  }

  function classifyLoadError(error) {
    const code = error && error.code ? String(error.code) : '';
    const text = String((error && error.message) || error || '');
    if (code === 'EWEBGL' || /webgl/i.test(text)) return 'webgl';
    if (code === 'ETIMEDOUT' || /timed out|timeout/i.test(text)) return 'timeout';
    if (code === 'EINVALID' || /invalid|empty|no visible geometry|parse|json|gltf|unexpected token|magic|header/i.test(text)) return 'invalid';
    if ((typeof navigator !== 'undefined' && navigator.onLine === false) || /network|failed to fetch|fetch|load|import|offline|err_/i.test(text)) return 'network';
    return 'unknown';
  }

  function isWebGLAvailable() {
    if (window.VENU_WEBGL_FORCE_UNAVAILABLE) return false;
    if (typeof document === 'undefined') return false;
    try {
      const testCanvas = document.createElement('canvas');
      if (!testCanvas || typeof testCanvas.getContext !== 'function') return false;
      return !!(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'));
    } catch (_) {
      return false;
    }
  }

  function restoreOriginalCanvas(container) {
    if (!container) return;
    const canvas = container.querySelector('canvas.d3c');
    if (canvas) {
      canvas.style.removeProperty('display');
      canvas.style.removeProperty('height');
      canvas.style.removeProperty('visibility');
    }
    const state = mounted.get(container);
    if (state && state.host) {
      state.host.style.display = 'none';
    }
  }

  function assetFor(key) {
    const catalog = window.VENU_MOTION_MODELS;
    const item = catalog && catalog.models && catalog.models[key];
    return item && item.status === 'ready' && item.asset ? item : null;
  }

  function ensureThree() {
    if (THREE && GLTFLoader && OrbitControls) return Promise.resolve();
    const preloaded = window.VENU_THREE_LOADERS;
    if (preloaded && preloaded.THREE && preloaded.GLTFLoader && preloaded.OrbitControls) {
      THREE = preloaded.THREE;
      GLTFLoader = preloaded.GLTFLoader;
      FBXLoader = preloaded.FBXLoader || null;
      OrbitControls = preloaded.OrbitControls;
      KTX2Loader = preloaded.KTX2Loader || null;
      MeshoptDecoder = preloaded.MeshoptDecoder || null;
      return Promise.resolve();
    }
    if (!imports) {
      const cdnTimeout = getTimeoutMs('cdn');
      const importer = typeof window.VENU_THREE_IMPORTER === 'function'
        ? window.VENU_THREE_IMPORTER
        : (url => import(url));
      const coreImports = Promise.all([
        withTimeout(importer(THREE_BASE_URL + '/build/three.module.js'), cdnTimeout, 'Three.js core'),
        withTimeout(importer(THREE_BASE_URL + '/examples/jsm/loaders/GLTFLoader.js'), cdnTimeout, 'GLTFLoader'),
        withTimeout(importer(THREE_BASE_URL + '/examples/jsm/controls/OrbitControls.js'), cdnTimeout, 'OrbitControls')
      ]);
      const optionalImports = Promise.allSettled([
        withTimeout(importer(THREE_BASE_URL + '/examples/jsm/loaders/FBXLoader.js'), cdnTimeout, 'FBXLoader'),
        withTimeout(importer(THREE_BASE_URL + '/examples/jsm/loaders/KTX2Loader.js'), cdnTimeout, 'KTX2Loader'),
        withTimeout(importer(THREE_BASE_URL + '/examples/jsm/libs/meshopt_decoder.module.js'), cdnTimeout, 'MeshoptDecoder')
      ]);
      imports = Promise.all([coreImports, optionalImports]).then(([[three, loader, controls], optResults]) => {
        if (!three || !three.WebGLRenderer || !loader || !loader.GLTFLoader || !controls || !controls.OrbitControls) {
          throw new Error('Three.js CDN modules returned an incomplete response.');
        }
        THREE = three;
        GLTFLoader = loader.GLTFLoader;
        OrbitControls = controls.OrbitControls;
        FBXLoader = optResults[0].status === 'fulfilled' && optResults[0].value ? optResults[0].value.FBXLoader : null;
        KTX2Loader = optResults[1].status === 'fulfilled' && optResults[1].value ? optResults[1].value.KTX2Loader : null;
        MeshoptDecoder = optResults[2].status === 'fulfilled' && optResults[2].value ? optResults[2].value.MeshoptDecoder : null;
      }).catch(error => {
        imports = null;
        THREE = null;
        GLTFLoader = null;
        OrbitControls = null;
        throw error;
      });
    }
    return imports;
  }

  function addEnvironment(scene) {
    const world = new THREE.Group();
    const segments = [];
    const length = 100;
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x78b85b, roughness: 1 });
    const roadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96 });
    const roadTexturePath = window.VENU_MOTION_MODELS && window.VENU_MOTION_MODELS.environment && window.VENU_MOTION_MODELS.environment.roadTexture;
    if (roadTexturePath) {
      new THREE.TextureLoader().load(roadTexturePath, texture => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(1, 12);
        roadMat.map = texture;
        roadMat.needsUpdate = true;
      }, undefined, error => console.warn('[VenuJEE 3D] Supplied road texture unavailable:', error));
    }
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xc7cdd0, roughness: 1 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f0d7 });
    for (let index = -1; index <= 1; index++) {
      const segment = new THREE.Group();
      segment.position.z = index * length;
      const grass = new THREE.Mesh(new THREE.PlaneGeometry(1000, length), grassMat);
      grass.rotation.x = -Math.PI / 2;
      grass.position.y = -0.035;
      grass.receiveShadow = true;
      segment.add(grass);
      // Match the supplied reference: a broad two-lane asphalt road,
      // crisp white lane/edge markings and alternating black-white curbs.
      const roadWidth = 8.6;
      const road = new THREE.Mesh(new THREE.PlaneGeometry(roadWidth, length), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.y = -0.02;
      road.receiveShadow = true;
      segment.add(road);
      [-4.02, 4.02].forEach(x => {
        const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.12, length), lineMat);
        edge.rotation.x = -Math.PI / 2;
        edge.position.set(x, 0.003, 0);
        segment.add(edge);
      });
      for (let z = -48; z < 50; z += 5) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 2.5), lineMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(0, 0.004, z);
        segment.add(dash);
      }
      const curbBlack = new THREE.MeshStandardMaterial({ color: 0x20252b, roughness: 0.95 });
      const curbWhite = new THREE.MeshStandardMaterial({ color: 0xf1f1ec, roughness: 0.95 });
      for (const side of [-1, 1]) {
        for (let z = -49; z < 50; z += 2.5) {
          const curb = new THREE.Mesh(
            new THREE.BoxGeometry(0.34, 0.22, 2.48),
            (Math.round((z + 49) / 2.5) % 2) ? curbWhite : curbBlack
          );
          curb.position.set(side * 4.52, 0.075, z);
          curb.castShadow = true;
          curb.receiveShadow = true;
          segment.add(curb);
        }
      }
      world.add(segment);
      segments.push(segment);
    }
    scene.add(world);
    return { world, segments, length };
  }

  const ROADSIDE_ASSETS = {
    grass: 'https://3d-api.freegameui.net/files/models/nature-terrain-grass-detail-kit/9a486c037a15/glb.glb?dl=1',
    broadleaf: 'https://3d-api.freegameui.net/files/models/nature-tree-broadleaf-kit/d0810ea4c492/glb.glb?dl=1',
    conifer: 'https://3d-api.freegameui.net/files/models/nature-tree-conifer-kit/0c010ff27ae7/glb.glb?dl=1'
  };

  function markFoliage(root) {
    root.traverse(node => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      if (node.material) (Array.isArray(node.material) ? node.material : [node.material]).forEach(mat => {
        if (mat) { mat.side = THREE.DoubleSide; mat.needsUpdate = true; }
      });
    });
  }

  function createFallbackTree(kind) {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 1.8, 8),
      new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.95 })
    );
    trunk.position.y = 0.9;
    group.add(trunk);
    if (kind === 'conifer') {
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.9 });
      [
        { r: 1.35, h: 2.2, y: 2.3 },
        { r: 1.0, h: 1.8, y: 3.4 },
        { r: 0.65, h: 1.4, y: 4.3 }
      ].forEach(tier => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 8), leafMat);
        cone.position.y = tier.y;
        group.add(cone);
      });
    } else {
      const canopyMat = new THREE.MeshStandardMaterial({ color: 0x40916c, roughness: 0.9 });
      const crown = new THREE.Mesh(new THREE.SphereGeometry(1.45, 10, 8), canopyMat);
      crown.position.y = 2.6;
      group.add(crown);
    }
    group.scale.setScalar(1.3);
    return group;
  }

  function createFallbackGrass() {
    const group = new THREE.Group();
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x52b788, roughness: 0.95 });
    for (let i = 0; i < 3; i++) {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 5), bladeMat);
      tuft.position.set((i - 1) * 0.14, 0.21, (i % 2) * 0.1);
      tuft.rotation.z = (i - 1) * 0.18;
      group.add(tuft);
    }
    return group;
  }

  function isValidModelScene(gltf) {
    if (!gltf || !gltf.scene || typeof gltf.scene.traverse !== 'function') return false;
    try {
      const box = new THREE.Box3().setFromObject(gltf.scene);
      return !box.isEmpty();
    } catch (_) {
      return false;
    }
  }

  async function loadRoadsideAssets(state) {
    const loader = new GLTFLoader();
    if (MeshoptDecoder && typeof loader.setMeshoptDecoder === 'function') {
      loader.setMeshoptDecoder(MeshoptDecoder);
    }
    const modelTimeout = getTimeoutMs('model');
    const specs = [
      { key: 'grass', url: ROADSIDE_ASSETS.grass },
      { key: 'broadleaf', url: ROADSIDE_ASSETS.broadleaf },
      { key: 'conifer', url: ROADSIDE_ASSETS.conifer }
    ];
    const results = await Promise.allSettled(
      specs.map(spec => withTimeout(loader.loadAsync(spec.url), modelTimeout, 'Roadside ' + spec.key))
    );
    if (!state.host.isConnected) return;
    const loaded = {};
    const errors = {};
    results.forEach((result, index) => {
      const key = specs[index].key;
      if (result.status === 'fulfilled' && isValidModelScene(result.value)) {
        loaded[key] = result.value.scene;
      } else {
        const reason = result.status === 'rejected' ? result.reason : new Error('Invalid or empty GLB roadside asset');
        errors[key] = classifyLoadError(reason);
        console.warn('[VenuJEE 3D] Roadside asset unavailable (using procedural fallback):', key, reason);
      }
    });

    // Keep the tree kits close enough to the road to be visible in the
    // mobile camera view. Each kit contains several tree species, so use
    // moderate scale and alternate them along both road shoulders.
    const treePlacements = [
      { key: 'broadleaf', side: -1, z: -34, scale: 0.18 },
      { key: 'conifer', side: 1, z: -18, scale: 0.20 },
      { key: 'conifer', side: -1, z: 2, scale: 0.20 },
      { key: 'broadleaf', side: 1, z: 18, scale: 0.18 },
      { key: 'broadleaf', side: -1, z: 38, scale: 0.18 },
      { key: 'conifer', side: 1, z: 42, scale: 0.20 }
    ];
    const fallbackBroadleaf = loaded.broadleaf ? null : createFallbackTree('broadleaf');
    const fallbackConifer = loaded.conifer ? null : createFallbackTree('conifer');
    const fallbackGrass = loaded.grass ? null : createFallbackGrass();

    state.environment.segments.forEach((segment, index) => {
      treePlacements.forEach((placement, placementIndex) => {
        const source = loaded[placement.key] || (placement.key === 'conifer' ? fallbackConifer : fallbackBroadleaf);
        if (!source) return;
        const treeGroup = source.clone(true);
        if (loaded[placement.key]) treeGroup.scale.setScalar(placement.scale);
        const sideJitter = ((index + placementIndex) % 2) * 0.7;
        treeGroup.position.set(placement.side * (11.8 + sideJitter), 0, placement.z);
        treeGroup.rotation.y = (index * 0.31 + placementIndex * 0.67) % (Math.PI * 2);
        markFoliage(treeGroup);
        segment.add(treeGroup);
      });

      const grassSource = loaded.grass || fallbackGrass;
      if (grassSource) {
        for (const side of [-1, 1]) {
          for (let z = -42; z <= 42; z += 14) {
            const patch = grassSource.clone(true);
            if (loaded.grass) patch.scale.setScalar(0.9 + ((index + z) % 3) * 0.12);
            patch.position.set(side * (5.9 + ((index + z) % 2) * 0.45), 0.015, z);
            patch.rotation.y = (index * 0.7 + z * 0.03) % (Math.PI * 2);
            markFoliage(patch);
            segment.add(patch);
          }
        }
      }
    });
    state.vegetationStatus = {
      grass: !!loaded.grass,
      broadleafTrees: !!loaded.broadleaf,
      coniferTrees: !!loaded.conifer,
      fallbackUsed: !loaded.grass || !loaded.broadleaf || !loaded.conifer,
      errors
    };
    state.host.dataset.vegetationLoaded = String(Object.values({
      grass: state.vegetationStatus.grass,
      broadleafTrees: state.vegetationStatus.broadleafTrees,
      coniferTrees: state.vegetationStatus.coniferTrees
    }).some(Boolean));
    state.host.dataset.vegetationStatus = JSON.stringify(state.vegetationStatus);
  }

  function addSky(scene) {
    const sky = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(120, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 vWorldPosition; void main(){ vec4 worldPosition=modelMatrix*vec4(position,1.0); vWorldPosition=worldPosition.xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition; }', fragmentShader: 'varying vec3 vWorldPosition; void main(){ float h=normalize(vWorldPosition).y; vec3 horizon=vec3(0.82,0.91,0.97); vec3 zenith=vec3(0.24,0.52,0.77); float blend=smoothstep(-0.08,0.78,h); gl_FragColor=vec4(mix(horizon,zenith,blend),1.0); }' }));
    dome.position.y = 5;
    sky.add(dome);
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.97 });
    const cloudGeo = new THREE.SphereGeometry(1, 24, 16);
    const clouds = [];
    for (let i = 0; i < 11; i++) {
      const cloud = new THREE.Group();
      const puffCount = 4 + (i % 3);
      for (let p = 0; p < puffCount; p++) {
        const puff = new THREE.Mesh(cloudGeo, cloudMat);
        puff.scale.set(1.35 + (p % 2) * 0.35, 0.58 + (p % 3) * 0.08, 0.72);
        puff.position.set((p - (puffCount - 1) / 2) * 0.78, Math.sin(p * 1.7) * 0.16, Math.cos(p * 1.3) * 0.12);
        cloud.add(puff);
      }
      cloud.position.set(-29 + i * 5.8, 10.5 + (i % 4) * 1.35, -30 - (i % 3) * 8);
      cloud.scale.setScalar(0.85 + (i % 3) * 0.18);
      cloud.userData.baseX = cloud.position.x;
      cloud.userData.drift = 0.45 + (i % 4) * 0.11;
      sky.add(cloud);
      clouds.push(cloud);
    }
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd45e })
    );
    sun.position.set(-16, 20, -48);
    sky.add(sun);
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(2.35, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd45e, transparent: true, opacity: 0.16, depthWrite: false })
    );
    halo.position.copy(sun.position);
    const sunlight = new THREE.DirectionalLight(0xffe2a3, 1.65);
    sunlight.position.copy(sun.position);
    sky.add(sunlight);
    sky.add(halo);
    scene.add(sky);
    return { group: sky, clouds, sun, time: 0 };
  }

  function updateSky(sky, delta) {
    if (!sky) return;
    sky.time += delta;
    sky.clouds.forEach(cloud => {
      cloud.position.x += cloud.userData.drift * delta;
      if (cloud.position.x > 30) cloud.position.x = -30;
    });
  }

  function disposeObject(root) {
    if (!root) return;
    root.traverse(node => {
      if (!node.isMesh) return;
      node.geometry && node.geometry.dispose();
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach(mat => {
        if (!mat) return;
        Object.values(mat).forEach(value => { if (value && value.isTexture) value.dispose(); });
        mat.dispose();
      });
    });
  }

  function renderArrowLegend(arrowLegend) {
    if (!arrowLegend) return;
    arrowLegend.innerHTML = '';
    const hindi = isHindi();
    [
      { color: '#60a5fa', label: hindi ? 'विस्थापन' : 'Displacement' },
      { color: '#22c55e', label: hindi ? 'वेग' : 'Velocity' },
      { color: '#f59e0b', label: hindi ? 'त्वरण' : 'Acceleration' }
    ].forEach(item => {
      const entry = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.style.background = item.color;
      entry.appendChild(swatch);
      entry.appendChild(document.createTextNode(item.label));
      arrowLegend.appendChild(entry);
    });
  }

  function createMount(container) {
    const existing = mounted.get(container);
    if (existing) return existing;
    const originalCanvas = container.querySelector('canvas.d3c');
    if (!originalCanvas) return null;

    if (!window.VENU_THREE_LOADERS && !isWebGLAvailable()) {
      const err = new Error('WebGL context is unavailable in this browser.');
      err.code = 'EWEBGL';
      throw err;
    }

    const host = document.createElement('div');
    host.className = 'd3-webgl-host';
    host.setAttribute('aria-label', 'Interactive 3D model. Drag to rotate and pinch to zoom.');
    host.style.cssText = 'width:100%;height:clamp(240px,62vw,430px);position:relative;overflow:hidden;border-radius:12px;touch-action:pan-y;background:linear-gradient(#dce9ef,#f4f6f4 72%);display:block';

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (webglErr) {
      const err = new Error('WebGL renderer initialization failed: ' + String(webglErr && webglErr.message || webglErr));
      err.code = 'EWEBGL';
      throw err;
    }

    originalCanvas.insertAdjacentElement('afterend', host);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdce9ef);
    scene.fog = new THREE.Fog(0xdce9ef, 28, 90);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 160);
    camera.position.set(7, 4.4, 8.5);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;outline:none';
    renderer.domElement.setAttribute('aria-label', '3D model. Drag to rotate; pinch or scroll to zoom.');
    host.appendChild(renderer.domElement);
    const statusNode = document.createElement('div');
    statusNode.className = 'd3-webgl-status';
    statusNode.textContent = msg('Loading realistic 3D model…', 'यथार्थवादी 3D मॉडल लोड हो रहा है…');
    statusNode.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;padding:18px;text-align:center;background:rgba(248,250,252,.86);color:#172033;font:600 14px system-ui;z-index:2';
    host.appendChild(statusNode);

    // Keep a readable key beside the in-scene arrows so each vector is identifiable.
    const arrowLegend = document.createElement('div');
    arrowLegend.className = 'd3-motion-arrow-legend';
    renderArrowLegend(arrowLegend);
    host.appendChild(arrowLegend);
    originalCanvas.style.setProperty('display', 'none', 'important');
    originalCanvas.style.setProperty('height', '0', 'important');
    originalCanvas.style.setProperty('visibility', 'hidden', 'important');

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.enablePan = true;
    controls.minDistance = 2.2;
    controls.maxDistance = 32;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.8, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x64735b, 2.0));
    const key = new THREE.DirectionalLight(0xfff1dc, 3.1);
    key.position.set(-5, 10, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -14;
    key.shadow.camera.right = 14;
    key.shadow.camera.top = 14;
    key.shadow.camera.bottom = -14;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc9e2ff, 1.25);
    fill.position.set(7, 5, -6);
    scene.add(fill);
    const environment = addEnvironment(scene);
    const sky = addSky(scene);

    const state = { host, statusNode, arrowLegend, originalCanvas, scene, camera, renderer, controls, environment, sky, vegetationStatus: { grass: false, broadleafTrees: false, coniferTrees: false }, model: null, mixer: null, animationClips: [], activeAction: null, activeClipName: '', clock: new THREE.Clock(), objectKey: null, loadPromise: null, modelState: 'loading', wheelNodes: [], motionDistance: 0, motionSpeed: 0 };
    container.dataset.modelState = 'loading';
    mounted.set(container, state);
    active.add(state);
    loadRoadsideAssets(state).catch(error => console.warn('[VenuJEE 3D] Roadside vegetation failed:', error));

    const resize = () => {
      if (!host.isConnected) return;
      const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    if (window.ResizeObserver) {
      state.resizeObserver = new ResizeObserver(resize);
      state.resizeObserver.observe(host);
    } else {
      state.resizeHandler = resize;
      window.addEventListener('resize', resize, { passive: true });
    }
    resize();
    return state;
  }

  function fitModel(state, root, config) {
    const box = new THREE.Box3().setFromObject(root);
    if (box.isEmpty()) {
      const err = new Error('The GLB model has no visible geometry.');
      err.code = 'EINVALID';
      throw err;
    }
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    root.position.sub(center);
    root.position.y += size.y * 0.5;
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const desired = Number(config.displayHeight) > 0 ? Number(config.displayHeight) : 2.4;
    root.scale.multiplyScalar(desired / maxDim);
    root.traverse(node => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      if (node.material) (Array.isArray(node.material) ? node.material : [node.material]).forEach(mat => {
        if ('envMapIntensity' in mat) mat.envMapIntensity = 0.8;
      });
    });
    state.controls.target.set(0, desired * 0.42, 0);
    state.camera.position.set(desired * 2.8, desired * 1.75, desired * 3.3);
    state.camera.near = 0.01;
    state.camera.far = 250;
    state.camera.updateProjectionMatrix();
    state.controls.minDistance = desired * 0.75;
    state.controls.maxDistance = desired * 12;
    state.controls.update();
  }

  function resizeState(state) {
    const width = Math.max(1, state.host.clientWidth), height = Math.max(1, state.host.clientHeight);
    state.camera.aspect = width / height;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(width, height, false);
  }


  function configureModel(root, item, key) {
    const wanted = new Set((item.wheelNodes || []).map(n => String(n).toLowerCase()));
    const wheels = [];
    root.traverse(node => {
      const name = String(node.name || '').toLowerCase();
      const wheelLike = /(wheel|tire|tyre)/i.test(name) && !/(wheelbase|wheelarch|wheelhouse)/i.test(name);
      const parentIsWheel = node.parent && /(wheel|tire|tyre)/i.test(String(node.parent.name || ''));
      const wheelPivot = wheelLike && !parentIsWheel && !/(mesh|geometry|geo|tire|tyre)/i.test(name);
      if (wanted.has(name) ||
          (!wanted.size && key === 'car' && (/^wheel[_-](fl|fr|rl|rr)$/.test(name) || wheelPivot)) ||
          (!wanted.size && key === 'bike' && (/^(front|rear)[_-]wheel$/.test(name) || wheelPivot))) {
        wheels.push({ node, radius: Math.max(0.01, Number(item.wheelRadius) || 0.32) });
      }
      if (!node.isMesh) return;
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      // Preserve the selected GLB's authored paint/material colors.
    });
    return wheels;
  }

  function collectRigBones(root) {
    const bones = [];
    root.traverse(node => {
      if (!node.isBone) return;
      const name = String(node.name || '').toLowerCase();
      let role = '';
      if (/(upleg|upperleg|thigh|calf|shin|lowerleg|foot)/.test(name)) role = 'leg';
      else if (/(upperarm|lowerarm|forearm|arm|hand)/.test(name)) role = 'arm';
      if (!role) return;
      const side = /(left|_l$|\.l$|^l_)/.test(name) ? 1 : (/(right|_r$|\.r$|^r_)/.test(name) ? -1 : (bones.length % 2 ? -1 : 1));
      bones.push({ node, role, side, baseX: node.rotation.x, baseZ: node.rotation.z });
    });
    return bones;
  }

  function animateRig(state, delta) {
    if (!state || state.objectKey !== 'man' || !state.rigBones || !state.rigBones.length || state.mixer) return;
    const gait = state.proceduralGait || 'idle';
    const phase = state.clock.elapsedTime * (gait === 'run' ? 10.5 : 6.4);
    const amplitude = gait === 'run' ? 0.78 : (gait === 'walk' ? 0.42 : 0.035);
    state.rigBones.forEach(joint => {
      const swing = Math.sin(phase) * amplitude * joint.side;
      joint.node.rotation.x = joint.baseX + (joint.role === 'leg' ? swing : -swing * 0.58);
      joint.node.rotation.z = joint.baseZ + (joint.role === 'arm' ? Math.cos(phase) * amplitude * 0.12 : 0);
    });
  }

  function setCharacterGait(state, speed) {
    if (!state || state.objectKey !== 'man') return;
    const gait = Math.abs(speed) < 0.15 ? 'idle' : Math.abs(speed) > 2.7 ? 'run' : 'walk';
    if (!state.mixer || !state.animationClips.length) {
      state.proceduralGait = gait;
      state.activeClipName = state.rigBones && state.rigBones.length ? gait : '';
      return;
    }
    // The Ninja GLB has walk/run clips but no idle clip. At rest, stop the
    // current action and keep the mixer alive so walk/run can resume normally.
    if (gait === 'idle') {
      if (state.activeAction) {
        state.activeAction.fadeOut(0.12);
        state.activeAction = null;
      }
      state.activeClipName = 'idle';
      state.proceduralGait = 'idle';
      return;
    }
    if (state.activeClipName === gait) {
      if (state.activeAction) state.activeAction.setEffectiveTimeScale(
        gait === 'run' ? Math.max(0.8, Math.min(1.9, Math.abs(speed) / 3.2)) :
          Math.max(0.65, Math.min(1.55, Math.abs(speed) / 1.35)
        )
      );
      return;
    }
    const clip = state.animationClips.find(item => new RegExp(gait, 'i').test(item.name || ''));
    if (!clip) {
      if (state.activeAction) state.activeAction.stop();
      state.activeAction = null;
      state.proceduralGait = gait;
      state.activeClipName = state.rigBones && state.rigBones.length ? gait : '';
      return;
    }
    const next = state.mixer.clipAction(clip);
    const rate = gait === 'run' ? Math.max(0.8, Math.min(1.9, Math.abs(speed) / 3.2)) :
      Math.max(0.65, Math.min(1.55, Math.abs(speed) / 1.35));
    next.reset().setEffectiveTimeScale(rate).fadeIn(0.18).play();
    if (state.activeAction && state.activeAction !== next) state.activeAction.fadeOut(0.18);
    state.activeAction = next;
    state.activeClipName = gait;
    state.proceduralGait = gait;
  }

  function setMotion(container, distance, speed, acceleration) {
    const state = mounted.get(container);
    if (!state) return false;
    state.motionDistance = Number.isFinite(Number(distance)) ? Number(distance) : state.motionDistance;
    state.motionSpeed = Number.isFinite(Number(speed)) ? Number(speed) : state.motionSpeed;
    state.motionAcceleration = Number.isFinite(Number(acceleration)) ? Number(acceleration) : 0;
    setCharacterGait(state, state.motionSpeed);
    if (state.model && state.motionOrigin) {
      // Keep the selected object near the camera; recycle road/grass segments
      // behind it so the road appears endless in both forward and reverse.
      const travel = state.motionDistance * 0.18;
      const { segments, length } = state.environment;
      // Move the actual model through world space and let the camera follow it.
      // Road segments are recycled around the model, not scrolled underneath a frozen car.
      const offset = travel;
      const base = Math.floor(offset / length) * length;
      segments.forEach((segment, index) => {
        let z = base + (index - 1) * length;
        while (z - offset < -length) z += length * 3;
        while (z - offset > length) z -= length * 3;
        segment.position.z = z;
      });
      const nextPosition = state.motionOrigin.clone().add(new THREE.Vector3(0, 0, travel));
      const followDelta = nextPosition.clone().sub(state.model.position);
      state.model.position.copy(nextPosition);
      state.camera.position.add(followDelta);
      state.controls.target.add(followDelta);
      // Reverse changes velocity direction, not the vehicle's facing direction.
      state.model.rotation.y = state.motionOriginRotationY + (state.objectKey === 'man' && state.motionSpeed < -0.12 ? Math.PI : 0);
      if (!state.motionArrows) {
        const origin = new THREE.Vector3(state.motionOrigin.x, state.motionOrigin.y + 0.25, state.motionOrigin.z);
        state.motionArrows = {
          displacement: new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), origin, 0.01, 0x60a5fa, 0.22, 0.13),
          velocity: new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 0.01, 0x22c55e, 0.22, 0.13),
          acceleration: new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 0.01, 0xf59e0b, 0.22, 0.13)
        };
        state.scene.add(state.motionArrows.displacement, state.motionArrows.velocity, state.motionArrows.acceleration);
      }
      const delta = new THREE.Vector3(0, 0, travel);
      const displacementLength = Math.min(12, delta.length());
      if (displacementLength > 0.01) {
        state.motionArrows.displacement.visible = true;
        state.motionArrows.displacement.position.copy(state.motionOrigin).add(new THREE.Vector3(0, 0.25, 0));
        state.motionArrows.displacement.setDirection(delta.normalize());
        state.motionArrows.displacement.setLength(displacementLength, 0.22, 0.13);
      } else state.motionArrows.displacement.visible = false;
      const velocity = state.motionArrows.velocity;
      velocity.position.copy(state.model.position).add(new THREE.Vector3(0, 1.05, 0));
      velocity.visible = Math.abs(state.motionSpeed) > 0.05;
      if (velocity.visible) {
        velocity.setDirection(new THREE.Vector3(0, 0, state.motionSpeed < 0 ? -1 : 1));
        velocity.setLength(Math.min(2.2, 0.35 + Math.abs(state.motionSpeed) * 0.07), 0.22, 0.13);
      }
      const accel = state.motionArrows.acceleration;
      accel.position.copy(state.model.position).add(new THREE.Vector3(0, 1.55, 0));
      accel.visible = Math.abs(state.motionAcceleration) > 0.05;
      if (accel.visible) {
        accel.setDirection(new THREE.Vector3(0, 0, state.motionAcceleration < 0 ? -1 : 1));
        accel.setLength(Math.min(1.6, 0.3 + Math.abs(state.motionAcceleration) * 0.08), 0.2, 0.12);
      }
    }
    return true;
  }

  function startLoop() {
    if (raf) return;
    const frame = () => {
      raf = 0;
      for (const state of active) {
        if (!state.host.isConnected) {
          state.resizeObserver && state.resizeObserver.disconnect();
          if (state.resizeHandler) window.removeEventListener('resize', state.resizeHandler);
          state.controls.dispose();
          state.renderer.dispose();
          active.delete(state);
          continue;
        }
        const delta = Math.min(state.clock.getDelta(), 0.05);
        if (state.mixer && !reducedMotion) state.mixer.update(delta);
        if (!reducedMotion) { animateRig(state, delta); updateSky(state.sky, delta); }
        if (state.wheelNodes.length && !reducedMotion) {
          const angle = state.motionDistance / Math.max(0.01, state.wheelRadius || 0.32);
          state.wheelNodes.forEach(({ node }) => {
            node.rotation.x = angle;
          });
        }
        state.controls.update();
        state.renderer.render(state.scene, state.camera);
      }
      if (active.size) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  function buildErrorText(key, errorKind) {
    if (errorKind === 'webgl') {
      return msg(
        'WebGL 3D is unavailable on this device/browser. Using built-in interactive 3D canvas.',
        'इस डिवाइस/ब्राउज़र पर WebGL 3D उपलब्ध नहीं है। बिल्ट-इन इंटरैक्टिव 3D कैनवास उपयोग हो रहा है।'
      );
    }
    if (errorKind === 'timeout') {
      return msg(
        '3D model loading timed out. Check your connection, tap Retry, or use the built-in 3D canvas.',
        '3D मॉडल लोड होने में समय समाप्त हो गया। कनेक्शन जाँचें, पुनः प्रयास करें, या बिल्ट-इन 3D कैनवास उपयोग करें।'
      );
    }
    if (errorKind === 'invalid') {
      return key === 'man'
        ? msg(
            'The supplied Ninja GLB could not be decoded. Check that the GLB is valid; no substitute character is being shown.',
            'दिया गया Ninja GLB मॉडल डिकोड नहीं हो सका। कृपया जाँचें कि GLB फ़ाइल मान्य है।'
          )
        : msg(
            '3D model response was invalid or empty. Tap Retry or switch to the built-in 3D canvas.',
            '3D मॉडल की प्रतिक्रिया अमान्य या खाली थी। पुनः प्रयास करें या बिल्ट-इन 3D कैनवास उपयोग करें।'
          );
    }
    if (errorKind === 'network') {
      return msg(
        '3D model or CDN is unreachable offline. Using or switching to built-in 3D canvas fallback.',
        'ऑफ़लाइन होने के कारण 3D मॉडल या CDN उपलब्ध नहीं है। बिल्ट-इन 3D कैनवास फ़ॉलबैक उपलब्ध है।'
      );
    }
    return msg(
      '3D model could not load. Check your connection and tap Retry or use the built-in 3D canvas.',
      '3D मॉडल लोड नहीं हो सका। कनेक्शन जाँचें और पुनः प्रयास करें या बिल्ट-इन 3D कैनवास उपयोग करें।'
    );
  }

  function renderFallbackBanner(container, key, errorKind, errorMessage) {
    container.dataset.modelState = 'fallback';
    container.dataset.modelKey = key;
    container.dataset.modelError = errorMessage || '';
    restoreOriginalCanvas(container);
    let notice = container.querySelector('.d3-webgl-status-error');
    if (!notice) {
      notice = document.createElement('div');
      notice.className = 'd3-webgl-status-error';
      const canvas = container.querySelector('canvas.d3c');
      if (canvas && canvas.parentNode === container) {
        canvas.insertAdjacentElement('beforebegin', notice);
      } else {
        container.appendChild(notice);
      }
    }
    notice.style.cssText = 'margin:0 0 8px;padding:10px 14px;text-align:center;border-radius:10px;background:#fef3c7;color:#78350f;border:1px solid #f59e0b;font:600 13px/1.4 system-ui;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px';
    notice.innerHTML = '';
    const textSpan = document.createElement('span');
    textSpan.textContent = buildErrorText(key, errorKind);
    notice.appendChild(textSpan);
    if (errorKind !== 'webgl') {
      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'btn sm';
      retryBtn.textContent = msg('Retry 3D', '3D पुनः प्रयास करें');
      retryBtn.onclick = () => {
        if (notice.parentNode) notice.parentNode.removeChild(notice);
        loadModel(container, key);
      };
      notice.appendChild(retryBtn);
    }
  }

  function renderStateErrorOverlay(container, state, key, errorKind) {
    state.statusNode.hidden = false;
    state.statusNode.innerHTML = '';
    const box = document.createElement('div');
    box.style.cssText = 'max-width:420px;display:flex;flex-direction:column;gap:10px;align-items:center';
    const textSpan = document.createElement('span');
    textSpan.textContent = buildErrorText(key, errorKind);
    box.appendChild(textSpan);
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center';
    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'btn sm';
    retryBtn.textContent = msg('Retry', 'पुनः प्रयास करें');
    retryBtn.onclick = () => loadModel(container, key);
    actions.appendChild(retryBtn);
    const fallbackBtn = document.createElement('button');
    fallbackBtn.type = 'button';
    fallbackBtn.className = 'btn sm';
    fallbackBtn.textContent = msg('Use Built-in 3D Canvas', 'बिल्ट-इन 3D कैनवास दिखाएँ');
    fallbackBtn.onclick = () => renderFallbackBanner(container, key, errorKind, container.dataset.modelError || '');
    actions.appendChild(fallbackBtn);
    box.appendChild(actions);
    state.statusNode.appendChild(box);
  }

  async function loadModel(container, key) {
    const item = assetFor(key);
    if (!item) return false;
    const staleNotice = container && container.querySelector && container.querySelector('.d3-webgl-status-error');
    if (staleNotice && staleNotice.parentNode) staleNotice.parentNode.removeChild(staleNotice);
    let state = null;
    try {
      await ensureThree();
      state = createMount(container);
      if (!state) return false;
      if (state.objectKey === key && state.model) return true;
      if (state.objectKey === key && state.loadPromise) return await state.loadPromise;
      state.objectKey = key;
      delete container.dataset.modelError;
      state.wheelNodes = [];
      state.rigBones = [];
      state.modelState = 'loading';
      state.statusNode.hidden = false;
      state.statusNode.textContent = msg('Loading realistic 3D model…', 'यथार्थवादी 3D मॉडल लोड हो रहा है…');
      state.host.style.display = 'block';
      state.originalCanvas.style.setProperty('display', 'none', 'important');
      if (state.model) {
        state.scene.remove(state.model);
        disposeObject(state.model);
        state.model = null;
      }
      if (state.mixer) state.mixer.stopAllAction();
      state.mixer = null;
      state.animationClips = [];
      state.activeAction = null;
      state.activeClipName = '';
      const modelTimeout = getTimeoutMs('model');
      const task = (async () => {
        let loadedRoot, loadedAnimations = [];
        const assetUrl = new URL(item.asset, (typeof document !== 'undefined' && document.baseURI) || 'http://localhost/').href;
        if (item.format === 'fbx') {
          if (!FBXLoader) throw new Error('FBXLoader is unavailable.');
          const fbxLoader = new FBXLoader();
          const fbx = await withTimeout(fbxLoader.loadAsync(assetUrl), modelTimeout, 'FBX model ' + key);
          if (!fbx || typeof fbx.traverse !== 'function') {
            const err = new Error('Invalid FBX model response.');
            err.code = 'EINVALID';
            throw err;
          }
          loadedRoot = fbx;
          loadedAnimations = fbx.animations || [];
        } else {
          const loader = new GLTFLoader();
          if (KTX2Loader && typeof loader.setKTX2Loader === 'function') {
            try {
              const ktx2 = new KTX2Loader().setTranscoderPath(THREE_BASE_URL + '/examples/jsm/libs/basis/').detectSupport(state.renderer);
              loader.setKTX2Loader(ktx2);
            } catch (ktxErr) {
              console.warn('[VenuJEE 3D] KTX2 decoder setup skipped:', ktxErr);
            }
          }
          if (MeshoptDecoder && typeof loader.setMeshoptDecoder === 'function') {
            loader.setMeshoptDecoder(MeshoptDecoder);
          }
          const gltf = await withTimeout(loader.loadAsync(assetUrl), modelTimeout, 'GLB model ' + key);
          if (!gltf || !gltf.scene || typeof gltf.scene.traverse !== 'function') {
            const err = new Error('Invalid GLB model response.');
            err.code = 'EINVALID';
            throw err;
          }
          loadedRoot = gltf.scene;
          loadedAnimations = gltf.animations || [];
        }
        if (!container.isConnected || state.objectKey !== key) {
          disposeObject(loadedRoot);
          return false;
        }
        state.model = loadedRoot;
        state.wheelNodes = configureModel(state.model, item, key);
        state.rigBones = key === 'man' ? collectRigBones(state.model) : [];
        state.wheelRadius = Math.max(0.01, Number(item.wheelRadius) || 0.32);
        state.motionDistance = 0;
        state.motionSpeed = 0;
        state.scene.add(state.model);
        fitModel(state, state.model, item);
        if (key === 'car') state.model.scale.multiplyScalar(1.24);
        state.motionOrigin = state.model.position.clone();
        state.motionOriginRotationY = state.model.rotation.y;
        state.model.userData.userAssetFormat = item.format || 'glb';
        state.animationClips = loadedAnimations;
        if (state.animationClips.length && item.playAnimations !== false) {
          state.mixer = new THREE.AnimationMixer(state.model);
          if (key === 'man') {
            // Start standing still: this rig supplies walk/run, not an idle clip.
            setCharacterGait(state, 0);
          } else {
            const preferred = item.defaultClip || '';
            const clip = state.animationClips.find(a => preferred && new RegExp(preferred, 'i').test(a.name || '')) || state.animationClips[0];
            const action = state.mixer.clipAction(clip);
            action.play();
            state.activeAction = action;
            state.activeClipName = /run/i.test(clip.name || '') ? 'run' : (/walk/i.test(clip.name || '') ? 'walk' : 'idle');
          }
        }
        state.modelState = 'loaded';
        if (key === 'man' && !state.animationClips.length && !state.rigBones.length) console.warn('[VenuJEE 3D] Character loaded without animation clips or recognizable limb bones.');
        container.dataset.modelState = 'loaded';
        container.dataset.modelKey = key;
        state.statusNode.hidden = true;
        state.statusNode.textContent = '';
        state.host.dataset.modelState = 'loaded';
        resizeState(state);
        startLoop();
        return true;
      })();
      state.loadPromise = task;
      const loaded = await task;
      state.loadPromise = null;
      return loaded;
    } catch (error) {
      const errorKind = classifyLoadError(error);
      const errorText = String((error && error.message) || error || '');
      console.warn('[VenuJEE 3D] User model load failed:', key, errorKind, error);
      if (key === 'man') {
        console.warn('[VenuJEE 3D] The supplied Ninja GLB could not be loaded. No substitute character will be displayed.', error);
      }
      if (state) {
        state.loadPromise = null;
        state.modelState = 'error';
        container.dataset.modelState = 'error';
        container.dataset.modelKey = key;
        state.host.dataset.modelState = 'error';
        container.dataset.modelError = errorText;
        state.host.style.display = 'block';
        state.originalCanvas.style.setProperty('display', 'none', 'important');
        renderStateErrorOverlay(container, state, key, errorKind);
      } else if (container && container.isConnected) {
        renderFallbackBanner(container, key, errorKind, errorText);
      }
      return false;
    }
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    const nodes = [];
    if (root.matches && root.matches('.d3[data-d3]')) nodes.push(root);
    root.querySelectorAll('.d3[data-d3]').forEach(node => nodes.push(node));
    nodes.forEach(container => {
      const def = window.VENU_D3 && window.VENU_D3[container.getAttribute('data-d3')];
      if (!def || !def.objectPicker) return;
      const selected = container.querySelector('[data-object][aria-pressed="true"]');
      loadModel(container, selected ? selected.getAttribute('data-object') : 'car');
    });
  }

  document.addEventListener('click', event => {
    const button = event.target.closest && event.target.closest('.d3[data-d3] [data-object]');
    if (!button) return;
    const container = button.closest('.d3[data-d3]');
    if (container) loadModel(container, button.getAttribute('data-object'));
  });

  document.addEventListener('venu:languagechange', () => {
    document.querySelectorAll('.d3[data-d3]').forEach(container => {
      const state = mounted.get(container);
      if (state) {
        renderArrowLegend(state.arrowLegend);
        if (state.modelState === 'loading') {
          state.statusNode.textContent = msg('Loading realistic 3D model…', 'यथार्थवादी 3D मॉडल लोड हो रहा है…');
        } else if (state.modelState === 'error') {
          renderStateErrorOverlay(container, state, state.objectKey || 'car', classifyLoadError(container.dataset.modelError));
        }
      } else if (container.dataset.modelState === 'fallback') {
        renderFallbackBanner(
          container,
          container.dataset.modelKey || 'car',
          classifyLoadError(container.dataset.modelError),
          container.dataset.modelError || ''
        );
      }
    });
  });

  const observer = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
    if (node.nodeType === 1) scan(node);
  })));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  scan(document);

  window.VENU_WEBGL_MODELS = {
    version: 'three-r170',
    load: loadModel,
    setMotion: setMotion,
    rescan: () => scan(document),
    isReady: key => !!assetFor(key),
    getStatus: container => {
      const state = mounted.get(container);
      return state
        ? {
            key: state.objectKey,
            loaded: !!state.model,
            modelState: state.modelState,
            error: container.dataset.modelError || '',
            wheelNodes: state.wheelNodes.length,
            wheelAngles: state.wheelNodes.map(({ node }) => node.rotation.x),
            motionDistance: state.motionDistance,
            motionSpeed: state.motionSpeed,
            motionAcceleration: state.motionAcceleration,
            roadSegmentCenters: state.environment ? state.environment.segments.map(segment => segment.position.z) : [],
            animationClips: state.animationClips.length,
            rigBones: (state.rigBones || []).length,
            activeClip: state.activeClipName,
            vegetation: state.vegetationStatus || { grass: false, broadleafTrees: false, coniferTrees: false }
          }
        : (container
            ? {
                key: container.dataset.modelKey || null,
                loaded: false,
                modelState: container.dataset.modelState || null,
                error: container.dataset.modelError || '',
                fallbackActive: container.dataset.modelState === 'fallback',
                wheelNodes: 0,
                animationClips: 0,
                activeClip: ''
              }
            : null);
    }
  };
})();
