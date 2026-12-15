// Pro 3D PBR CAD Engine (Three.js r170) for Class 11 Physics (Parts 4–15)
// Features distinct 3D PBR geometry for all 19 physics models, Orbit drag+zoom, topic sliders,
// and automatic fallback to VENU_P3D (part-3d-renderer.js) if Three.js/WebGL is unavailable.
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const THREE_ESM_URLS = [
    'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js',
    'https://unpkg.com/three@0.170.0/build/three.module.js'
  ];
  const THREE_UMD_FALLBACK = 'https://cdn.jsdelivr.net/npm/three@0.146.0/build/three.min.js';

  let threePromise = null;
  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Three.js timeout')), ms))
    ]);
  }
  function ensureThree() {
    if (window.THREE && window.THREE.WebGLRenderer) return Promise.resolve(window.THREE);
    if (threePromise) return threePromise;
    threePromise = (async () => {
      for (const url of THREE_ESM_URLS) {
        try {
          const mod = await withTimeout(import(url), 2500);
          if (mod && mod.WebGLRenderer) return mod;
        } catch (e) {}
      }
      return await withTimeout(new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = THREE_UMD_FALLBACK;
        s.async = true;
        s.onload = () => (window.THREE && window.THREE.WebGLRenderer ? resolve(window.THREE) : reject(new Error('Three.js load failed')));
        s.onerror = () => reject(new Error('Three.js load failed'));
        document.head.appendChild(s);
      }), 2500);
    })();
    return threePromise;
  }

  function addSimpleOrbit(THREE, camera, dom) {
    let dragging = false, px = 0, py = 0;
    let theta = 0.65, phi = 1.05, radius = 6.2;
    const target = new THREE.Vector3(0, 0, 0);
    function updateCam() {
      phi = Math.max(0.2, Math.min(Math.PI - 0.15, phi));
      radius = Math.max(2.5, Math.min(14, radius));
      camera.position.set(
        target.x + radius * Math.sin(phi) * Math.sin(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * Math.sin(phi) * Math.cos(theta)
      );
      camera.lookAt(target);
    }
    dom.addEventListener('pointerdown', e => { dragging = true; px = e.clientX; py = e.clientY; });
    window.addEventListener('pointerup', () => { dragging = false; });
    dom.addEventListener('pointermove', e => {
      if (!dragging) return;
      theta -= (e.clientX - px) * 0.009;
      phi -= (e.clientY - py) * 0.009;
      px = e.clientX; py = e.clientY;
      updateCam();
    });
    dom.addEventListener('wheel', e => {
      e.preventDefault();
      radius += e.deltaY * 0.004;
      updateCam();
    }, { passive: false });
    updateCam();
    return { setRadius(r) { radius = r; updateCam(); }, update: updateCam };
  }

  function detectProKind(container) {
    const rawKey = String(container.getAttribute('data-d3') || '');
    const reg = window.VENU_D3 && window.VENU_D3[rawKey];
    const key = String((reg && reg.baseKind) || rawKey).toLowerCase();
    const map = [
      'vector', 'cross', 'projectile', 'pulley', 'incline', 'banked',
      'loop', 'pendulum', 'spring', 'collision2d', 'torque3d', 'moi3d',
      'rolling3d', 'gyro3d', 'orbit3d', 'kepler3d', 'bernoulli3d',
      'capillary3d', 'wave3d',
      'dipole3d', 'field3d', 'gauss3d', 'shielding3d', 'cap3d',
      'helix3d', 'cyclotron3d', 'solenoid3d', 'magnet3d', 'emi3d',
      'transformer3d', 'ac3d', 'emwave3d', 'optics3d', 'ydse3d',
      'bohr3d', 'atom3d', 'photo3d', 'nuclei3d', 'semi3d',
      'cft3d', 'mol3d', 'circuit3d', 'galvo3d',
      'vsepr3d', 'orbital3d', 'mo3d', 'organic3d', 'crystal3d', 'conic3d'
    ];
    for (let i = 0; i < map.length; i++) {
      if (key === map[i]) return map[i];
    }
    return null;
  }

  function makeProcTex(THREE, kind) {
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 256;
    const c = cv.getContext('2d');
    if (kind === 'copper') {
      c.fillStyle = '#b45309'; c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 8) {
        c.fillStyle = y % 16 === 0 ? '#d97706' : '#78350f';
        c.fillRect(0, y, 256, 4);
      }
    } else if (kind === 'brushed') {
      c.fillStyle = '#cbd5e1'; c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 2) {
        const v = 185 + ((y * 17) % 45);
        c.fillStyle = 'rgb(' + v + ',' + (v + 4) + ',' + (v + 10) + ')';
        c.fillRect(0, y, 256, 1);
      }
    } else if (kind === 'bench') {
      c.fillStyle = '#0b1220'; c.fillRect(0, 0, 256, 256);
      c.strokeStyle = 'rgba(148,163,184,0.16)'; c.lineWidth = 1.5;
      for (let i = 0; i <= 256; i += 32) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(256, i); c.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeMats(THREE) {
    const copperTex = makeProcTex(THREE, 'copper');
    const brushedTex = makeProcTex(THREE, 'brushed');
    return {
      steel: new THREE.MeshStandardMaterial({ color: 0xdbe4ee, map: brushedTex, metalness: 0.92, roughness: 0.22 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.98, roughness: 0.08 }),
      darkMetal: new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.84, roughness: 0.34 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.92, roughness: 0.18 }),
      copper: new THREE.MeshStandardMaterial({ color: 0xd97706, map: copperTex, metalness: 0.88, roughness: 0.24 }),
      blue: new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.52, roughness: 0.28 }),
      red: new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.52, roughness: 0.28 }),
      green: new THREE.MeshStandardMaterial({ color: 0x16a34a, metalness: 0.48, roughness: 0.30 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.88, roughness: 0.20 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x78350f, metalness: 0.05, roughness: 0.55 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.05, roughness: 0.88 }),
      water: new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72, roughness: 0.08, metalness: 0.05, ior: 1.33, clearcoat: 1.0 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0xcbe7ff, transparent: true, opacity: 0.32, roughness: 0.05, metalness: 0.02, ior: 1.52, clearcoat: 1.0, clearcoatRoughness: 0.04 }),
      glowCyan: new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.9, roughness: 0.2 }),
      glowAmber: new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.85, roughness: 0.2 })
    };
  }

  function buildScene(THREE, scene, kind, sliders, readout, hi) {
    const M = makeMats(THREE);
    const root = new THREE.Group();
    scene.add(root);

    const grid = new THREE.GridHelper(8, 16, 0x475569, 0x1e293b);
    grid.position.y = -1.6;
    root.add(grid);

    let stepFn = () => {};

    if (kind === 'vector') {
      const origin = new THREE.Vector3(-0.6, -1.0, -0.4);
      const axX = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), origin, 2.8, 0x64748b, 0.14, 0.07);
      const axY = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), origin, 2.4, 0x64748b, 0.14, 0.07);
      const axZ = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), origin, 2.8, 0x64748b, 0.14, 0.07);
      root.add(axX, axY, axZ);
      const arrA = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), origin, 2, 0x3b82f6, 0.24, 0.13);
      const arrB = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), origin, 2, 0x22c55e, 0.24, 0.13);
      const arrR = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 1).normalize(), origin, 2.5, 0xf43f5e, 0.28, 0.15);
      const pLineMat = new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.12, gapSize: 0.08 });
      const pLine = new THREE.Line(new THREE.BufferGeometry(), pLineMat);
      root.add(arrA, arrB, arrR, pLine);
      sliders.innerHTML =
        '<label>|A|: <input data-a type="range" min="1" max="2.6" step="0.2" value="2"></label>' +
        '<label>|B|: <input data-b type="range" min="1" max="2.6" step="0.2" value="1.8"></label>' +
        '<label>θ (°): <input data-th type="range" min="15" max="150" step="5" value="60"></label>';
      const update = () => {
        const A = parseFloat(sliders.querySelector('[data-a]').value);
        const B = parseFloat(sliders.querySelector('[data-b]').value);
        const th = parseFloat(sliders.querySelector('[data-th]').value);
        const rad = th * Math.PI / 180;
        const vA = new THREE.Vector3(A, 0, 0);
        const vB = new THREE.Vector3(B * Math.cos(rad), 0.35 * B, B * Math.sin(rad));
        const vR = new THREE.Vector3().addVectors(vA, vB);
        arrA.setDirection(vA.clone().normalize()); arrA.setLength(vA.length(), 0.24, 0.13);
        arrB.setDirection(vB.clone().normalize()); arrB.setLength(vB.length(), 0.24, 0.13);
        arrR.setDirection(vR.clone().normalize()); arrR.setLength(vR.length(), 0.28, 0.15);
        const pA = origin.clone().add(vA), pB = origin.clone().add(vB), pR = origin.clone().add(vR);
        pLine.geometry.dispose();
        pLine.geometry = new THREE.BufferGeometry().setFromPoints([pA, pR, pB]);
        pLine.computeLineDistances();
        readout.innerHTML = '<b>|R = A + B|</b> = ' + vR.length().toFixed(2) + ' &nbsp;|&nbsp; <b>A·B</b> = ' + vA.dot(vB).toFixed(2);
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'cross') {
      const origin = new THREE.Vector3(0, -0.8, 0);
      const axX = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), origin, 2.5, 0x64748b, 0.14, 0.07);
      const axY = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), origin, 2.5, 0x64748b, 0.14, 0.07);
      const axZ = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), origin, 2.5, 0x64748b, 0.14, 0.07);
      root.add(axX, axY, axZ);
      const arrA = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), origin, 2, 0x3b82f6, 0.24, 0.13);
      const arrB = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), origin, 2, 0x22c55e, 0.24, 0.13);
      const arrC = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), origin, 2, 0xef4444, 0.28, 0.15);
      const areaMesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, side: THREE.DoubleSide }));
      root.add(arrA, arrB, arrC, areaMesh);
      sliders.innerHTML =
        '<label>|A|: <input data-a type="range" min="1" max="2.6" step="0.2" value="2"></label>' +
        '<label>|B|: <input data-b type="range" min="1" max="2.6" step="0.2" value="2"></label>' +
        '<label>θ (°): <input data-th type="range" min="10" max="170" step="5" value="70"></label>';
      const update = () => {
        const A = parseFloat(sliders.querySelector('[data-a]').value);
        const B = parseFloat(sliders.querySelector('[data-b]').value);
        const th = parseFloat(sliders.querySelector('[data-th]').value);
        const rad = th * Math.PI / 180;
        const vA = new THREE.Vector3(A, 0, 0);
        const vB = new THREE.Vector3(B * Math.cos(rad), 0, B * Math.sin(rad));
        arrA.setLength(A, 0.24, 0.13);
        arrB.setDirection(vB.clone().normalize()); arrB.setLength(B, 0.24, 0.13);
        const cross = A * B * Math.sin(rad);
        arrC.setDirection(new THREE.Vector3(0, 1, 0));
        arrC.setLength(Math.max(0.25, cross * 0.45), 0.28, 0.15);
        const p0 = origin, p1 = origin.clone().add(vA), p2 = origin.clone().add(vA).add(vB), p3 = origin.clone().add(vB);
        areaMesh.geometry.dispose();
        areaMesh.geometry = new THREE.BufferGeometry().setFromPoints([p0, p1, p2, p0, p2, p3]);
        readout.innerHTML = '<b>|A × B| = AB sin θ</b> = ' + cross.toFixed(2) + ' (+ĵ) &nbsp;|&nbsp; ' + (hi ? 'समांतर चतुर्भुज क्षेत्रफल' : 'Parallelogram Area') + ' = ' + cross.toFixed(2);
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'projectile') {
      const planet = new THREE.Mesh(new THREE.SphereGeometry(0.16, 28, 22), M.gold);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.12, 1.4), M.darkMetal);
      pad.position.y = -1.54;
      const velArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 1, 0).normalize(), new THREE.Vector3(-2, -1.45, 0), 0.8, 0x22c55e, 0.2, 0.11);
      const line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
      root.add(planet, pad, velArrow, line);
      sliders.innerHTML = '<label>u (m/s): <input data-u type="range" min="10" max="40" step="2" value="24"></label><label>θ (°): <input data-th type="range" min="15" max="80" step="5" value="45"></label>';
      let t = 0;
      const update = () => {
        const u = parseFloat(sliders.querySelector('[data-u]').value), th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        const R = (u * u * Math.sin(2 * th)) / 10, H = (u * u * Math.sin(th) * Math.sin(th)) / 20;
        const arr = [];
        for (let i = 0; i <= 40; i++) {
          const f = i / 40, x = -2 + 4 * f, y = -1.45 + 2.4 * (4 * f * (1 - f)) * (H / 32);
          arr.push(new THREE.Vector3(x, y, 0));
        }
        line.geometry.dispose(); line.geometry = new THREE.BufferGeometry().setFromPoints(arr);
        readout.innerHTML = '<b>R</b> = ' + R.toFixed(1) + ' m &nbsp;|&nbsp; <b>H_max</b> = ' + H.toFixed(1) + ' m &nbsp;|&nbsp; <b>T</b> = ' + ((2 * u * Math.sin(th)) / 10).toFixed(2) + ' s';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        t = (t + dt * 0.45) % 1;
        const th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        const u = parseFloat(sliders.querySelector('[data-u]').value);
        const H = (u * u * Math.sin(th) * Math.sin(th)) / 20;
        const px = -2 + 4 * t, py = -1.45 + 2.4 * (4 * t * (1 - t)) * (H / 32);
        const vx = 4, vy = 2.4 * 4 * (1 - 2 * t) * (H / 32);
        planet.position.set(px, py, 0);
        velArrow.position.set(px, py, 0);
        velArrow.setDirection(new THREE.Vector3(vx, vy, 0).normalize());
      };
    } else if (kind === 'orbit3d' || kind === 'kepler3d') {
      const central = new THREE.Mesh(new THREE.SphereGeometry(kind === 'kepler3d' ? 0.55 : 0.72, 32, 24), kind === 'kepler3d' ? M.gold : M.blue);
      root.add(central);
      const sat = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.24), M.gold);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.03, 0.18), M.steel);
      sat.add(wing); root.add(sat);
      const orbitLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
      const radLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfacc15 }));
      root.add(orbitLine, radLine);
      sliders.innerHTML = '<label>r / R_E: <input data-r type="range" min="1.2" max="4" step="0.2" value="2"></label><label>Eccentricity e: <input data-e type="range" min="0" max="0.65" step="0.05" value="' + (kind === 'kepler3d' ? '0.45' : '0.05') + '"></label>';
      let ang = 0;
      const update = () => {
        const rr = parseFloat(sliders.querySelector('[data-r]').value), e = parseFloat(sliders.querySelector('[data-e]').value);
        const a = 2.2, b = a * Math.sqrt(1 - e * e), f = a * e;
        central.position.set(kind === 'kepler3d' ? -f : 0, 0, 0);
        const pts = [];
        for (let i = 0; i <= 64; i++) {
          const th = (i / 64) * Math.PI * 2;
          pts.push(new THREE.Vector3(a * Math.cos(th), 0, b * Math.sin(th)));
        }
        orbitLine.geometry.dispose(); orbitLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);
        const vo = 7.91 / Math.sqrt(rr), ve = vo * Math.SQRT2;
        readout.innerHTML = '<b>v_o</b> = ' + vo.toFixed(2) + ' km/s &nbsp;|&nbsp; <b>v_e</b> = ' + ve.toFixed(2) + ' km/s &nbsp;|&nbsp; <b>T</b> = ' + (84.6 * Math.pow(rr, 1.5)).toFixed(0) + ' min';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const e = parseFloat(sliders.querySelector('[data-e]').value);
        const a = 2.2, b = a * Math.sqrt(1 - e * e);
        ang += dt * 1.1;
        const sx = a * Math.cos(ang), sz = b * Math.sin(ang);
        sat.position.set(sx, 0, sz);
        sat.lookAt(central.position);
        radLine.geometry.dispose();
        radLine.geometry = new THREE.BufferGeometry().setFromPoints([central.position.clone(), sat.position.clone()]);
      };
    } else if (kind === 'pulley') {
      const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 16), M.darkMetal);
      frame.position.set(0, 0.1, -0.35); root.add(frame);
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 16), M.steel);
      axle.rotation.x = Math.PI / 2; axle.position.set(0, 1.25, -0.15); root.add(axle);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.14, 32), M.brass);
      wheel.rotation.x = Math.PI / 2; wheel.position.y = 1.25; root.add(wheel);
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.48), M.blue);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.44), M.green);
      const rope1 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfacc15 }));
      const rope2 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfacc15 }));
      root.add(b1, b2, rope1, rope2);
      sliders.innerHTML = '<label>m₁ (kg): <input data-m1 type="range" min="1" max="15" step="1" value="6"></label><label>m₂ (kg): <input data-m2 type="range" min="1" max="15" step="1" value="4"></label>';
      let phase = 0;
      const update = () => {
        const m1 = parseFloat(sliders.querySelector('[data-m1]').value), m2 = parseFloat(sliders.querySelector('[data-m2]').value);
        const a = Math.abs(m1 - m2) * 10 / (m1 + m2), T = 2 * m1 * m2 * 10 / (m1 + m2);
        b1.scale.setScalar(0.8 + m1 * 0.03); b2.scale.setScalar(0.8 + m2 * 0.03);
        readout.innerHTML = '<b>a</b> = ' + a.toFixed(2) + ' m/s² &nbsp;|&nbsp; <b>T</b> = ' + T.toFixed(1) + ' N &nbsp;|&nbsp; <b>2T (Pulley)</b> = ' + (2 * T).toFixed(1) + ' N';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const m1 = parseFloat(sliders.querySelector('[data-m1]').value), m2 = parseFloat(sliders.querySelector('[data-m2]').value);
        const dir = m1 > m2 ? -1 : (m1 < m2 ? 1 : 0);
        phase = (phase + dt * 0.9) % (Math.PI * 2);
        const off = dir * Math.sin(phase) * 0.45;
        b1.position.set(-0.45, -0.1 + off, 0);
        b2.position.set(0.45, -0.1 - off, 0);
        rope1.geometry.dispose(); rope1.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.45, 1.25, 0), b1.position.clone()]);
        rope2.geometry.dispose(); rope2.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.45, 1.25, 0), b2.position.clone()]);
        wheel.rotation.y += dt * dir * 1.4;
      };
    } else if (kind === 'incline' || kind === 'rolling3d') {
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 1.6), M.steel);
      root.add(ramp);
      const body = kind === 'rolling3d'
        ? new THREE.Mesh(new THREE.SphereGeometry(0.28, 28, 22), M.brass)
        : new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.5), M.blue);
      const mgArrow = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 0), 0.75, 0xef4444, 0.16, 0.09);
      const nArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), 0.7, 0x22c55e, 0.16, 0.09);
      root.add(body, mgArrow, nArrow);
      sliders.innerHTML = '<label>θ (°): <input data-th type="range" min="5" max="45" step="1" value="25"></label><label>μ_s: <input data-mu type="range" min="0.05" max="0.6" step="0.05" value="0.25"></label>';
      let s = 0;
      const update = () => {
        const th = parseFloat(sliders.querySelector('[data-th]').value), mu = parseFloat(sliders.querySelector('[data-mu]').value);
        const rad = th * Math.PI / 180;
        ramp.rotation.z = -rad;
        nArrow.setDirection(new THREE.Vector3(Math.sin(rad), Math.cos(rad), 0).normalize());
        if (kind === 'rolling3d') {
          const a = (10 * Math.sin(rad)) / 1.4;
          readout.innerHTML = '<b>a (Solid Sphere)</b> = ' + a.toFixed(2) + ' m/s² &nbsp;|&nbsp; <b>θ_max(pure roll)</b> = ' + (Math.atan(3.5 * mu) * 180 / Math.PI).toFixed(1) + '°';
        } else {
          const slides = Math.tan(rad) > mu;
          const a = slides ? 10 * (Math.sin(rad) - mu * Math.cos(rad)) : 0;
          readout.innerHTML = '<b>θ_repose</b> = ' + (Math.atan(mu) * 180 / Math.PI).toFixed(1) + '° &nbsp;|&nbsp; <b>a</b> = ' + a.toFixed(2) + ' m/s²';
        }
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        s = (s + dt * 0.65) % 1;
        const pos = -1.4 + 2.8 * s;
        const bx = pos * Math.cos(th), by = -pos * Math.sin(th) + (kind === 'rolling3d' ? 0.35 : 0.25);
        body.position.set(bx, by, 0);
        body.rotation.z = kind === 'rolling3d' ? -s * 12 : -th;
        mgArrow.position.set(bx, by, 0);
        nArrow.position.set(bx, by, 0);
      };
    } else if (kind === 'banked') {
      // Actual 3D banked circular track (conical ring) + orbiting car block
      const trackPts = [new THREE.Vector2(1.4, -0.35), new THREE.Vector2(2.3, 0.25), new THREE.Vector2(2.3, 0.15), new THREE.Vector2(1.4, -0.45)];
      const track = new THREE.Mesh(new THREE.LatheGeometry(trackPts, 48), M.darkMetal);
      root.add(track);
      const car = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.28), M.red);
      root.add(car);
      sliders.innerHTML = '<label>Bank θ (°): <input data-th type="range" min="10" max="40" step="2" value="22"></label><label>Speed v (m/s): <input data-v type="range" min="8" max="28" step="2" value="16"></label>';
      let ang = 0;
      const update = () => {
        const th = parseFloat(sliders.querySelector('[data-th]').value), v = parseFloat(sliders.querySelector('[data-v]').value);
        const vIdeal = Math.sqrt(40 * 10 * Math.tan(th * Math.PI / 180));
        readout.innerHTML = '<b>θ</b> = ' + th + '° &nbsp;|&nbsp; <b>v_ideal (R=40m)</b> = ' + vIdeal.toFixed(1) + ' m/s &nbsp;|&nbsp; <b>v_now</b> = ' + v + ' m/s';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        const v = parseFloat(sliders.querySelector('[data-v]').value);
        ang += dt * (v / 12);
        const R = 1.85;
        car.position.set(R * Math.cos(ang), 0.05, R * Math.sin(ang));
        car.rotation.y = -ang + Math.PI / 2;
        car.rotation.x = -th * 0.8;
      };
    } else if (kind === 'loop') {
      const stand = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.05, 16, 64), M.steel);
      root.add(stand);
      const bob = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 22), M.brass);
      const tArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1.3, 0), 0.7, 0x22c55e, 0.16, 0.09);
      root.add(bob, tArrow);
      sliders.innerHTML = '<label>u / √(gL): <input data-v type="range" min="1.2" max="4" step="0.2" value="2.4"></label>';
      let ang = 0;
      const update = () => {
        const v = parseFloat(sliders.querySelector('[data-v]').value);
        readout.innerHTML = '<b>u / √(gL)</b> = ' + v.toFixed(1) + ' &nbsp;|&nbsp; ' + (v >= Math.sqrt(5) ? '<span style="color:#16a34a">Completes Loop! (u ≥ √5gL)</span>' : '<span style="color:#dc2626">Slacks before top</span>');
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const v = parseFloat(sliders.querySelector('[data-v]').value);
        ang += dt * v * 0.9;
        const bx = 1.3 * Math.sin(ang), by = -1.3 * Math.cos(ang);
        bob.position.set(bx, by, 0);
        tArrow.position.set(bx, by, 0);
        tArrow.setDirection(new THREE.Vector3(-bx, -by, 0).normalize());
      };
    } else if (kind === 'pendulum') {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.8, 12), M.darkMetal);
      stand.position.set(0, -0.1, 0); root.add(stand);
      const pivot = new THREE.Vector3(0, 1.3, 0);
      const bob = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 22), M.brass);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.015, 8, 48), M.steel);
      ring.rotation.x = Math.PI / 2;
      const stringLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfacc15 }));
      root.add(bob, ring, stringLine);
      sliders.innerHTML = '<label>Cone θ (°): <input data-th type="range" min="15" max="55" step="5" value="30"></label><label>ω (rad/s): <input data-w type="range" min="1" max="4" step="0.2" value="2.2"></label>';
      let ang = 0;
      const update = () => {
        const th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        const w = parseFloat(sliders.querySelector('[data-w]').value);
        const L = 2.0, r = L * Math.sin(th), y = 1.3 - L * Math.cos(th);
        ring.scale.setScalar(r); ring.position.y = y;
        readout.innerHTML = '<b>θ</b> = ' + (th * 180 / Math.PI).toFixed(0) + '° &nbsp;|&nbsp; <b>T = 2π√(L cos θ / g)</b> = ' + (2 * Math.PI * Math.sqrt(L * Math.cos(th) / 9.8)).toFixed(2) + ' s &nbsp;|&nbsp; <b>ω</b> = ' + w.toFixed(1) + ' rad/s';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        const w = parseFloat(sliders.querySelector('[data-w]').value);
        ang += dt * w;
        const L = 2.0, r = L * Math.sin(th), y = 1.3 - L * Math.cos(th);
        bob.position.set(r * Math.cos(ang), y, r * Math.sin(ang));
        stringLine.geometry.dispose();
        stringLine.geometry = new THREE.BufferGeometry().setFromPoints([pivot, bob.position.clone()]);
      };
    } else if (kind === 'spring') {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.4, 1.4), M.darkMetal);
      wall.position.set(-2.1, 0, 0); root.add(wall);
      const mass = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), M.brass);
      const springLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
      root.add(mass, springLine);
      sliders.innerHTML = '<label>k (N/m): <input data-k type="range" min="100" max="500" step="50" value="250"></label><label>Amp (m): <input data-a type="range" min="0.3" max="1.2" step="0.1" value="0.8"></label>';
      let t = 0;
      const update = () => {
        const k = parseFloat(sliders.querySelector('[data-k]').value), a = parseFloat(sliders.querySelector('[data-a]').value);
        readout.innerHTML = '<b>F = −kx</b> &nbsp;|&nbsp; <b>ω = √(k/m)</b> = ' + Math.sqrt(k).toFixed(1) + ' rad/s &nbsp;|&nbsp; <b>U_max = ½kA²</b> = ' + (0.5 * k * a * a).toFixed(1) + ' J';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const k = parseFloat(sliders.querySelector('[data-k]').value), a = parseFloat(sliders.querySelector('[data-a]').value);
        t += dt * Math.sqrt(k) * 0.25;
        const x = a * Math.sin(t);
        mass.position.set(x, 0, 0);
        const pts = [], coils = 12, startX = -2.0, endX = x - 0.28;
        for (let i = 0; i <= coils * 8; i++) {
          const u = i / (coils * 8), cx = startX + (endX - startX) * u, ang = u * coils * Math.PI * 2;
          pts.push(new THREE.Vector3(cx, 0.2 * Math.sin(ang), 0.2 * Math.cos(ang)));
        }
        springLine.geometry.dispose();
        springLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);
      };
    } else if (kind === 'collision2d') {
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 22), M.blue);
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 22), M.gold);
      root.add(b1, b2);
      sliders.innerHTML = '<label>Impact α (°): <input data-al type="range" min="15" max="60" step="5" value="30"></label>';
      let ph = 0;
      const update = () => {
        const al = parseFloat(sliders.querySelector('[data-al]').value);
        readout.innerHTML = '<b>m₁ = m₂ (Elastic)</b> &nbsp;|&nbsp; <b>θ₁ + θ₂ = 90°</b> &nbsp;|&nbsp; <b>α</b> = ' + al + '°';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const al = parseFloat(sliders.querySelector('[data-al]').value) * Math.PI / 180;
        ph = (ph + dt * 0.7) % 2;
        if (ph < 1) {
          b1.position.set(-1.8 + ph * 1.8, 0, 0);
          b2.position.set(0, 0, 0.18);
        } else {
          const k = ph - 1;
          b1.position.set(k * 1.6 * Math.sin(al), 0, -k * 1.6 * Math.cos(al));
          b2.position.set(k * 1.6 * Math.cos(al), 0, 0.18 + k * 1.6 * Math.sin(al));
        }
      };
    } else if (kind === 'torque3d') {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 16), M.darkMetal);
      post.position.y = -0.7; root.add(post);
      const arm = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 0), 1.6, 0x3b82f6, 0.2, 0.1);
      const fArr = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1.6, 0, 0), 1.1, 0x22c55e, 0.22, 0.12);
      const tauArr = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), 1.4, 0xef4444, 0.25, 0.14);
      root.add(arm, fArr, tauArr);
      sliders.innerHTML = '<label>r (m): <input data-r type="range" min="0.8" max="2.4" step="0.2" value="1.6"></label><label>θ (°): <input data-th type="range" min="15" max="165" step="5" value="90"></label>';
      const update = () => {
        const r = parseFloat(sliders.querySelector('[data-r]').value), th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        arm.setLength(r, 0.2, 0.1);
        fArr.position.set(r, 0, 0);
        fArr.setDirection(new THREE.Vector3(Math.cos(th), 0, Math.sin(th)).normalize());
        const tau = r * 10 * Math.sin(th);
        tauArr.setLength(Math.max(0.25, tau * 0.1), 0.25, 0.14);
        readout.innerHTML = '<b>τ = r F sin θ</b> = ' + tau.toFixed(1) + ' N·m (+ĵ) &nbsp;|&nbsp; <b>F = 10 N</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'moi3d') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.14, 40), M.brass);
      const cmAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12), M.gold);
      const parAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12), M.red);
      const grp = new THREE.Group(); grp.add(disc, cmAxis); root.add(grp, parAxis);
      sliders.innerHTML = '<label>Offset d / R: <input data-d type="range" min="0" max="1" step="0.1" value="0.5"></label>';
      let ang = 0;
      const update = () => {
        const d = parseFloat(sliders.querySelector('[data-d]').value);
        parAxis.position.x = d * 1.2;
        readout.innerHTML = '<b>I = I_cm + Md²</b> = ' + (0.5 + d * d).toFixed(2) + ' MR² &nbsp;|&nbsp; <b>d/R</b> = ' + d.toFixed(1);
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const d = parseFloat(sliders.querySelector('[data-d]').value);
        ang += dt * 1.6;
        grp.position.set(d * 1.2 * (1 - Math.cos(ang)), 0, -d * 1.2 * Math.sin(ang));
        grp.rotation.y = ang;
      };
    } else if (kind === 'gyro3d') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.16, 40), M.brass);
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 16), M.steel);
      axle.rotation.z = Math.PI / 2; disc.rotation.z = Math.PI / 2;
      const grp = new THREE.Group(); grp.add(disc, axle); root.add(grp);
      sliders.innerHTML = '<label>ω_spin (rad/s): <input data-w type="range" min="5" max="40" step="5" value="20"></label>';
      let pAng = 0;
      const update = () => {
        const w = parseFloat(sliders.querySelector('[data-w]').value);
        readout.innerHTML = '<b>ω_spin</b> = ' + w + ' rad/s &nbsp;|&nbsp; <b>Ω_precession = Mgr / (Iω_s)</b> = ' + (20 / w).toFixed(2) + ' rad/s';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const w = parseFloat(sliders.querySelector('[data-w]').value);
        disc.rotation.y += dt * w * 0.2;
        pAng += dt * (20 / w) * 0.6;
        grp.rotation.y = pAng;
      };
    } else if (kind === 'bernoulli3d') {
      // Venturi tube: wide-narrow-wide profile + 2 pressure manometer tubes + fluid tracer spheres
      const leftTube = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.2, 28, 1, true), M.glass);
      leftTube.rotation.z = Math.PI / 2; leftTube.position.x = -1.4;
      const conv = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.65, 0.8, 28, 1, true), M.glass);
      conv.rotation.z = Math.PI / 2; conv.position.x = -0.4;
      const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.8, 28, 1, true), M.glass);
      throat.rotation.z = Math.PI / 2; throat.position.x = 0.4;
      const div = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.28, 0.8, 28, 1, true), M.glass);
      div.rotation.z = Math.PI / 2; div.position.x = 1.2;
      const man1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 16), M.water);
      man1.position.set(-1.4, 1.0, 0);
      const man2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 16), M.water);
      man2.position.set(0.4, 0.45, 0);
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 16), M.red);
      root.add(leftTube, conv, throat, div, man1, man2, drop);
      sliders.innerHTML = '<label>Flow Speed v₁ (m/s): <input data-p type="range" min="1" max="5" step="0.5" value="2.5"></label>';
      let t = 0;
      const update = () => {
        const p = parseFloat(sliders.querySelector('[data-p]').value);
        readout.innerHTML = '<b>v₁</b> = ' + p.toFixed(1) + ' m/s &nbsp;|&nbsp; <b>v_throat</b> = ' + (p * 2.3).toFixed(1) + ' m/s &nbsp;|&nbsp; <b>ΔP = ½ρ(v₂²−v₁²)</b> = ' + (0.5 * (p * p * 4.3)).toFixed(1) + ' kPa';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const p = parseFloat(sliders.querySelector('[data-p]').value);
        const speedBoost = (drop.position.x > -0.2 && drop.position.x < 0.9) ? 2.2 : 1.0;
        t = (t + dt * p * 0.22 * speedBoost) % 1;
        drop.position.set(-1.9 + 3.5 * t, 0, 0);
      };
    } else if (kind === 'capillary3d') {
      const beaker = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 1.1, 32, 1, true), M.glass);
      beaker.position.y = -0.95;
      const pool = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.6, 32), M.water);
      pool.position.y = -1.2;
      const capTube = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.4, 24, 1, true), M.glass);
      capTube.position.y = 0.0;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.2, 24), M.blue);
      root.add(beaker, pool, capTube, col);
      sliders.innerHTML = '<label>Tube Radius r (mm): <input data-p type="range" min="0.4" max="1.6" step="0.2" value="0.8"></label>';
      const update = () => {
        const r = parseFloat(sliders.querySelector('[data-p]').value);
        const hNorm = Math.min(2.0, 0.9 / r);
        capTube.scale.set(r, 1, r);
        col.scale.set(r, hNorm, r);
        col.position.y = -0.9 + hNorm * 0.6;
        readout.innerHTML = '<b>r</b> = ' + r.toFixed(1) + ' mm &nbsp;|&nbsp; <b>h = 2T cos θ / (rρg)</b> = ' + (14.8 / r).toFixed(1) + ' mm';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'wave3d') {
      const balls = [];
      for (let i = 0; i <= 24; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), i % 6 === 0 ? M.red : M.gold);
        b.position.x = -2.2 + (4.4 * i) / 24;
        root.add(b); balls.push(b);
      }
      const waveLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
      root.add(waveLine);
      sliders.innerHTML = '<label>Harmonic n: <input data-n type="range" min="1" max="4" step="1" value="2"></label>';
      let t = 0;
      const update = () => {
        const n = parseInt(sliders.querySelector('[data-n]').value, 10);
        readout.innerHTML = '<b>Harmonic n = ' + n + '</b> &nbsp;|&nbsp; <b>λ_n = 2L/' + n + '</b> &nbsp;|&nbsp; <b>Nodes</b> = ' + (n + 1);
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        t += dt * 4;
        const n = parseInt(sliders.querySelector('[data-n]').value, 10);
        const pts = [];
        balls.forEach((b, idx) => {
          const u = idx / 24;
          b.position.y = 0.85 * Math.sin(n * Math.PI * u) * Math.cos(t);
          pts.push(b.position.clone());
        });
        waveLine.geometry.dispose();
        waveLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);
      };
    } else if (kind === 'dipole3d' || kind === 'field3d') {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 20), M.brass);
      rod.rotation.z = Math.PI / 2;
      const posQ = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 20), M.red);
      posQ.position.x = 1.1;
      const negQ = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 20), M.blue);
      negQ.position.x = -1.1;
      const dipGrp = new THREE.Group();
      dipGrp.add(rod, posQ, negQ);
      root.add(dipGrp);
      for (let i = -2; i <= 2; i++) {
        const arr = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-2.6, i * 0.55, 0), 5.2, 0x38bdf8, 0.25, 0.14);
        root.add(arr);
      }
      sliders.innerHTML = '<label>Dipole Angle θ (°): <input data-th type="range" min="0" max="180" step="5" value="35"></label><label>E-Field (kN/C): <input data-ef type="range" min="1" max="10" step="1" value="5"></label>';
      const update = () => {
        const th = parseFloat(sliders.querySelector('[data-th]').value);
        const ef = parseFloat(sliders.querySelector('[data-ef]').value);
        dipGrp.rotation.z = (th * Math.PI) / 180;
        const tau = (ef * Math.sin(dipGrp.rotation.z)).toFixed(2);
        readout.innerHTML = '<b>θ = ' + th + '°</b> &nbsp;|&nbsp; <b>E = ' + ef + ' kN/C</b> &nbsp;|&nbsp; <b>τ = pE sinθ ∝ ' + tau + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'gauss3d') {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.38, 28, 20), M.copper);
      const shell = new THREE.Mesh(new THREE.SphereGeometry(1.45, 36, 24), M.glass);
      root.add(core, shell);
      const dirs = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[0.7,0.7,0],[-0.7,0.7,0],[0.7,-0.7,0],[-0.7,-0.7,0]];
      dirs.forEach(d => {
        const v = new THREE.Vector3(d[0], d[1], d[2]).normalize();
        root.add(new THREE.ArrowHelper(v, v.clone().multiplyScalar(0.5), 1.4, 0xfacc15, 0.22, 0.12));
      });
      sliders.innerHTML = '<label>Gaussian Radius r (m): <input data-r type="range" min="0.9" max="2.1" step="0.1" value="1.4"></label><label>Charge q (μC): <input data-q type="range" min="1" max="10" step="1" value="4"></label>';
      const update = () => {
        const r = parseFloat(sliders.querySelector('[data-r]').value);
        const q = parseFloat(sliders.querySelector('[data-q]').value);
        shell.scale.setScalar(r / 1.45);
        const flux = (q * 113).toFixed(0);
        readout.innerHTML = '<b>r = ' + r.toFixed(1) + ' m</b> &nbsp;|&nbsp; <b>q = ' + q + ' μC</b> &nbsp;|&nbsp; <b>Φ = q/ε₀ = ' + flux + ' kN·m²/C (Independent of r!)</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'shielding3d' || kind === 'cap3d') {
      const pTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 1.8), M.steel); pTop.position.y = 0.75;
      const pBot = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 1.8), M.steel); pBot.position.y = -0.75;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 1.6), M.glass);
      root.add(pTop, pBot, slab);
      for (let x = -0.9; x <= 0.9; x += 0.6) {
        root.add(new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(x, 0.65, 0), 1.3, 0x22d3ee, 0.18, 0.1));
      }
      sliders.innerHTML = '<label>Dielectric Insert (%): <input data-ins type="range" min="0" max="100" step="5" value="70"></label><label>Dielectric κ: <input data-k type="range" min="1" max="8" step="0.5" value="4"></label>';
      const update = () => {
        const ins = parseFloat(sliders.querySelector('[data-ins]').value) / 100;
        const k = parseFloat(sliders.querySelector('[data-k]').value);
        slab.position.x = (1 - ins) * 2.4;
        const ceff = (1 - ins + ins * k).toFixed(2);
        readout.innerHTML = '<b>Insertion = ' + Math.round(ins * 100) + '%</b> &nbsp;|&nbsp; <b>κ = ' + k + '</b> &nbsp;|&nbsp; <b>C_eff / C₀ = ' + ceff + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'helix3d' || kind === 'cyclotron3d') {
      const dee1 = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.25, 32, 1, false, 0, Math.PI), M.brass);
      dee1.position.x = 0.12; dee1.position.y = -0.5;
      const dee2 = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.25, 32, 1, false, Math.PI, Math.PI), M.brass);
      dee2.position.x = -0.12; dee2.position.y = -0.5;
      const bArr = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1.0, 0), 2.8, 0x38bdf8, 0.25, 0.15);
      const particle = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), M.glowCyan);
      const helixLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfbbf24 }));
      root.add(dee1, dee2, bArr, particle, helixLine);
      sliders.innerHTML = '<label>Magnetic Field B (T): <input data-b type="range" min="0.5" max="3.0" step="0.1" value="1.2"></label><label>Pitch Angle θ (°): <input data-th type="range" min="10" max="80" step="5" value="60"></label>';
      let t = 0;
      const update = () => {
        const B = parseFloat(sliders.querySelector('[data-b]').value);
        const th = parseFloat(sliders.querySelector('[data-th]').value);
        const rad = Math.min(1.5, (1.4 * Math.sin(th * Math.PI / 180)) / B);
        const pts = [];
        for (let i = 0; i <= 120; i++) {
          const a = i * 0.22;
          pts.push(new THREE.Vector3(rad * Math.cos(a), -0.3 + i * 0.015 * Math.cos(th * Math.PI / 180), rad * Math.sin(a)));
        }
        helixLine.geometry.dispose();
        helixLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);
        readout.innerHTML = '<b>B = ' + B.toFixed(1) + ' T</b> &nbsp;|&nbsp; <b>r = mv sinθ / qB</b> &nbsp;|&nbsp; <b>Pitch p = v cosθ · T</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        t += dt * 3.5;
        const B = parseFloat(sliders.querySelector('[data-b]').value);
        const th = parseFloat(sliders.querySelector('[data-th]').value) * Math.PI / 180;
        const rad = Math.min(1.5, (1.4 * Math.sin(th)) / B);
        const u = (t % 6.28);
        particle.position.set(rad * Math.cos(u * 3), -0.3 + (u / 6.28) * 1.6 * Math.cos(th), rad * Math.sin(u * 3));
      };
    } else if (kind === 'solenoid3d' || kind === 'magnet3d') {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 3.2, 28), M.glass);
      core.rotation.z = Math.PI / 2;
      root.add(core);
      for (let x = -1.4; x <= 1.4; x += 0.2) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.045, 12, 32), M.copper);
        ring.rotation.y = Math.PI / 2;
        ring.position.x = x;
        root.add(ring);
      }
      for (let y = -0.25; y <= 0.25; y += 0.25) {
        root.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-2.1, y, 0), 4.2, 0x22d3ee, 0.22, 0.12));
      }
      sliders.innerHTML = '<label>Current I (A): <input data-i type="range" min="1" max="10" step="0.5" value="4"></label><label>Turns/cm n: <input data-n type="range" min="5" max="25" step="1" value="12"></label>';
      const update = () => {
        const I = parseFloat(sliders.querySelector('[data-i]').value);
        const n = parseFloat(sliders.querySelector('[data-n]').value);
        const B = (4 * Math.PI * 1e-7 * n * 100 * I * 1000).toFixed(2);
        readout.innerHTML = '<b>I = ' + I + ' A</b> &nbsp;|&nbsp; <b>n = ' + n + ' /cm</b> &nbsp;|&nbsp; <b>B = μ₀nI = ' + B + ' mT</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'emi3d') {
      const coilGrp = new THREE.Group();
      for (let x = -0.6; x <= 0.6; x += 0.15) {
        const turn = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.045, 12, 32), M.copper);
        turn.rotation.y = Math.PI / 2; turn.position.x = x;
        coilGrp.add(turn);
      }
      coilGrp.position.x = 0.7;
      const magN = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.42), M.red); magN.position.x = 0.45;
      const magS = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 0.42), M.blue); magS.position.x = -0.45;
      const magnet = new THREE.Group(); magnet.add(magN, magS); magnet.position.x = -1.2;
      const meter = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.16, 28), M.brass);
      meter.rotation.x = Math.PI / 2; meter.position.set(0.7, 1.35, 0);
      const needle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.04), M.red);
      needle.position.set(0.7, 1.35, 0.1);
      root.add(coilGrp, magnet, meter, needle);
      sliders.innerHTML = '<label>Magnet Speed v: <input data-v type="range" min="1" max="5" step="0.5" value="2.5"></label>';
      let t = 0;
      const update = () => {
        const v = parseFloat(sliders.querySelector('[data-v]').value);
        readout.innerHTML = '<b>Faraday + Lenz Law</b> &nbsp;|&nbsp; <b>Speed v = ' + v + '</b> &nbsp;|&nbsp; <b>ε = −N (dΦ/dt)</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const v = parseFloat(sliders.querySelector('[data-v]').value);
        t += dt * v * 1.4;
        magnet.position.x = -1.1 + 1.05 * Math.sin(t);
        const vel = Math.cos(t) * v;
        needle.rotation.z = -vel * 0.22;
      };
    } else if (kind === 'transformer3d' || kind === 'ac3d') {
      const coreFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 0.55), M.darkMetal);
      const hole = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 0.6), new THREE.MeshStandardMaterial({ color: 0x0b1220 }));
      root.add(coreFrame, hole);
      for (let y = -0.45; y <= 0.45; y += 0.15) {
        const pCoil = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.09, 0.72), M.copper);
        pCoil.position.set(-1.05, y, 0);
        const sCoil = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.09, 0.72), M.brass);
        sCoil.position.set(1.05, y, 0);
        root.add(pCoil, sCoil);
      }
      sliders.innerHTML = '<label>Primary V_p (V): <input data-vp type="range" min="50" max="240" step="10" value="220"></label><label>Ratio N₂/N₁: <input data-k type="range" min="0.2" max="4.0" step="0.2" value="2.0"></label>';
      const update = () => {
        const vp = parseFloat(sliders.querySelector('[data-vp]').value);
        const k = parseFloat(sliders.querySelector('[data-k]').value);
        const vs = (vp * k).toFixed(0);
        readout.innerHTML = '<b>V_p = ' + vp + ' V</b> &nbsp;|&nbsp; <b>N₂/N₁ = ' + k.toFixed(1) + '</b> &nbsp;|&nbsp; <b>V_s = ' + vs + ' V (' + (k >= 1 ? 'Step-Up' : 'Step-Down') + ')</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'emwave3d') {
      const ePts = [], bPts = [];
      const eLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x22d3ee }));
      const bLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfbbf24 }));
      const axis = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-2.6, 0, 0), 5.2, 0xe2e8f0, 0.22, 0.12);
      root.add(eLine, bLine, axis);
      sliders.innerHTML = '<label>Frequency ω: <input data-w type="range" min="1" max="5" step="0.5" value="2.5"></label>';
      let t = 0;
      const update = () => {
        const w = parseFloat(sliders.querySelector('[data-w]').value);
        readout.innerHTML = '<b>E ⊥ B ⊥ c</b> &nbsp;|&nbsp; <b>ω = ' + w + '</b> &nbsp;|&nbsp; <b>S = (E × B)/μ₀ along +X</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const w = parseFloat(sliders.querySelector('[data-w]').value);
        t += dt * w * 2.2;
        ePts.length = 0; bPts.length = 0;
        for (let i = 0; i <= 60; i++) {
          const x = -2.4 + (4.8 * i) / 60;
          const amp = Math.sin(2.8 * x - t);
          ePts.push(new THREE.Vector3(x, amp * 0.9, 0));
          bPts.push(new THREE.Vector3(x, 0, amp * 0.9));
        }
        eLine.geometry.dispose(); eLine.geometry = new THREE.BufferGeometry().setFromPoints(ePts);
        bLine.geometry.dispose(); bLine.geometry = new THREE.BufferGeometry().setFromPoints(bPts);
      };
    } else if (kind === 'optics3d') {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 0.45), M.steel); rail.position.y = -1.0;
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 24), M.glass);
      lens.scale.set(0.22, 1.0, 1.0);
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 1.0, 16), M.brass); stand.position.y = -0.5;
      const obj = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.7, 16), M.glowAmber); obj.position.set(-1.8, 0.35, 0);
      const scr = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 1.2), M.darkMetal); scr.position.set(1.8, 0, 0);
      const img = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.7, 16), M.glowCyan); img.rotation.z = Math.PI; img.position.set(1.72, -0.35, 0);
      const rayLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfacc15 }));
      root.add(rail, lens, stand, obj, scr, img, rayLine);
      sliders.innerHTML = '<label>Object Distance |u| (cm): <input data-u type="range" min="15" max="60" step="1" value="30"></label><label>Focal Length f (cm): <input data-f type="range" min="10" max="25" step="1" value="15"></label>';
      const update = () => {
        const u = parseFloat(sliders.querySelector('[data-u]').value);
        const f = parseFloat(sliders.querySelector('[data-f]').value);
        const v = Math.abs(u - f) < 0.5 ? 999 : (u * f) / (u - f);
        const ux = -Math.min(2.5, u / 16);
        const vx = v > 0 ? Math.min(2.5, v / 16) : 2.5;
        obj.position.x = ux;
        scr.position.x = vx;
        const mag = Math.min(2.2, Math.abs(v / u));
        img.visible = v > 0;
        img.position.set(vx - 0.06, -0.35 * mag, 0);
        img.scale.set(1, mag, 1);
        rayLine.geometry.dispose();
        rayLine.geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(ux, 0.65, 0), new THREE.Vector3(0, 0.65, 0), new THREE.Vector3(vx, -0.65 * mag, 0),
          new THREE.Vector3(ux, 0.65, 0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(vx, -0.65 * mag, 0)
        ]);
        readout.innerHTML = '<b>u = -' + u + ' cm</b> &nbsp;|&nbsp; <b>f = +' + f + ' cm</b> &nbsp;|&nbsp; <b>v = ' + (v > 500 ? '∞' : (v > 0 ? '+' : '') + v.toFixed(1) + ' cm') + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'ydse3d') {
      const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.7, 20), M.brass);
      laser.rotation.z = Math.PI / 2; laser.position.x = -2.4;
      const slitPlate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.8, 1.6), M.darkMetal); slitPlate.position.x = -0.8;
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.9, 1.8), M.steel); screen.position.x = 2.0;
      root.add(laser, slitPlate, screen);
      const fringes = [];
      for (let i = -4; i <= 4; i++) {
        const fr = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 1.5), M.glowCyan);
        fr.position.set(1.94, i * 0.18, 0);
        root.add(fr); fringes.push(fr);
      }
      sliders.innerHTML = '<label>Wavelength λ (nm): <input data-l type="range" min="400" max="700" step="20" value="560"></label><label>Slit Separation d (mm): <input data-d type="range" min="0.5" max="2.5" step="0.1" value="1.0"></label>';
      const update = () => {
        const lam = parseFloat(sliders.querySelector('[data-l]').value);
        const d = parseFloat(sliders.querySelector('[data-d]').value);
        const beta = (lam * 0.001) / d;
        fringes.forEach((fr, idx) => { fr.position.y = (idx - 4) * beta * 0.35; });
        readout.innerHTML = '<b>λ = ' + lam + ' nm</b> &nbsp;|&nbsp; <b>d = ' + d + ' mm</b> &nbsp;|&nbsp; <b>Fringe Width β = λD/d ∝ ' + beta.toFixed(2) + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'bohr3d' || kind === 'atom3d') {
      const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 18), M.glowAmber);
      root.add(nuc);
      const orbits = [0.75, 1.35, 2.05];
      orbits.forEach(r => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 12, 64), M.steel);
        ring.rotation.x = Math.PI / 2;
        root.add(ring);
      });
      const elec = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 14), M.glowCyan);
      root.add(elec);
      sliders.innerHTML = '<label>Orbit n: <input data-n type="range" min="1" max="3" step="1" value="2"></label>';
      let t = 0;
      const update = () => {
        const n = parseInt(sliders.querySelector('[data-n]').value, 10);
        const en = (-13.6 / (n * n)).toFixed(2);
        readout.innerHTML = '<b>Shell n = ' + n + '</b> &nbsp;|&nbsp; <b>r_n = ' + (n * n) + ' a₀</b> &nbsp;|&nbsp; <b>E_n = ' + en + ' eV</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const n = parseInt(sliders.querySelector('[data-n]').value, 10);
        const r = orbits[n - 1];
        t += dt * (4 / n);
        elec.position.set(r * Math.cos(t), 0, r * Math.sin(t));
      };
    } else if (kind === 'photo3d') {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 2.8, 32), M.glass);
      tube.rotation.z = Math.PI / 2;
      const cathode = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 24, 1, true, -0.9, 1.8), M.brass);
      cathode.position.x = -0.95;
      const anode = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 16), M.steel);
      anode.position.x = 0.95;
      const eBall = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), M.glowCyan);
      root.add(tube, cathode, anode, eBall);
      sliders.innerHTML = '<label>Frequency ν (×10¹⁴ Hz): <input data-nu type="range" min="3" max="12" step="0.5" value="8"></label>';
      let t = 0;
      const update = () => {
        const nu = parseFloat(sliders.querySelector('[data-nu]').value);
        const ke = Math.max(0, (nu - 5) * 0.41).toFixed(2);
        readout.innerHTML = '<b>ν = ' + nu + '×10¹⁴ Hz</b> &nbsp;|&nbsp; <b>ν₀ = 5×10¹⁴ Hz</b> &nbsp;|&nbsp; <b>K_max = ' + ke + ' eV</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const nu = parseFloat(sliders.querySelector('[data-nu]').value);
        if (nu <= 5) { eBall.visible = false; return; }
        eBall.visible = true;
        t = (t + dt * (nu - 4) * 0.45) % 1;
        eBall.position.set(-0.85 + t * 1.8, 0.15 * Math.sin(t * Math.PI), 0);
      };
    } else if (kind === 'nuclei3d') {
      const gold = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 18), M.gold);
      const foil = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.8, 1.8), new THREE.MeshStandardMaterial({ color: 0xfacc15, transparent: true, opacity: 0.25, metalness: 0.9 }));
      const alpha = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), M.glowCyan);
      root.add(gold, foil, alpha);
      sliders.innerHTML = '<label>Impact Parameter b: <input data-b type="range" min="0.1" max="1.4" step="0.1" value="0.5"></label>';
      let t = 0;
      const update = () => {
        const b = parseFloat(sliders.querySelector('[data-b]').value);
        const ang = (2 * Math.atan(0.4 / b) * 180 / Math.PI).toFixed(1);
        readout.innerHTML = '<b>Impact b = ' + b + ' fm</b> &nbsp;|&nbsp; <b>Scattering θ = ' + ang + '°</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => {
        const b = parseFloat(sliders.querySelector('[data-b]').value);
        t = (t + dt * 0.7) % 1;
        const x = -2.2 + t * 4.4;
        const defl = x > 0 ? (0.45 / b) * x : 0;
        alpha.position.set(x, b + defl, 0);
      };
    } else if (kind === 'semi3d') {
      const pSide = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.2), M.red); pSide.position.x = -0.8;
      const dep = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.22, 1.22), M.glass);
      const nSide = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.2), M.blue); nSide.position.x = 0.8;
      root.add(pSide, dep, nSide);
      sliders.innerHTML = '<label>Bias V (+Fwd / -Rev): <input data-v type="range" min="-5" max="5" step="0.5" value="1.5"></label>';
      const update = () => {
        const v = parseFloat(sliders.querySelector('[data-v]').value);
        const w = Math.max(0.15, 1.0 - v * 0.14);
        dep.scale.x = w;
        readout.innerHTML = '<b>V_bias = ' + v + ' V (' + (v >= 0 ? 'Forward' : 'Reverse') + ')</b> &nbsp;|&nbsp; <b>Depletion Width ∝ ' + w.toFixed(2) + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'cft3d') {
      const metal = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 18), M.brass);
      root.add(metal);
      const pos = [[1.4,0,0],[-1.4,0,0],[0,1.4,0],[0,-1.4,0],[0,0,1.4],[0,0,-1.4]];
      pos.forEach(p => {
        const lig = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14), M.glowCyan);
        lig.position.set(p[0], p[1], p[2]);
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.4, 12), M.steel);
        bond.position.set(p[0]*0.5, p[1]*0.5, p[2]*0.5);
        if (p[0]) bond.rotation.z = Math.PI / 2;
        if (p[2]) bond.rotation.x = Math.PI / 2;
        root.add(lig, bond);
      });
      sliders.innerHTML = '<label>Field Δ₀ (kJ/mol): <input data-d type="range" min="80" max="320" step="20" value="180"></label>';
      const update = () => {
        const d = parseFloat(sliders.querySelector('[data-d]').value);
        readout.innerHTML = '<b>Octahedral [ML₆]</b> &nbsp;|&nbsp; <b>Δ₀ = ' + d + ' kJ/mol</b> &nbsp;|&nbsp; <b>e_g (+0.6Δ₀), t_2g (−0.4Δ₀)</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'mol3d') {
      const cAtom = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 18), M.darkMetal);
      root.add(cAtom);
      const dirs = [[0,1,0],[0.94,-0.33,0],[-0.47,-0.33,0.81],[-0.47,-0.33,-0.81]];
      const cols = [M.red, M.blue, M.green, M.brass];
      dirs.forEach((d, idx) => {
        const v = new THREE.Vector3(d[0], d[1], d[2]).normalize();
        const sph = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), cols[idx]);
        sph.position.copy(v).multiplyScalar(1.35);
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.35, 14), M.chrome);
        bond.position.copy(v).multiplyScalar(0.675);
        bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
        root.add(sph, bond);
      });
      readout.innerHTML = '<b>Tetrahedral sp³ Geometry</b> &nbsp;|&nbsp; <b>Bond Angle = 109.5°</b> &nbsp;|&nbsp; <b>Drag to inspect chirality</b>';
      stepFn = (dt) => { root.rotation.y += dt * 0.45; };
    } else if (kind === 'circuit3d' || kind === 'galvo3d') {
      const poleN = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.3, 0.9), M.red); poleN.position.x = -1.2;
      const poleS = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.3, 0.9), M.blue); poleS.position.x = 1.2;
      const coil = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.14), M.copper);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.95, 20), M.darkMetal);
      const ptr = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.95, 0.04), M.brass); ptr.position.y = 0.75;
      const coilGrp = new THREE.Group(); coilGrp.add(coil, ptr);
      root.add(poleN, poleS, core, coilGrp);
      sliders.innerHTML = '<label>Current I (mA): <input data-i type="range" min="0" max="10" step="0.5" value="4"></label>';
      const update = () => {
        const I = parseFloat(sliders.querySelector('[data-i]').value);
        coilGrp.rotation.y = I * 0.11;
        readout.innerHTML = '<b>Moving-Coil Galvanometer</b> &nbsp;|&nbsp; <b>I = ' + I + ' mA</b> &nbsp;|&nbsp; <b>τ = NIBA = kθ</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
    } else if (kind === 'vsepr3d') {
      const grp = new THREE.Group();
      root.add(grp);
      sliders.innerHTML = '<label>Steric Number (2–6): <input data-sn type="range" min="2" max="6" step="1" value="4"></label>';
      const shapes = {
        2: { name: 'Linear (sp, 180°)', dirs: [[1,0,0],[-1,0,0]] },
        3: { name: 'Trigonal Planar (sp², 120°)', dirs: [[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]] },
        4: { name: 'Tetrahedral (sp³, 109.5°)', dirs: [[0,1,0],[0.94,-0.33,0],[-0.47,-0.33,0.81],[-0.47,-0.33,-0.81]] },
        5: { name: 'Trigonal Bipyramidal (sp³d, 90°/120°)', dirs: [[0,1,0],[0,-1,0],[1,0,0],[-0.5,0,0.866],[-0.5,0,-0.866]] },
        6: { name: 'Octahedral (sp³d², 90°)', dirs: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]] }
      };
      const update = () => {
        while (grp.children.length) grp.remove(grp.children[0]);
        const sn = parseInt(sliders.querySelector('[data-sn]').value, 10);
        const cfg = shapes[sn] || shapes[4];
        grp.add(new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 18), M.brass));
        cfg.dirs.forEach(d => {
          const v = new THREE.Vector3(d[0], d[1], d[2]).normalize();
          const lig = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 16), M.glowCyan);
          lig.position.copy(v).multiplyScalar(1.4);
          const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 14), M.chrome);
          bond.position.copy(v).multiplyScalar(0.7);
          bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
          grp.add(lig, bond);
        });
        readout.innerHTML = '<b>VSEPR: ' + cfg.name + '</b> &nbsp;|&nbsp; <b>SN = ' + sn + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => { grp.rotation.y += dt * 0.45; };
    } else if (kind === 'orbital3d' || kind === 'mo3d') {
      const grp = new THREE.Group();
      root.add(grp);
      sliders.innerHTML = '<label>Orbital Mode (1=s, 2=p, 3=d, 4=σ/π MO): <input data-om type="range" min="1" max="4" step="1" value="2"></label>';
      const update = () => {
        while (grp.children.length) grp.remove(grp.children[0]);
        const om = parseInt(sliders.querySelector('[data-om]').value, 10);
        grp.add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), M.gold));
        if (om === 1) {
          grp.add(new THREE.Mesh(new THREE.SphereGeometry(1.15, 28, 22), M.glowCyan));
          readout.innerHTML = '<b>s-Orbital (l = 0)</b> &nbsp;|&nbsp; <b>Spherical Symmetry, 0 Nodal Planes</b>';
        } else if (om === 2) {
          const pos = new THREE.Mesh(new THREE.SphereGeometry(0.65, 24, 18), M.red); pos.scale.set(0.75, 1.4, 0.75); pos.position.y = 0.85;
          const neg = new THREE.Mesh(new THREE.SphereGeometry(0.65, 24, 18), M.blue); neg.scale.set(0.75, 1.4, 0.75); neg.position.y = -0.85;
          grp.add(pos, neg);
          readout.innerHTML = '<b>p-Orbital (l = 1)</b> &nbsp;|&nbsp; <b>Dumbbell Lobes (+ / −), 1 Nodal Plane</b>';
        } else if (om === 3) {
          [[0.85,0.85,M.red],[-0.85,-0.85,M.red],[0.85,-0.85,M.blue],[-0.85,0.85,M.blue]].forEach(p => {
            const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 16), p[2]);
            lobe.position.set(p[0], p[1], 0);
            grp.add(lobe);
          });
          readout.innerHTML = '<b>d-Orbital (l = 2)</b> &nbsp;|&nbsp; <b>Double Dumbbell, 2 Nodal Planes</b>';
        } else {
          const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 2.2, 24), M.glowCyan);
          b1.rotation.z = Math.PI / 2;
          const n1 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), M.brass); n1.position.x = -0.75;
          const n2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), M.brass); n2.position.x = 0.75;
          grp.add(b1, n1, n2);
          readout.innerHTML = '<b>σ Bonding Molecular Orbital</b> &nbsp;|&nbsp; <b>Constructive Overlap (BO = ½(Nb−Na))</b>';
        }
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => { grp.rotation.y += dt * 0.45; };
    } else if (kind === 'organic3d') {
      const grp = new THREE.Group();
      root.add(grp);
      sliders.innerHTML = '<label>Hybridisation (1=sp³, 2=sp², 3=sp, 4=Benzene): <input data-hy type="range" min="1" max="4" step="1" value="4"></label>';
      const update = () => {
        while (grp.children.length) grp.remove(grp.children[0]);
        const hy = parseInt(sliders.querySelector('[data-hy]').value, 10);
        if (hy === 1) {
          grp.add(new THREE.Mesh(new THREE.SphereGeometry(0.34, 22, 16), M.darkMetal));
          [[0,1,0],[0.94,-0.33,0],[-0.47,-0.33,0.81],[-0.47,-0.33,-0.81]].forEach(d => {
            const v = new THREE.Vector3(d[0], d[1], d[2]).normalize();
            const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), M.chrome); h.position.copy(v).multiplyScalar(1.25);
            const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.25, 12), M.steel); b.position.copy(v).multiplyScalar(0.625);
            b.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), v);
            grp.add(h, b);
          });
          readout.innerHTML = '<b>CH₄ (sp³ Tetrahedral)</b> &nbsp;|&nbsp; <b>109.5° | 4 σ-bonds</b>';
        } else if (hy === 2) {
          const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), M.darkMetal); c1.position.x = -0.6;
          const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), M.darkMetal); c2.position.x = 0.6;
          const db = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 14), M.glowCyan); db.rotation.z = Math.PI/2;
          grp.add(c1, c2, db);
          readout.innerHTML = '<b>C₂H₄ (sp² Trigonal Planar)</b> &nbsp;|&nbsp; <b>120° | 1 σ + 1 π bond</b>';
        } else if (hy === 3) {
          const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), M.darkMetal); c1.position.x = -0.55;
          const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), M.darkMetal); c2.position.x = 0.55;
          const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 14), M.gold); tb.rotation.z = Math.PI/2;
          grp.add(c1, c2, tb);
          readout.innerHTML = '<b>C₂H₂ (sp Linear)</b> &nbsp;|&nbsp; <b>180° | 1 σ + 2 π bonds</b>';
        } else {
          for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3;
            const c = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), M.darkMetal);
            c.position.set(1.1 * Math.cos(a), 0, 1.1 * Math.sin(a));
            grp.add(c);
          }
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 14, 40), M.glowCyan);
          ring.rotation.x = Math.PI / 2;
          grp.add(ring);
          readout.innerHTML = '<b>Benzene C₆H₆ (Aromatic 6π e⁻)</b> &nbsp;|&nbsp; <b>Planar sp², 120°</b>';
        }
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => { grp.rotation.y += dt * 0.45; };
    } else if (kind === 'crystal3d') {
      const grp = new THREE.Group();
      root.add(grp);
      sliders.innerHTML = '<label>Lattice (1=SC, 2=BCC, 3=FCC): <input data-lt type="range" min="1" max="3" step="1" value="3"></label>';
      const update = () => {
        while (grp.children.length) grp.remove(grp.children[0]);
        const lt = parseInt(sliders.querySelector('[data-lt]').value, 10);
        const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
        grp.add(box);
        for (let x of [-1, 1]) for (let y of [-1, 1]) for (let z of [-1, 1]) {
          const s = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), M.brass);
          s.position.set(x, y, z); grp.add(s);
        }
        if (lt === 2) {
          grp.add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 16), M.red));
          readout.innerHTML = '<b>BCC Unit Cell</b> &nbsp;|&nbsp; <b>Z = 2 | Packing Efficiency = 68%</b>';
        } else if (lt === 3) {
          [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(p => {
            const f = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), M.glowCyan);
            f.position.set(p[0], p[1], p[2]); grp.add(f);
          });
          readout.innerHTML = '<b>FCC / CCP Unit Cell</b> &nbsp;|&nbsp; <b>Z = 4 | Packing Efficiency = 74%</b>';
        } else {
          readout.innerHTML = '<b>Simple Cubic (SC)</b> &nbsp;|&nbsp; <b>Z = 1 | Packing Efficiency = 52.4%</b>';
        }
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => { grp.rotation.y += dt * 0.4; };
    } else if (kind === 'conic3d') {
      const coneTop = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.8, 36, 1, true), M.glass);
      coneTop.position.y = 0.9; coneTop.rotation.x = Math.PI;
      const coneBot = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.8, 36, 1, true), M.glass);
      coneBot.position.y = -0.9;
      const plane = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 2.6), M.glowCyan);
      plane.position.y = 0.75;
      root.add(coneTop, coneBot, plane);
      sliders.innerHTML = '<label>Plane Tilt β (°): <input data-ang type="range" min="0" max="88" step="2" value="25"></label>';
      const update = () => {
        const ang = parseFloat(sliders.querySelector('[data-ang]').value);
        plane.rotation.z = ang * Math.PI / 180;
        const type = ang === 0 ? 'Circle (e = 0)' : ang < 55 ? 'Ellipse (0 < e < 1)' : ang < 65 ? 'Parabola (e = 1)' : 'Hyperbola (e > 1)';
        readout.innerHTML = '<b>Plane Tilt = ' + ang + '°</b> &nbsp;|&nbsp; <b>Section: ' + type + '</b>';
      };
      sliders.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
      update();
      stepFn = (dt) => { root.rotation.y += dt * 0.35; };
    }

    return { step: stepFn };
  }

  const mounted = new WeakMap();
  const active = new Set();
  let raf = 0;

  function fallbackMount(container, kind) {
    if (window.VENU_P3D && typeof window.VENU_P3D.mount === 'function') {
      const host = container.parentNode || container;
      window.VENU_P3D.mount(container, kind);
      return true;
    }
    return false;
  }

  function mountPro(container, kind) {
    if (mounted.has(container)) return;
    const cv = container.querySelector('canvas');
    if (!cv || !cv.parentNode) return;
    const host = cv.parentNode;
    mounted.set(container, { loading: true });
    if (active.size >= 6) { fallbackMount(container, kind); return; }

    ensureThree().then(THREE => {
      if (!host.isConnected) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      } catch (err) {
        fallbackMount(container, kind);
        return;
      }

      const hi = !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
      cv.style.setProperty('display', 'none', 'important');
      container.querySelectorAll('.d3instrument,.d3b,.d3p,.d3time,.d3z,.d3object,.d3drive,.d3sound,.d3bar,.d3camera,.d3zoom,.d3pars').forEach(el => { el.style.setProperty('display', 'none', 'important'); });

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid #cbd5e1;background:#0f172a;margin-top:6px';
      const canvasHost = document.createElement('div');
      canvasHost.style.cssText = 'width:100%;height:320px;position:relative';
      const hud = document.createElement('div');
      hud.style.cssText = 'background:#f8fafc;padding:10px 14px;border-top:1px solid #cbd5e1;display:grid;gap:8px;font:600 12.5px system-ui;color:#0f172a';
      const sliders = document.createElement('div');
      sliders.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center';
      const readout = document.createElement('div');
      readout.style.cssText = 'font:700 12.5px system-ui;color:#1e3a8a';
      hud.append(sliders, readout);
      wrap.append(canvasHost, hud);
      host.insertBefore(wrap, cv);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x0b1220, 1);
      if (THREE.ACESFilmicToneMapping !== undefined) {
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;
      }
      if (THREE.SRGBColorSpace !== undefined) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
      }
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      canvasHost.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      // Procedural Studio Softbox Environment Map for realistic metallic/brass/copper/glass reflections
      try {
        if (THREE.PMREMGenerator) {
          const pmrem = new THREE.PMREMGenerator(renderer);
          const envScene = new THREE.Scene();
          envScene.background = new THREE.Color(0x0f172a);
          const topPanel = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
          topPanel.position.set(0, 6, 0); topPanel.rotation.x = Math.PI / 2;
          const warmPanel = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0xffe4c4, side: THREE.DoubleSide }));
          warmPanel.position.set(6, 2, 4); warmPanel.lookAt(0, 0, 0);
          const coolPanel = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0x93c5fd, side: THREE.DoubleSide }));
          coolPanel.position.set(-6, 2, -4); coolPanel.lookAt(0, 0, 0);
          envScene.add(topPanel, warmPanel, coolPanel);
          scene.environment = pmrem.fromScene(envScene, 0.04).texture;
          pmrem.dispose();
        }
      } catch (e) {}

      const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
      addSimpleOrbit(THREE, camera, renderer.domElement);

      // 3-Point Studio Lighting + Grounded Optical Bench
      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.65));
      const dir1 = new THREE.DirectionalLight(0xfff7ed, 2.0);
      dir1.position.set(4.5, 6.5, 5.0);
      dir1.castShadow = true;
      dir1.shadow.mapSize.set(1024, 1024);
      scene.add(dir1);
      const dir2 = new THREE.DirectionalLight(0x60a5fa, 1.05);
      dir2.position.set(-4.5, 3.0, -4.0);
      scene.add(dir2);
      const benchTex = makeProcTex(THREE, 'bench');
      benchTex.repeat.set(5, 5);
      const bench = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshStandardMaterial({ map: benchTex, roughness: 0.72, metalness: 0.18 }));
      bench.rotation.x = -Math.PI / 2;
      bench.position.y = -1.65;
      bench.receiveShadow = true;
      scene.add(bench);

      const built = buildScene(THREE, scene, kind, sliders, readout, hi);
      scene.traverse(obj => { if (obj.isMesh && obj !== bench) { obj.castShadow = true; obj.receiveShadow = true; } });

      const resize = () => {
        if (!wrap.isConnected) return;
        const w = Math.max(1, canvasHost.clientWidth);
        camera.aspect = w / 320;
        camera.updateProjectionMatrix();
        renderer.setSize(w, 320, false);
      };
      if (window.ResizeObserver) new ResizeObserver(resize).observe(canvasHost);
      resize();

      let lastT = performance.now();
      const state = { wrap, renderer, scene, camera, step(now) { const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now; built.step(dt); } };
      mounted.set(container, state);
      active.add(state);
      if (!raf) {
        const tick = (now) => {
          active.forEach(s => {
            if (!s.wrap.isConnected) { s.renderer.dispose(); active.delete(s); return; }
            s.step(now);
            s.renderer.render(s.scene, s.camera);
          });
          if (active.size) raf = requestAnimationFrame(tick); else raf = 0;
        };
        raf = requestAnimationFrame(tick);
      }
    }).catch(() => {
      fallbackMount(container, kind);
    });
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    const nodes = [];
    if (root.matches && root.matches('.d3[data-d3]')) nodes.push(root);
    root.querySelectorAll('.d3[data-d3]').forEach(n => nodes.push(n));
    nodes.forEach(c => { const k = detectProKind(c); if (k) mountPro(c, k); });
  }

  new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1) scan(n); }))).observe(document.documentElement, { childList: true, subtree: true });
  scan(document);

  const PRO_KEYS = [
    ['vector', '3D Vector Components', '3D सदिश घटक'],
    ['cross', '3D Cross Product (A × B)', '3D सदिश गुणनफल (A × B)'],
    ['projectile', '3D Projectile Trajectory', '3D प्रक्षेप्य पथ'],
    ['pulley', '3D Pulley & Atwood System', '3D चरखी व गुटका निकाय'],
    ['incline', '3D Rough Inclined Plane', '3D खुरदरा आनत तल'],
    ['banked', '3D Banked Circular Track', '3D बैंक की गई वृत्तीय सड़क'],
    ['loop', '3D Vertical Circular Loop', '3D ऊर्ध्वाधर वृत्तीय लूप'],
    ['pendulum', '3D Conical / Simple Pendulum', '3D शंक्वाकार / सरल लोलक'],
    ['spring', '3D Spring-Mass Oscillator', '3D स्प्रिंग-द्रव्यमान दोलक'],
    ['collision2d', '3D Oblique 2D Collision', '3D तिर्यक 2D टक्कर'],
    ['torque3d', '3D Torque & Angular Momentum', '3D बलाघूर्ण व कोणीय संवेग'],
    ['moi3d', '3D Moment of Inertia Axes', '3D जड़त्व आघूर्ण अक्ष'],
    ['rolling3d', '3D Rolling Motion on Incline', '3D आनत तल पर लुढ़कन गति'],
    ['gyro3d', '3D Gyroscope Precession', '3D जाइरोस्कोप अग्रगमन'],
    ['orbit3d', '3D Satellite Orbit', '3D उपग्रह कक्षा'],
    ['kepler3d', '3D Kepler Elliptical Orbit', '3D केप्लर दीर्घवृत्त कक्षा'],
    ['bernoulli3d', '3D Bernoulli Venturi Flow', '3D बरनौली वेंचुरी प्रवाह'],
    ['capillary3d', '3D Capillary Rise', '3D केशिका उन्नयन'],
    ['wave3d', '3D Standing Wave Harmonics', '3D अप्रगामी तरंग संनादी'],
    ['dipole3d', '3D Electric Dipole & Field', '3D वैद्युत द्विध्रुव व क्षेत्र'],
    ['field3d', '3D Electric Field & Dipole', '3D वैद्युत क्षेत्र व द्विध्रुव'],
    ['gauss3d', '3D Gaussian Surface & Flux', '3D गॉसियन पृष्ठ व फ्लक्स'],
    ['shielding3d', '3D Capacitor & Dielectric Slab', '3D संधारित्र व परावैद्युत'],
    ['cap3d', '3D Parallel Plate Capacitor', '3D समांतर पट्ट संधारित्र'],
    ['helix3d', '3D Helical Motion & Cyclotron', '3D कुंडलित पथ व साइक्लोट्रॉन'],
    ['cyclotron3d', '3D Cyclotron Dees', '3D साइक्लोट्रॉन'],
    ['solenoid3d', '3D Copper Solenoid & Field', '3D परिनालिका व चुंबकीय क्षेत्र'],
    ['magnet3d', '3D Magnetic Dipole & Solenoid', '3D चुंबकीय क्षेत्र व परिनालिका'],
    ['emi3d', '3D Faraday EMI & Galvanometer', '3D फैराडे विद्युत चुंबकीय प्रेरण'],
    ['transformer3d', '3D Laminated Core Transformer', '3D ट्रांसफार्मर क्रोड व कुंडली'],
    ['ac3d', '3D AC Transformer & Phasor', '3D प्रत्यावर्ती धारा ट्रांसफार्मर'],
    ['emwave3d', '3D Electromagnetic Wave (E ⊥ B)', '3D विद्युत चुंबकीय तरंग'],
    ['optics3d', '3D Optical Bench & Convex Lens', '3D प्रकाशिक बेंच व उत्तल लेंस'],
    ['ydse3d', '3D Young Double Slit Experiment', '3D यंग द्वि-स्लिट प्रयोग'],
    ['bohr3d', '3D Bohr Atom & Quantum Orbits', '3D बोर परमाणु मॉडल'],
    ['atom3d', '3D Atomic Structure & Orbits', '3D परमाणु कक्षाएँ'],
    ['photo3d', '3D Photoelectric Vacuum Tube', '3D प्रकाश विद्युत सेल'],
    ['nuclei3d', '3D Rutherford Alpha Scattering', '3D रदरफोर्ड स्वर्ण-पत्र प्रयोग'],
    ['semi3d', '3D P-N Junction Depletion Layer', '3D P-N संधि अवक्षय परत'],
    ['cft3d', '3D Crystal Field Octahedral Complex', '3D क्रिस्टल क्षेत्र अष्टफलकीय'],
    ['mol3d', '3D Tetrahedral Molecular Geometry', '3D चतुष्फलकीय अणु ज्यामिति'],
    ['circuit3d', '3D Moving-Coil Galvanometer', '3D चल कुंडली धारामापी'],
    ['galvo3d', '3D Moving-Coil Galvanometer', '3D चल कुंडली धारामापी'],
    ['vsepr3d', '3D VSEPR Molecular Geometry', '3D VSEPR आणविक ज्यामिति'],
    ['orbital3d', '3D Atomic Orbitals (s, p, d)', '3D परमाणु कक्षक (s, p, d)'],
    ['mo3d', '3D Molecular Orbitals (σ / π)', '3D आणविक कक्षक (σ / π)'],
    ['organic3d', '3D Organic Hybridisation & Benzene', '3D कार्बनिक संकरण व बेंजीन'],
    ['crystal3d', '3D Crystal Lattice (SC/BCC/FCC)', '3D क्रिस्टल जालक (SC/BCC/FCC)'],
    ['conic3d', '3D Double Cone & Conic Sections', '3D शंकु परिच्छेद मॉडल']
  ];
  window.VENU_D3 = window.VENU_D3 || {};
  PRO_KEYS.forEach(([k, en, hi]) => {
    if (!window.VENU_D3[k]) {
      window.VENU_D3[k] = { en, hi, h: 1.35, timeline: false, params: [], frame: () => {} };
    }
  });

  window.VENU_PRO_3D = { rescan: () => scan(document) };
})();
