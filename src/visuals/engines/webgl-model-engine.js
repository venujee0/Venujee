// Optional GLB/WebGL renderer for chapter-owned models.
// Three.js is pinned to one compatible release; models stay in their chapter folders.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js';

(function () {
  'use strict';

  const MODEL_CATALOG = () => window.VENU_MOTION_MODELS;
  const mounted = new WeakMap();
  const active = new Set();
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function assetFor(key) {
    const catalog = MODEL_CATALOG();
    const item = catalog && catalog.models && catalog.models[key];
    if (!item || item.status !== 'ready' || !item.asset) return null;
    return item;
  }

  function addEnvironment(scene) {
    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ color: 0x659b4d, roughness: 1 })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = -0.035;
    grass.receiveShadow = true;
    scene.add(grass);

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 5.6),
      new THREE.MeshStandardMaterial({ color: 0x303943, roughness: 0.96 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.y = -0.02;
    road.receiveShadow = true;
    scene.add(road);

    const lineMaterial = new THREE.MeshBasicMaterial({ color: 0xf4f0d7 });
    for (let x = -45; x < 50; x += 5) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.09), lineMaterial);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x, 0.002, 0);
      scene.add(dash);
    }
  }

  function disposeObject(root) {
    if (!root) return;
    root.traverse(node => {
      if (!node.isMesh) return;
      if (node.geometry) node.geometry.dispose();
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach(mat => {
        if (!mat) return;
        for (const value of Object.values(mat)) {
          if (value && value.isTexture) value.dispose();
        }
        mat.dispose();
      });
    });
  }

  function createMount(container) {
    const old = mounted.get(container);
    if (old) return old;

    const originalCanvas = container.querySelector('canvas.d3c');
    if (!originalCanvas) return null;

    const host = document.createElement('div');
    host.className = 'd3-webgl-host';
    host.setAttribute('aria-label', 'Interactive 3D model. Drag to rotate and pinch to zoom.');
    host.style.cssText = 'width:100%;height:clamp(240px,62vw,430px);position:relative;overflow:hidden;border-radius:12px;touch-action:pan-y;background:linear-gradient(#dce9ef,#f4f6f4 72%);display:none';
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
    renderer.domElement.setAttribute('aria-label', '3D model. Use one finger to rotate and pinch to zoom.');
    host.appendChild(renderer.domElement);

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
    addEnvironment(scene);

    const state = { host, originalCanvas, scene, camera, renderer, controls, key, model: null, mixer: null, clock: new THREE.Clock(), frame: 0, objectKey: null, failed: false };
    mounted.set(container, state);
    active.add(state);

    const resize = () => {
      if (!host.isConnected) return;
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    state.resize = resize;
    if (window.ResizeObserver) {
      state.resizeObserver = new ResizeObserver(resize);
      state.resizeObserver.observe(host);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }
    resize();
    return state;
  }

  function fitModel(state, root, config) {
    const box = new THREE.Box3().setFromObject(root);
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    root.position.sub(center);
    root.position.y += size.y * 0.5;
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const desired = config && Number(config.displayHeight) > 0 ? Number(config.displayHeight) : 2.4;
    root.scale.multiplyScalar(desired / maxDim);
    root.traverse(node => {
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      if (node.material) {
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach(mat => { if ('envMapIntensity' in mat) mat.envMapIntensity = 0.8; });
      }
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

  function loadModel(container, key) {
    const item = assetFor(key);
    if (!item) return false;
    const state = createMount(container);
    if (!state || state.objectKey === key) return !!state;
    state.objectKey = key;
    state.failed = false;
    const loader = new GLTFLoader();
    loader.load(
      item.asset,
      gltf => {
        if (!container.isConnected || state.objectKey !== key) {
          disposeObject(gltf.scene);
          return;
        }
        if (state.model) {
          state.scene.remove(state.model);
          disposeObject(state.model);
        }
        state.model = gltf.scene;
        state.scene.add(state.model);
        fitModel(state, state.model, item);
        if (gltf.animations && gltf.animations.length) {
          state.mixer = new THREE.AnimationMixer(state.model);
          const wanted = item.defaultClip || gltf.animations[0].name;
          const clip = THREE.AnimationClip.findByName(gltf.animations, wanted) || gltf.animations[0];
          state.mixer.clipAction(clip).play();
        }
        state.host.style.display = 'block';
        state.originalCanvas.style.display = 'none';
        state.host.removeAttribute('data-error');
        resizeState(state);
      },
      undefined,
      error => {
        state.failed = true;
        state.host.style.display = 'none';
        state.originalCanvas.style.display = '';
        console.warn('[VenuJEE 3D] Model load failed; using chapter fallback:', key, error);
      }
    );
    return true;
  }

  function resizeState(state) {
    const width = Math.max(1, state.host.clientWidth);
    const height = Math.max(1, state.host.clientHeight);
    state.camera.aspect = width / height;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(width, height, false);
  }

  function selectFrom(container) {
    const pressed = container.querySelector('[data-object][aria-pressed="true"]');
    const key = pressed && pressed.getAttribute('data-object') || 'car';
    loadModel(container, key);
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    const nodes = [];
    if (root.matches && root.matches('.d3[data-d3]')) nodes.push(root);
    root.querySelectorAll('.d3[data-d3]').forEach(node => nodes.push(node));
    nodes.forEach(container => {
      const name = container.getAttribute('data-d3');
      const def = window.VENU_D3 && window.VENU_D3[name];
      if (!def || !def.objectPicker) return;
      selectFrom(container);
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    for (const state of active) {
      if (!state.host.isConnected) {
        state.resizeObserver && state.resizeObserver.disconnect();
        state.renderer.dispose();
        active.delete(state);
        continue;
      }
      const delta = Math.min(state.clock.getDelta(), 0.05);
      if (state.mixer && !reducedMotion) state.mixer.update(delta);
      state.controls.update();
      state.renderer.render(state.scene, state.camera);
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest && event.target.closest('.d3[data-d3] [data-object]');
    if (!button) return;
    const container = button.closest('.d3[data-d3]');
    if (container) loadModel(container, button.getAttribute('data-object'));
  });

  const observer = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) scan(node);
    }));
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  scan(document);
  animate();

  window.VENU_WEBGL_MODELS = {
    version: 'three-r170',
    load: loadModel,
    rescan: () => scan(document),
    isReady: key => !!assetFor(key)
  };
})();
