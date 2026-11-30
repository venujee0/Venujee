// Lazy GLB/WebGL renderer. The Three.js runtime is imported only when a chapter has a verified GLB asset.
(function () {
  'use strict';

  let THREE = null, GLTFLoader = null, FBXLoader = null, OrbitControls = null, KTX2Loader = null, MeshoptDecoder = null, imports = null;
  const mounted = new WeakMap();
  const active = new Set();
  let raf = 0;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function assetFor(key) {
    const catalog = window.VENU_MOTION_MODELS;
    const item = catalog && catalog.models && catalog.models[key];
    return item && item.status === 'ready' && item.asset ? item : null;
  }

  function ensureThree() {
    if (THREE) return Promise.resolve();
    if (!imports) {
      imports = Promise.all([
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/FBXLoader.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/KTX2Loader.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js')
      ]).then(([three, loader, fbx, controls, ktx2, meshopt]) => {
        THREE = three;
        GLTFLoader = loader.GLTFLoader;
        FBXLoader = fbx.FBXLoader;
        OrbitControls = controls.OrbitControls;
        KTX2Loader = ktx2.KTX2Loader;
        MeshoptDecoder = meshopt.MeshoptDecoder;
      }).catch(error => {
        imports = null;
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

  async function loadRoadsideAssets(state) {
    const loader = new GLTFLoader();
    const specs = [
      { key: 'grass', url: ROADSIDE_ASSETS.grass },
      { key: 'broadleaf', url: ROADSIDE_ASSETS.broadleaf },
      { key: 'conifer', url: ROADSIDE_ASSETS.conifer }
    ];
    const results = await Promise.allSettled(specs.map(spec => loader.loadAsync(spec.url)));
    if (!state.host.isConnected) return;
    const loaded = {};
    results.forEach((result, index) => {
      if (result.status === 'fulfilled') loaded[specs[index].key] = result.value.scene;
      else console.warn('[VenuJEE 3D] Roadside asset unavailable:', specs[index].key, result.reason);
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
    state.environment.segments.forEach((segment, index) => {
      treePlacements.forEach((placement, placementIndex) => {
        const source = loaded[placement.key];
        if (!source) return;
        const treeGroup = source.clone(true);
        treeGroup.scale.setScalar(placement.scale);
        const sideJitter = ((index + placementIndex) % 2) * 0.7;
        treeGroup.position.set(placement.side * (11.8 + sideJitter), 0, placement.z);
        treeGroup.rotation.y = (index * 0.31 + placementIndex * 0.67) % (Math.PI * 2);
        markFoliage(treeGroup);
        segment.add(treeGroup);
      });

      if (loaded.grass) {
        for (const side of [-1, 1]) {
          for (let z = -42; z <= 42; z += 14) {
            const patch = loaded.grass.clone(true);
            patch.scale.setScalar(0.9 + ((index + z) % 3) * 0.12);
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
      coniferTrees: !!loaded.conifer
    };
    state.host.dataset.vegetationLoaded = String(Object.values(state.vegetationStatus).some(Boolean));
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

  function createMount(container) {
    const existing = mounted.get(container);
    if (existing) return existing;
    const originalCanvas = container.querySelector('canvas.d3c');
    if (!originalCanvas) return null;

    const host = document.createElement('div');
    host.className = 'd3-webgl-host';
    host.setAttribute('aria-label', 'Interactive 3D model. Drag to rotate and pinch to zoom.');
    host.style.cssText = 'width:100%;height:clamp(240px,62vw,430px);position:relative;overflow:hidden;border-radius:12px;touch-action:pan-y;background:linear-gradient(#dce9ef,#f4f6f4 72%);display:block';
    originalCanvas.insertAdjacentElement('afterend', host);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdce9ef);
    scene.fog = new THREE.Fog(0xdce9ef, 28, 90);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 160);
    camera.position.set(7, 4.4, 8.5);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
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
    statusNode.textContent = 'Loading realistic 3D model…';
    statusNode.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;padding:18px;text-align:center;background:rgba(248,250,252,.86);color:#172033;font:600 14px system-ui;z-index:2';
    host.appendChild(statusNode);

    // Keep a readable key beside the in-scene arrows so each vector is identifiable.
    const arrowLegend = document.createElement('div');
    arrowLegend.className = 'd3-motion-arrow-legend';
    const hindi = !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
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

    const state = { host, statusNode, originalCanvas, scene, camera, renderer, controls, environment, sky, vegetationStatus: { grass: false, broadleafTrees: false, coniferTrees: false }, model: null, mixer: null, animationClips: [], activeAction: null, activeClipName: '', clock: new THREE.Clock(), objectKey: null, loadPromise: null, modelState: 'loading', wheelNodes: [], motionDistance: 0, motionSpeed: 0 };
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
    if (box.isEmpty()) throw new Error('The GLB model has no visible geometry.');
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
    if (!state.mixer || !state.animationClips.length) { state.proceduralGait = gait; state.activeClipName = state.rigBones && state.rigBones.length ? gait : ''; return; }
    if (state.activeClipName === gait) { if (state.activeAction) state.activeAction.setEffectiveTimeScale(gait === 'run' ? Math.max(0.8, Math.min(1.9, Math.abs(speed) / 3.2)) : Math.max(0.65, Math.min(1.55, Math.abs(speed) / 1.35))); return; }
    const clip = state.animationClips.find(item => new RegExp(gait, 'i').test(item.name || ''));
    if (!clip) {
      if (state.mixer) state.mixer.stopAllAction();
      state.mixer = null;
      state.activeAction = null;
      state.proceduralGait = gait;
      state.activeClipName = state.rigBones && state.rigBones.length ? gait : '';
      return;
    }
    const next = state.mixer.clipAction(clip);
    const rate = gait === 'run' ? Math.max(0.8, Math.min(1.9, Math.abs(speed) / 3.2)) : (gait === 'walk' ? Math.max(0.65, Math.min(1.55, Math.abs(speed) / 1.35)) : 1);
    next.reset().setEffectiveTimeScale(rate).fadeIn(0.18).play();
    if (state.activeAction && state.activeAction !== next) state.activeAction.fadeOut(0.18);
    state.activeAction = next;
    state.activeClipName = gait;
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
          state.wheelNodes.forEach(({ node, radius }) => {
            const axis = state.objectKey === 'bike' ? 'x' : 'x';
            node.rotation[axis] = angle;
          });
        }
        state.controls.update();
        state.renderer.render(state.scene, state.camera);
      }
      if (active.size) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  function buildProceduralMan(state, item) {
    const root = new THREE.Group();
    root.name = 'VenuJEE_Procedural_Man';
    const skin = new THREE.MeshStandardMaterial({ color: 0xc98f68, roughness: 0.82 });
    const shirt = new THREE.MeshStandardMaterial({ color: 0x2563a6, roughness: 0.88 });
    const trousers = new THREE.MeshStandardMaterial({ color: 0x263445, roughness: 0.9 });
    const shoes = new THREE.MeshStandardMaterial({ color: 0x171d25, roughness: 0.95 });
    const hair = new THREE.MeshStandardMaterial({ color: 0x211b18, roughness: 1 });
    const white = new THREE.MeshStandardMaterial({ color: 0xf4f2e9, roughness: 0.7 });
    function capsule(parent, material, radius, length, y) {
      const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 4, 8), material);
      mesh.position.y = y;
      mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
    }
    capsule(root, trousers, 0.24, 0.34, 1.02);
    capsule(root, shirt, 0.29, 0.42, 1.48);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085,0.09,0.16,12),skin);
    neck.position.set(0,1.84,0);root.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17,20,16),skin);
    head.position.set(0,2.04,0.015);head.scale.set(0.9,1.12,0.92);head.castShadow=true;root.add(head);
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.174,18,12,0,Math.PI*2,0,Math.PI*0.48),hair);
    hairCap.position.set(0,2.095,-0.005);hairCap.castShadow=true;root.add(hairCap);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035,10,8),skin);
    nose.position.set(0,2.035,0.17);nose.scale.set(0.72,0.8,1);root.add(nose);
    [-1,1].forEach(side=>{
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018,8,8),white);
      eye.position.set(side*0.064,2.07,0.15);root.add(eye);
    });
    const joints=[];
    [-1,1].forEach(side=>{
      const leg=new THREE.Group();leg.position.set(side*0.135,0.91,0);root.add(leg);
      capsule(leg,trousers,0.105,0.55,-0.30);
      const foot=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.10,0.29),shoes);
      foot.position.set(0,-0.67,0.075);foot.castShadow=true;leg.add(foot);
      joints.push({node:leg,role:'leg',side,baseX:0,baseZ:0});
      const arm=new THREE.Group();arm.position.set(side*0.34,1.69,0);root.add(arm);
      capsule(arm,shirt,0.095,0.34,-0.23);
      const forearm=new THREE.Group();forearm.position.set(0,-0.43,0);arm.add(forearm);
      capsule(forearm,skin,0.072,0.34,-0.20);
      const hand=new THREE.Mesh(new THREE.SphereGeometry(0.075,10,8),skin);
      hand.position.set(0,-0.43,0);forearm.add(hand);
      joints.push({node:arm,role:'arm',side,baseX:0,baseZ:0});
      joints.push({node:forearm,role:'arm',side,baseX:0,baseZ:0});
    });
    root.traverse(node=>{if(node.isMesh){node.castShadow=true;node.receiveShadow=true;}});
    state.rigBones=joints;
    state.animationClips=[];
    state.mixer=null;
    state.activeAction=null;
    state.activeClipName='procedural';
    state.proceduralGait='idle';
    state.model=root;
    state.scene.add(root);
    fitModel(state,root,{displayHeight:2.25});
    state.wheelNodes=[];
    state.motionOrigin=root.position.clone();
    state.motionOriginRotationY=root.rotation.y;
    root.userData.userAssetFormat='procedural-fallback';
    root.userData.fallbackReason='User FBX could not be parsed by the browser FBXLoader';
    return root;
  }

  async function loadModel(container, key) {
    const item = assetFor(key);
    if (!item) return false;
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
      state.statusNode.textContent = 'Loading realistic 3D model…';
      state.host.style.display = 'block';
      state.originalCanvas.style.display = 'none';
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
      const task = (async () => {
        let loadedRoot, loadedAnimations = [];
        if (item.format === 'fbx') {
          const fbxLoader = new FBXLoader();
          const fbx = await fbxLoader.loadAsync(new URL(item.asset, document.baseURI).href);
          loadedRoot = fbx;
          loadedAnimations = fbx.animations || [];
        } else {
          const loader = new GLTFLoader();
          const ktx2 = new KTX2Loader().setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/basis/').detectSupport(state.renderer);
          loader.setKTX2Loader(ktx2);
          loader.setMeshoptDecoder(MeshoptDecoder);
          const gltf = await loader.loadAsync(new URL(item.asset, document.baseURI).href);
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
          const preferred = item.defaultClip || (key === 'man' ? 'idle' : '');
          const clip = state.animationClips.find(a => new RegExp(preferred, 'i').test(a.name || '')) || state.animationClips[0];
          const action = state.mixer.clipAction(clip);
          action.play();
          state.activeAction = action;
          state.activeClipName = /run/i.test(clip.name || '') ? 'run' : (/walk/i.test(clip.name || '') ? 'walk' : 'idle');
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
      console.warn('[VenuJEE 3D] User model load failed:', key, error);
      if (state && key === 'man' && container.isConnected && state.objectKey === key) {
        try {
          buildProceduralMan(state,item);
          state.modelState='loaded';
          state.motionDistance=0;state.motionSpeed=0;state.motionAcceleration=0;
          container.dataset.modelState='loaded';container.dataset.modelKey=key;
          container.dataset.modelFallback='procedural';
          container.dataset.modelError=String(error && error.message || error);
          state.host.dataset.modelState='loaded';
          state.statusNode.hidden=true;state.statusNode.textContent='';
          resizeState(state);startLoop();
          state.loadPromise=null;
          return true;
        } catch(fallbackError) {
          console.warn('[VenuJEE 3D] Procedural man fallback failed:',fallbackError);
        }
      }
      if (state) {
        state.loadPromise = null;
        state.modelState = 'error';
        container.dataset.modelState = 'error';
        container.dataset.modelKey = key;
        state.host.dataset.modelState = 'error';
        state.statusNode.hidden = false;
        state.statusNode.textContent = '3D model could not load (' + String(error && error.message || error).slice(0, 180) + '). Check the connection and tap the object again to retry.';
        container.dataset.modelError = String(error && error.message || error);
        state.host.style.display = 'block';
        state.originalCanvas.style.display = 'none';
      } else if (container && container.isConnected) {
        container.dataset.modelState = 'error';
        container.dataset.modelKey = key;
        const canvas = container.querySelector('canvas.d3c');
        if (canvas) canvas.style.display = 'none';
        let notice = container.querySelector('.d3-webgl-status-error');
        if (!notice) { notice = document.createElement('div'); notice.className = 'd3-webgl-status-error'; container.appendChild(notice); }
        notice.textContent = 'Advanced 3D model could not start. Please reload or check your connection.';
        notice.style.cssText = 'padding:18px;text-align:center;border-radius:12px;background:#fff1f2;color:#9f1239;font:600 14px system-ui';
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
    getStatus: container => { const state = mounted.get(container); return state ? { key: state.objectKey, loaded: !!state.model, modelState: state.modelState, error: container.dataset.modelError || '', wheelNodes: state.wheelNodes.length, wheelAngles: state.wheelNodes.map(({ node }) => node.rotation.x), motionDistance: state.motionDistance, roadSegmentCenters: state.environment ? state.environment.segments.map(segment => segment.position.z) : [], animationClips: state.animationClips.length, rigBones: (state.rigBones || []).length, activeClip: state.activeClipName, vegetation: state.vegetationStatus || { grass: false, broadleafTrees: false, coniferTrees: false } } : (container ? { key: container.dataset.modelKey || null, loaded: false, modelState: container.dataset.modelState || null, wheelNodes: 0, animationClips: 0, activeClip: '' } : null); }
  };
})();
