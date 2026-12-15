// Realistic Metallic PBR CAD Machines (Option 4) & 3D Vector/Wave/Field Models (Option 3)
// for Class 11 & Class 12 Physics (keeps Class 11 Ch 2 motiontrack game-3D and Vernier/Screw CAD untouched).
(function () {
  'use strict';
  let THREE = null, OrbitControls = null, imports = null;
  const mounted = new WeakMap();
  const active = new Set();
  let raf = 0;

  const MACHINE_KEYS = /^(pulley|incline|banked|loop|pendulum|spring|gyro3d|bernoulli3d|capillary3d|galvo3d|cyclotron3d|emi3d|ac3d|optics3d|cap3d|circuit3d)$/i;
  const VECTOR_KEYS = /^(vector|cross|projectile|collision2d|torque3d|moi3d|rolling3d|orbit3d|kepler3d|wave3d|field3d|gauss3d|emwave3d|ydse3d|atom3d|nuclei3d|semi3d|magnet3d|photo3d)$/i;

  function ensureThree() {
    if (THREE) return Promise.resolve();
    if (!imports) {
      imports = Promise.all([
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js')
      ]).then(([t, c]) => { THREE = t; OrbitControls = c.OrbitControls; });
    }
    return imports;
  }

  function detectKind(el) {
    if (!el) return null;
    const raw = (el.getAttribute('data-d3') || '').trim();
    if (!raw || /motiontrack|vernier|screw|grad3d/i.test(raw)) return null;
    if (MACHINE_KEYS.test(raw)) return { mode: 'machine', key: raw.toLowerCase() };
    if (VECTOR_KEYS.test(raw)) return { mode: 'vector', key: raw.toLowerCase() };
    return null;
  }

  function makeEnv(renderer) {
    const pm = new THREE.PMREMGenerator(renderer);
    const sc = new THREE.Scene();
    sc.background = new THREE.Color(0xcbd5e1);
    [[0, 8, 6, 0xffffff], [-8, 3, -5, 0xe2e8f0], [8, 2, -4, 0x94a3b8]].forEach(p => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), new THREE.MeshBasicMaterial({ color: p[3] }));
      m.position.set(p[0], p[1], p[2]); m.lookAt(0, 0, 0); sc.add(m);
    });
    const tex = pm.fromScene(sc, 0.04).texture;
    pm.dispose();
    return tex;
  }

  function addArrow3D(parent, from, to, color, rShaft) {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    if (len < 0.01) return;
    const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.3, emissive: color, emissiveIntensity: 0.18 });
    const g = new THREE.Group();
    const headL = Math.min(0.32, len * 0.28), shaftL = Math.max(0.05, len - headL);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(rShaft || 0.045, rShaft || 0.045, shaftL, 16), mat);
    shaft.position.y = shaftL / 2;
    const head = new THREE.Mesh(new THREE.ConeGeometry((rShaft || 0.045) * 2.4, headL, 16), mat);
    head.position.y = shaftL + headL / 2;
    g.add(shaft, head);
    g.position.copy(from);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    parent.add(g);
    return g;
  }

  function sliderConfig(key) {
    if (/pulley/.test(key)) return [['m₁ (kg)', 1, 15, 1, 8], ['m₂ (kg)', 1, 15, 1, 4]];
    if (/spring/.test(key)) return [['k (N/m)', 100, 800, 50, 300], ['Amp (m)', 0.2, 1.2, 0.1, 0.7]];
    if (/pendulum|gyro3d/.test(key)) return [['Angle / Spin', 10, 60, 5, 30], ['Speed ω', 1, 10, 1, 5]];
    if (/incline|banked|rolling3d/.test(key)) return [['Angle θ (°)', 10, 50, 5, 30], ['Speed', 1, 5, 0.5, 2]];
    if (/cyclotron3d|lorentz/.test(key)) return [['B (Tesla)', 0.5, 3, 0.25, 1.5], ['Dee Voltage', 1, 5, 0.5, 2.5]];
    if (/emi3d|ac3d|galvo3d/.test(key)) return [['Freq / B', 1, 8, 0.5, 3], ['Current / Turns', 1, 10, 1, 5]];
    if (/optics3d|ydse3d/.test(key)) return [['Focal / Slit d', 0.5, 3, 0.25, 1.5], ['Wavelength λ', 400, 700, 20, 550]];
    if (/wave3d|emwave3d/.test(key)) return [['Amplitude', 0.3, 1.4, 0.1, 0.9], ['Frequency f', 1, 5, 0.5, 2]];
    if (/atom3d|nuclei3d/.test(key)) return [['Orbit n', 1, 4, 1, 2], ['Speed', 0.5, 3, 0.25, 1.5]];
    return [['Param A', 0.5, 3, 0.25, 1.5], ['Angle / Scale', 15, 165, 15, 60]];
  }

  function mountModel(container, info) {
    if (mounted.has(container)) return;
    mounted.set(container, true);
    const hi = (window.VENU_LANG || document.documentElement.lang || '').toLowerCase().startsWith('hi');
    const cfgs = sliderConfig(info.key);
    container.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#0f172a;color:#f8fafc">' +
        '<div data-cv style="width:100%;height:300px;position:relative">' +
          '<div style="position:absolute;top:8px;left:10px;z-index:2;background:rgba(15,23,42,0.75);padding:4px 10px;border-radius:999px;font:700 11px system-ui;color:#38bdf8">' +
            (info.mode === 'machine' ? (hi ? '3D मैटेलिक CAD मशीन' : '3D Metallic PBR CAD') : (hi ? '3D वेक्टर / तरंग / क्षेत्र मॉडल' : '3D Vector / Wave / Field')) +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;padding:10px 14px;background:#1e293b;font:600 12px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>' + cfgs[0][0] + ':</span><input data-p1 type="range" min="' + cfgs[0][1] + '" max="' + cfgs[0][2] + '" step="' + cfgs[0][3] + '" value="' + cfgs[0][4] + '" style="flex:1;accent-color:#38bdf8"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>' + cfgs[1][0] + ':</span><input data-p2 type="range" min="' + cfgs[1][1] + '" max="' + cfgs[1][2] + '" step="' + cfgs[1][3] + '" value="' + cfgs[1][4] + '" style="flex:1;accent-color:#f59e0b"></label>' +
        '</div>' +
      '</div>';

    const host = container.querySelector('[data-cv]');
    const p1El = container.querySelector('[data-p1]'), p2El = container.querySelector('[data-p2]');

    ensureThree().then(() => {
      if (!host.isConnected) return;
      const w = host.clientWidth || 560, h = 300;
      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(info.mode === 'machine' ? 0x1e293b : 0x0b1120);
      scene.environment = makeEnv(renderer);

      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
      camera.position.set(3.8, 2.5, 4.4);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;

      scene.add(new THREE.AmbientLight(0xffffff, 0.65));
      const dl = new THREE.DirectionalLight(0xffffff, 1.5);
      dl.position.set(5, 8, 6);
      scene.add(dl);
      scene.add(new THREE.GridHelper(6, 12, 0x334155, 0x1e293b)).position.y = -1.35;

      const steel = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.9, roughness: 0.22 });
      const darkMetal = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.32 });
      const brass = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.88, roughness: 0.24 });
      const copper = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.25 });
      const glass = new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, metalness: 0.05, roughness: 0.06, transmission: 0.72, transparent: true, opacity: 0.85 });

      const rootGrp = new THREE.Group();
      scene.add(rootGrp);

      let stepFn = null;
      const k = info.key;

      if (info.mode === 'machine') {
        if (/pulley/.test(k)) {
          const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 16), darkMetal);
          frame.position.y = 1.1;
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 32), steel);
          wheel.rotation.x = Math.PI / 2; wheel.position.y = 0.85;
          const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), brass);
          const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), copper);
          const s1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), steel);
          const s2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), steel);
          rootGrp.add(frame, wheel, b1, b2, s1, s2);
          stepFn = (t) => {
            const m1 = parseFloat(p1El.value), m2 = parseFloat(p2El.value);
            const osc = Math.sin(t * 1.4) * 0.22 * ((m1 - m2) / 14);
            b1.position.set(-0.55, -0.25 - osc, 0); b2.position.set(0.55, -0.25 + osc, 0);
            s1.position.set(-0.55, (0.85 + b1.position.y) / 2, 0); s1.scale.y = (0.85 - b1.position.y) / 1.5;
            s2.position.set(0.55, (0.85 + b2.position.y) / 2, 0); s2.scale.y = (0.85 - b2.position.y) / 1.5;
            wheel.rotation.y = osc * 2.2;
          };
        } else if (/cyclotron3d|galvo3d|emi3d|ac3d/.test(k)) {
          // Metallic Dees / Copper Coils + Rotor
          const dee1 = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.28, 32, 1, false, 0, Math.PI - 0.14), steel);
          const dee2 = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.28, 32, 1, false, Math.PI, Math.PI - 0.14), darkMetal);
          const coil = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.08, 16, 40), copper);
          const particle = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7 }));
          rootGrp.add(dee1, dee2, coil, particle);
          stepFn = (t) => {
            const B = parseFloat(p1El.value), w = B * 2.2;
            const r = 0.25 + 0.75 * ((t * 0.25) % 1);
            particle.position.set(r * Math.cos(t * w), 0.22, r * Math.sin(t * w));
            coil.rotation.y = t * B * 0.6;
          };
        } else if (/optics3d|cap3d|circuit3d/.test(k)) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 0.35), darkMetal);
          rail.position.y = -0.8;
          const lens = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 24), glass);
          lens.scale.set(0.22, 1, 1);
          const holder = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.05, 12, 32), brass);
          holder.rotation.y = Math.PI / 2;
          const obj = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 16), copper);
          const img = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 16), steel);
          img.rotation.z = Math.PI;
          rootGrp.add(rail, lens, holder, obj, img);
          stepFn = () => {
            const f = parseFloat(p1El.value);
            obj.position.set(-1.3 - f * 0.25, -0.3, 0);
            img.position.set(1.2 + f * 0.2, -0.3, 0);
          };
        } else {
          // Spring / Pendulum / Gyro / Incline / Capillary CAD
          const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.18, 32), darkMetal);
          base.position.y = -1.1;
          const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 16), steel);
          stand.position.set(-0.9, 0, 0);
          const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.12), steel);
          arm.position.set(-0.2, 1.05, 0);
          const bob = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 24), brass);
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.3, 12), steel);
          const piv = new THREE.Group(); piv.position.set(0.4, 1.05, 0);
          rod.position.y = -0.65; bob.position.y = -1.3;
          piv.add(rod, bob);
          rootGrp.add(base, stand, arm, piv);
          stepFn = (t) => {
            const a = parseFloat(p1El.value) * Math.PI / 180, w = parseFloat(p2El.value);
            piv.rotation.z = Math.sin(t * w * 0.6) * a * 0.7;
            bob.rotation.y = t * 2;
          };
        }
      } else {
        // OPTION 3: Crisp 3D Vector / Wave / Field / Orbital Models
        if (/wave3d|emwave3d|ydse3d/.test(k)) {
          const ballsE = [], ballsB = [];
          const matE = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 });
          const matB = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.5 });
          addArrow3D(rootGrp, new THREE.Vector3(-2.1, 0, 0), new THREE.Vector3(2.2, 0, 0), 0x94a3b8, 0.025);
          for (let i = 0; i < 28; i++) {
            const x = -1.9 + (i / 27) * 3.8;
            const e = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), matE); e.position.x = x;
            const b = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), matB); b.position.x = x;
            rootGrp.add(e, b); ballsE.push(e); ballsB.push(b);
          }
          stepFn = (t) => {
            const amp = parseFloat(p1El.value), f = parseFloat(p2El.value);
            ballsE.forEach((e, i) => { e.position.y = amp * Math.sin(i * 0.45 - t * f * 2.2); });
            ballsB.forEach((b, i) => { b.position.z = amp * 0.85 * Math.sin(i * 0.45 - t * f * 2.2); });
          };
        } else if (/orbit3d|kepler3d|atom3d|nuclei3d/.test(k)) {
          const core = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 24), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.6 }));
          const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.025, 12, 64), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
          ring.rotation.x = Math.PI / 2;
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x16a34a, emissiveIntensity: 0.5 }));
          rootGrp.add(core, ring, orb);
          stepFn = (t) => {
            const n = parseFloat(p1El.value), sp = parseFloat(p2El.value);
            const r = 0.7 + n * 0.35; ring.scale.set(r / 1.4, r / 1.4, 1);
            orb.position.set(r * Math.cos(t * sp), 0, r * Math.sin(t * sp));
          };
        } else {
          // 3D Vectors (A, B, A x B) / Torque / Field Lines
          const orig = new THREE.Vector3(0, -0.4, 0);
          addArrow3D(rootGrp, orig, new THREE.Vector3(1.6, -0.4, 0), 0x38bdf8, 0.05);
          const vecB = new THREE.Group(); rootGrp.add(vecB);
          const bArrow = addArrow3D(vecB, new THREE.Vector3(0, 0, 0), new THREE.Vector3(1.2, 0, 0), 0x4ade80, 0.05);
          vecB.position.copy(orig);
          const vecC = addArrow3D(rootGrp, orig, new THREE.Vector3(0, 1.3, 0), 0xf43f5e, 0.055);
          stepFn = (t) => {
            const sc = parseFloat(p1El.value), th = parseFloat(p2El.value) * Math.PI / 180;
            vecB.rotation.y = -th;
            vecB.scale.setScalar(0.6 + sc * 0.35);
            vecC.scale.y = Math.max(0.15, Math.abs(Math.sin(th)) * (0.6 + sc * 0.35));
            rootGrp.rotation.y = Math.sin(t * 0.4) * 0.25;
          };
        }
      }

      const st = { wrap: host, renderer, scene, camera, controls, step: stepFn, t0: performance.now() };
      active.add(st);
      if (!raf) {
        const tick = (now) => {
          active.forEach(s => {
            if (!s.wrap.isConnected) { s.renderer.dispose(); active.delete(s); return; }
            if (s.step) s.step((now - s.t0) / 1000);
            s.controls.update();
            s.renderer.render(s.scene, s.camera);
          });
          raf = active.size ? requestAnimationFrame(tick) : 0;
        };
        raf = requestAnimationFrame(tick);
      }
    }).catch(() => {});
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.matches && root.matches('.d3[data-d3]')) { const i = detectKind(root); if (i) mountModel(root, i); }
    root.querySelectorAll('.d3[data-d3]').forEach(n => { const i = detectKind(n); if (i) mountModel(n, i); });
  }

  const obs = new MutationObserver(rs => rs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1) scan(n); })));
  obs.observe(document.documentElement, { childList: true, subtree: true });
  scan(document);
  window.VENU_PHYSICS_3D = { rescan: () => scan(document) };
})();
