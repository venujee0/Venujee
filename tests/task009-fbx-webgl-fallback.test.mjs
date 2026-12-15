import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const WEBGL_ENGINE_PATH = path.join(ROOT, 'src/visuals/engines/webgl-model-engine.js');
const FBX_PATH = path.join(ROOT, 'src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/assets/man-base-character-rigged.fbx');

// 1. Verify unused FBX asset is deleted and unreferenced in runtime files
assert.equal(fs.existsSync(FBX_PATH), false, 'man-base-character-rigged.fbx must be removed from distribution tree');
const bundleText = fs.readFileSync(path.join(ROOT, 'dist/venu-bundle.js'), 'utf8');
assert.equal(/man-base-character-rigged\.fbx/i.test(bundleText), false, 'dist/venu-bundle.js must not reference man-base-character-rigged.fbx');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert.equal(/\.fbx/i.test(indexHtml), false, 'index.html must not reference .fbx');

// Minimal DOM & Three.js mock harness
function makeStyle() {
  const map = new Map();
  return {
    cssText: '',
    setProperty(k, v) { map.set(k, String(v)); },
    removeProperty(k) { map.delete(k); },
    get display() { return map.get('display') || ''; },
    set display(v) { if (v === '') map.delete('display'); else map.set('display', String(v)); }
  };
}

function makeElement(tag) {
  const el = {
    tagName: String(tag).toUpperCase(),
    nodeType: 1,
    children: [],
    parentNode: null,
    dataset: {},
    attributes: {},
    style: makeStyle(),
    className: '',
    hidden: false,
    clientWidth: 640,
    clientHeight: 360,
    _text: '',
    _html: '',
    isConnected: true,
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    appendChild(child) {
      child.parentNode = this;
      this.children.push(child);
      return child;
    },
    removeChild(child) {
      this.children = this.children.filter(c => c !== child);
      child.parentNode = null;
      return child;
    },
    insertAdjacentElement(pos, child) {
      if (pos === 'afterend' || pos === 'beforebegin') {
        if (this.parentNode) {
          const idx = this.parentNode.children.indexOf(this);
          const insertAt = pos === 'afterend' ? idx + 1 : idx;
          child.parentNode = this.parentNode;
          this.parentNode.children.splice(insertAt, 0, child);
        }
      }
      return child;
    },
    matches(sel) {
      if (sel === '.d3[data-d3]') return this.className.split(/\s+/).includes('d3') && 'd3' in this.attributes;
      if (sel.startsWith('.')) return this.className.split(/\s+/).includes(sel.slice(1));
      return false;
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
    querySelectorAll(sel) {
      const out = [];
      const walk = node => {
        for (const c of node.children || []) {
          if (c.nodeType !== 1) continue;
          if (sel === 'canvas.d3c' && c.tagName === 'CANVAS' && c.className.split(/\s+/).includes('d3c')) out.push(c);
          else if (sel === '.d3-webgl-status-error' && c.className.split(/\s+/).includes('d3-webgl-status-error')) out.push(c);
          else if (sel === '.d3[data-d3]' && c.matches('.d3[data-d3]')) out.push(c);
          else if (sel === '[data-object][aria-pressed="true"]' && c.attributes && 'data-object' in c.attributes && c.attributes['aria-pressed'] === 'true') out.push(c);
          walk(c);
        }
      };
      walk(this);
      return out;
    },
    closest() { return null; },
    get textContent() { return this._text; },
    set textContent(v) { this._text = String(v); },
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); if (v === '') this.children = []; }
  };
  return el;
}

function createFakeThree({ emptyBox = false, webglThrow = false } = {}) {
  class Vec3 {
    constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
    set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
    setScalar(s) { this.x = s; this.y = s; this.z = s; return this; }
    copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
    clone() { return new Vec3(this.x, this.y, this.z); }
    add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
    sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
    multiplyScalar(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
    length() { return Math.hypot(this.x, this.y, this.z); }
    normalize() { return this; }
  }
  class Obj3D {
    constructor() {
      this.children = [];
      this.position = new Vec3();
      this.rotation = new Vec3();
      this.scale = new Vec3(1, 1, 1);
      this.userData = {};
      this.name = '';
      this.isMesh = false;
      this.isBone = false;
      this.visible = true;
    }
    add(...items) { items.forEach(i => { i.parent = this; this.children.push(i); }); }
    remove(i) { this.children = this.children.filter(c => c !== i); }
    clone() { return new Obj3D(); }
    traverse(fn) { fn(this); this.children.forEach(c => c.traverse(fn)); }
  }
  class Box3 {
    setFromObject(root) { this._empty = emptyBox || Boolean(root && root._empty); return this; }
    isEmpty() { return this._empty; }
    getSize() { return new Vec3(2, 2, 4); }
    getCenter() { return new Vec3(0, 1, 0); }
  }
  const THREE = {
    SRGBColorSpace: 'srgb',
    RepeatWrapping: 1,
    DoubleSide: 2,
    BackSide: 1,
    PCFSoftShadowMap: 2,
    ACESFilmicToneMapping: 4,
    Vector3: Vec3,
    Group: Obj3D,
    Scene: Obj3D,
    Mesh: class extends Obj3D { constructor() { super(); this.isMesh = true; this.material = { dispose() {} }; this.geometry = { dispose() {} }; } },
    Box3,
    Color: class {},
    Fog: class {},
    PerspectiveCamera: class { constructor() { this.position = new Vec3(); } updateProjectionMatrix() {} },
    WebGLRenderer: class {
      constructor() {
        if (webglThrow) throw new Error('WebGL context lost');
        this.shadowMap = {};
        this.domElement = makeElement('canvas');
      }
      setPixelRatio() {}
      setSize() {}
      render() {}
      dispose() {}
    },
    MeshStandardMaterial: class { constructor() { this.dispose = () => {}; } },
    MeshBasicMaterial: class { constructor() { this.dispose = () => {}; } },
    ShaderMaterial: class {},
    PlaneGeometry: class { dispose() {} },
    BoxGeometry: class { dispose() {} },
    SphereGeometry: class { dispose() {} },
    CylinderGeometry: class { dispose() {} },
    ConeGeometry: class { dispose() {} },
    TextureLoader: class { load() {} },
    HemisphereLight: class extends Obj3D {},
    DirectionalLight: class extends Obj3D { constructor() { super(); this.shadow = { mapSize: { set() {} }, camera: {} }; } },
    Clock: class { constructor() { this.elapsedTime = 0; } getDelta() { return 0.016; } },
    ArrowHelper: class extends Obj3D { setDirection() {} setLength() {} },
    AnimationMixer: class { clipAction() { return { reset() { return this; }, setEffectiveTimeScale() { return this; }, fadeIn() { return this; }, fadeOut() { return this; }, play() { return this; }, stop() {} }; } update() {} stopAllAction() {} }
  };
  return THREE;
}

function loadEngineSandbox(overrides = {}) {
  const listeners = {};
  const rootEl = makeElement('html');
  const document = {
    documentElement: rootEl,
    baseURI: 'http://localhost/',
    createTextNode: text => ({ nodeType: 3, textContent: String(text) }),
    createElement: tag => {
      const el = makeElement(tag);
      if (tag === 'canvas') {
        el.getContext = kind => (overrides.webglUnavailable ? null : (kind === 'webgl2' || kind === 'webgl' ? {} : null));
      }
      return el;
    },
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    querySelectorAll: sel => rootEl.querySelectorAll(sel)
  };
  const windowObj = {
    document,
    navigator: { onLine: overrides.onLine !== false },
    VENU_RUNTIME: { lang: overrides.lang || 'en' },
    VENU_D3: { motiontrack: { objectPicker: true } },
    VENU_MOTION_MODELS: {
      environment: {},
      models: {
        car: { asset: 'assets/lod0-1.glb', format: 'glb', status: 'ready', displayHeight: 2.4 },
        man: { asset: 'assets/ninja-rigged.glb', format: 'glb', status: 'ready', displayHeight: 2.2 }
      }
    },
    addEventListener() {},
    removeEventListener() {},
    requestAnimationFrame: () => 1,
    URL,
    ...overrides.windowProps
  };
  const sandbox = {
    window: windowObj,
    document,
    navigator: windowObj.navigator,
    MutationObserver: class { observe() {} },
    ResizeObserver: class { observe() {} disconnect() {} },
    URL,
    console: { warn: () => {}, log: () => {}, error: () => {} },
    requestAnimationFrame: () => 1,
    setTimeout,
    clearTimeout
  };
  vm.runInNewContext(fs.readFileSync(WEBGL_ENGINE_PATH, 'utf8'), sandbox, { filename: WEBGL_ENGINE_PATH });
  const container = makeElement('div');
  container.className = 'd3';
  container.setAttribute('data-d3', 'motiontrack');
  const canvas = makeElement('canvas');
  canvas.className = 'd3c';
  container.appendChild(canvas);
  rootEl.appendChild(container);
  return { sandbox, window: windowObj, container, canvas, listeners };
}

// Test A: Three.js CDN network failure -> fallback to original canvas + bilingual message + retry
{
  let shouldFail = true;
  const THREE = createFakeThree();
  class GLTFLoader {
    setKTX2Loader() {}
    setMeshoptDecoder() {}
    async loadAsync(url) {
      if (url.includes('3d-api.freegameui.net')) throw new Error('Network unreachable');
      return { scene: new THREE.Group(), animations: [] };
    }
  }
  class OrbitControls { constructor() { this.target = new THREE.Vector3(); } update() {} dispose() {} }
  const env = loadEngineSandbox({
    lang: 'hi',
    onLine: false,
    windowProps: {
      VENU_THREE_IMPORTER: async url => {
        if (shouldFail) throw new Error('Failed to fetch module: ' + url);
        if (url.includes('three.module.js')) return THREE;
        if (url.includes('GLTFLoader.js')) return { GLTFLoader };
        if (url.includes('OrbitControls.js')) return { OrbitControls };
        throw new Error('Optional decoder offline');
      }
    }
  });
  const okFail = await env.window.VENU_WEBGL_MODELS.load(env.container, 'car');
  assert.equal(okFail, false, 'CDN failure should return false');
  assert.equal(env.container.dataset.modelState, 'fallback', 'CDN failure must activate fallback state');
  assert.notEqual(env.canvas.style.display, 'none', 'Original 3D canvas must stay visible on CDN failure');
  const banner = env.container.querySelector('.d3-webgl-status-error');
  assert.ok(banner, 'Fallback banner must be rendered');
  assert.match(banner.children[0].textContent, /ऑफ़लाइन|बिल्ट-इन 3D कैनवास/, 'Hindi fallback message must be displayed');

  // Recover CDN and click Retry (even with optional decoders offline and 3d-api.freegameui.net offline)
  shouldFail = false;
  const retryBtn = banner.children[1];
  assert.ok(retryBtn, 'Retry button must be available on CDN failure');
  const okRecovered = await env.window.VENU_WEBGL_MODELS.load(env.container, 'car');
  assert.equal(okRecovered, true, 'GLB model must load once core Three.js CDN recovers: ' + env.container.dataset.modelError);
  const status = env.window.VENU_WEBGL_MODELS.getStatus(env.container);
  assert.equal(status.loaded, true);
  assert.equal(status.modelState, 'loaded');
  assert.equal(status.vegetation.fallbackUsed, true, 'Procedural roadside fallback must activate when 3d-api.freegameui.net is unavailable');
}

// Test B: Three.js CDN timeout -> graceful fallback
{
  const env = loadEngineSandbox({
    lang: 'en',
    windowProps: {
      VENU_WEBGL_CDN_TIMEOUT_MS: 25,
      VENU_THREE_IMPORTER: () => new Promise(() => {})
    }
  });
  const ok = await env.window.VENU_WEBGL_MODELS.load(env.container, 'car');
  assert.equal(ok, false);
  assert.equal(env.container.dataset.modelState, 'fallback');
  assert.match(env.container.querySelector('.d3-webgl-status-error').children[0].textContent, /timed out/i);
}

// Test C: WebGL unavailable -> graceful fallback
{
  const THREE = createFakeThree({ webglThrow: true });
  class GLTFLoader { setKTX2Loader() {} setMeshoptDecoder() {} async loadAsync() { return { scene: new THREE.Group(), animations: [] }; } }
  class OrbitControls { constructor() { this.target = new THREE.Vector3(); } update() {} dispose() {} }
  const env = loadEngineSandbox({
    webglUnavailable: true,
    windowProps: {
      VENU_THREE_LOADERS: { THREE, GLTFLoader, OrbitControls }
    }
  });
  const ok = await env.window.VENU_WEBGL_MODELS.load(env.container, 'car');
  assert.equal(ok, false);
  assert.equal(env.container.dataset.modelState, 'fallback');
  assert.notEqual(env.canvas.style.display, 'none');
  assert.match(env.container.querySelector('.d3-webgl-status-error').children[0].textContent, /WebGL 3D is unavailable/i);
}

// Test D: GLB network error, timeout, and invalid response
{
  const THREE = createFakeThree();
  let mode = 'network';
  class GLTFLoader {
    setKTX2Loader() {}
    setMeshoptDecoder() {}
    async loadAsync(url) {
      if (url.includes('3d-api.freegameui.net')) return { scene: null }; // invalid roadside
      if (mode === 'network') throw new Error('Failed to fetch GLB');
      if (mode === 'timeout') return new Promise(() => {});
      if (mode === 'invalid') return { scene: null };
      const group = new THREE.Group();
      return { scene: group, animations: [] };
    }
  }
  class OrbitControls { constructor() { this.target = new THREE.Vector3(); } update() {} dispose() {} }
  const env = loadEngineSandbox({
    lang: 'en',
    windowProps: {
      VENU_WEBGL_MODEL_TIMEOUT_MS: 25,
      VENU_THREE_LOADERS: { THREE, GLTFLoader, OrbitControls }
    }
  });

  // 1. Network error
  mode = 'network';
  assert.equal(await env.window.VENU_WEBGL_MODELS.load(env.container, 'car'), false);
  assert.equal(env.container.dataset.modelState, 'error');
  assert.match(env.container.dataset.modelError, /Failed to fetch GLB/);

  // 2. Timeout
  mode = 'timeout';
  assert.equal(await env.window.VENU_WEBGL_MODELS.load(env.container, 'car'), false);
  assert.equal(env.container.dataset.modelState, 'error');
  assert.match(env.container.dataset.modelError, /timed out/i);

  // 3. Invalid response
  mode = 'invalid';
  assert.equal(await env.window.VENU_WEBGL_MODELS.load(env.container, 'man'), false);
  assert.equal(env.container.dataset.modelState, 'error');
  assert.match(env.container.dataset.modelError, /Invalid GLB/i);

  // 4. Success
  mode = 'ok';
  assert.equal(await env.window.VENU_WEBGL_MODELS.load(env.container, 'car'), true);
  assert.equal(env.container.dataset.modelState, 'loaded');
}

console.log('ALL TASK-009 FBX & WEBGL FALLBACK TESTS PASSED');
