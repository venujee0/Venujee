// Ultra-Detailed Realistic 3D Metallic CAD models (Three.js r170) for Vernier Calipers & Screw Gauge (Micrometer).
(function () {
  'use strict';

  let THREE = null, OrbitControls = null, imports = null;
  const mounted = new WeakMap();
  const active = new Set();
  let raf = 0;

  function ensureThree() {
    if (THREE) return Promise.resolve();
    if (!imports) {
      imports = Promise.all([
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js')
      ]).then(([three, controls]) => {
        THREE = three;
        OrbitControls = controls.OrbitControls;
      }).catch(err => {
        imports = null;
        throw err;
      });
    }
    return imports;
  }

  function makeStudioEnv(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xcbd5e1);
    const panels = [
      { pos: [0, 9, 6], size: [22, 10], col: 0xffffff },
      { pos: [-9, 4, -5], size: [18, 9], col: 0xe2e8f0 },
      { pos: [9, 3, -4], size: [16, 8], col: 0x94a3b8 },
      { pos: [0, -7, 2], size: [24, 14], col: 0x475569 }
    ];
    panels.forEach(p => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(p.size[0], p.size[1]), new THREE.MeshBasicMaterial({ color: p.col }));
      m.position.set(p.pos[0], p.pos[1], p.pos[2]);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    });
    const rt = pmrem.fromScene(envScene, 0.035);
    pmrem.dispose();
    return rt.texture;
  }

  function makeBrushedMetalBump() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, c.width, c.height);
    for (let y = 0; y < c.height; y++) {
      const v = 110 + Math.floor(Math.random() * 36);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(0, y, c.width, 1);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function makeKnurlBump() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#606060';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3;
    for (let i = -256; i < 512; i += 12) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke();
      g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 4);
    return tex;
  }

  function makeMainScaleTexture() {
    const c = document.createElement('canvas');
    c.width = 2048; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#cbd5e1');
    grad.addColorStop(0.25, '#f8fafc');
    grad.addColorStop(0.75, '#e2e8f0');
    grad.addColorStop(1, '#94a3b8');
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);

    g.fillStyle = 'rgba(15,23,42,0.03)';
    for (let y = 0; y < c.height; y += 3) g.fillRect(0, y, c.width, 1);

    g.strokeStyle = '#0f172a';
    g.fillStyle = '#0f172a';
    const startX = 96, pxPerMm = 17.6;

    g.font = 'bold 34px system-ui, sans-serif';
    g.textAlign = 'center';
    for (let mm = 0; mm <= 105; mm++) {
      const x = startX + mm * pxPerMm;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0;
      const h = isCm ? 72 : (isHalf ? 50 : 32);
      g.lineWidth = isCm ? 3.5 : (isHalf ? 2.4 : 1.6);
      g.beginPath();
      g.moveTo(x, c.height - 6);
      g.lineTo(x, c.height - 6 - h);
      g.stroke();
      if (isCm && mm <= 100) g.fillText(String(mm / 10), x, c.height - 86);
    }

    g.font = '600 22px system-ui, sans-serif';
    g.fillStyle = '#334155';
    const pxPerSixteenth = (25.4 * pxPerMm) / 16;
    for (let s = 0; s <= 64; s++) {
      const x = startX + s * pxPerSixteenth;
      const isInch = s % 16 === 0;
      const isHalf = s % 8 === 0;
      const isQtr = s % 4 === 0;
      const h = isInch ? 42 : (isHalf ? 32 : (isQtr ? 24 : 16));
      g.lineWidth = isInch ? 3 : 1.5;
      g.beginPath(); g.moveTo(x, 6); g.lineTo(x, 6 + h); g.stroke();
      if (isInch) g.fillText(String(s / 16) + '"', x, 68);
    }

    g.font = '700 22px system-ui, sans-serif';
    g.textAlign = 'left';
    g.fillStyle = '#1e293b';
    g.fillText('VENU-PRO · HARDENED INOX · 4-WAY PRECISION', 1120, 44);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  function makeVernierScaleTexture(mode50) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 192;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.45, '#f8fafc');
    grad.addColorStop(1, '#cbd5e1');
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);

    const divs = mode50 ? 50 : 10;
    const span = 840;
    const step = span / divs;
    g.textAlign = 'center';

    for (let i = 0; i <= divs; i++) {
      const x = 90 + i * step;
      const major = mode50 ? (i % 5 === 0) : (i % 5 === 0);
      g.lineWidth = i === 0 ? 4.5 : (major ? 3.2 : 1.8);
      g.strokeStyle = i === 0 ? '#dc2626' : '#0f172a';
      g.beginPath();
      g.moveTo(x, 4);
      g.lineTo(x, major ? 68 : 42);
      g.stroke();
      if (!mode50 || i % 5 === 0) {
        g.font = mode50 ? 'bold 24px system-ui, sans-serif' : 'bold 30px system-ui, sans-serif';
        g.fillStyle = i === 0 ? '#dc2626' : '#0f172a';
        g.fillText(String(mode50 ? i / 5 : i), x, 108);
      }
    }
    g.font = '700 21px system-ui, sans-serif';
    g.fillStyle = '#1e293b';
    g.fillText(mode50 ? 'VERNIER 50 DIV · LC = 0.02 mm' : 'VERNIER 10 DIV · LC = 0.01 cm', 512, 162);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  function makeSleeveTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 384;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.5, '#f8fafc');
    grad.addColorStop(1, '#94a3b8');
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);

    const midY = 192;
    g.strokeStyle = '#0f172a';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(30, midY); g.lineTo(990, midY); g.stroke();

    g.fillStyle = '#0f172a';
    g.font = 'bold 30px system-ui, sans-serif';
    g.textAlign = 'center';
    for (let i = 0; i <= 40; i++) {
      const x = 64 + i * 22;
      const isMm = i % 2 === 0;
      const isFive = i % 10 === 0;
      g.lineWidth = isFive ? 3.5 : 2.2;
      g.beginPath();
      if (isMm) {
        g.moveTo(x, midY);
        g.lineTo(x, midY - (isFive ? 64 : 40));
      } else {
        g.moveTo(x, midY);
        g.lineTo(x, midY + 40);
      }
      g.stroke();
      if (isFive) g.fillText(String(i / 2), x, midY - 78);
    }
    g.font = '600 22px system-ui, sans-serif';
    g.fillStyle = '#334155';
    g.fillText('0.5 mm Pitch', 200, midY + 86);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  function makeThimbleTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#e2e8f0';
    g.fillRect(0, 0, c.width, c.height);

    g.strokeStyle = '#0f172a';
    g.fillStyle = '#0f172a';
    g.font = 'bold 28px system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';

    for (let i = 0; i < 50; i++) {
      const y = (i / 50) * c.height;
      const isFive = i % 5 === 0;
      g.lineWidth = isFive ? 3.5 : 2;
      g.strokeStyle = i === 0 ? '#dc2626' : '#0f172a';
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(isFive ? 118 : 74, y);
      g.stroke();
      if (isFive) {
        g.fillStyle = i === 0 ? '#dc2626' : '#0f172a';
        g.fillText(String(i), 134, y);
      }
    }

    g.fillStyle = '#94a3b8';
    g.fillRect(240, 0, 272, c.height);
    g.strokeStyle = '#334155';
    g.lineWidth = 2;
    for (let x = 240; x < 512; x += 14) {
      for (let y = 0; y < c.height; y += 14) {
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + 10, y + 10); g.stroke();
        g.beginPath(); g.moveTo(x + 10, y); g.lineTo(x, y + 10); g.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  }

  function buildVernierModel(bumpTex, knurlTex) {
    const root = new THREE.Group();
    const steel = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, metalness: 0.9, roughness: 0.24, bumpMap: bumpTex, bumpScale: 0.004
    });
    const satinSteel = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1, metalness: 0.86, roughness: 0.32, bumpMap: bumpTex, bumpScale: 0.006
    });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.12 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.82, roughness: 0.22 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc, metalness: 0.1, roughness: 0.08, transparent: true, opacity: 0.45
    });
    const knurlMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, metalness: 0.88, roughness: 0.36, bumpMap: knurlTex, bumpScale: 0.018
    });

    // Main Beam + Rear Depth Channel
    const beam = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.56, 0.15), steel);
    beam.position.set(1.25, 0.2, 0);
    beam.castShadow = true;
    root.add(beam);

    // End stop pin at right tail
    const endStop = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.24, 16), chrome);
    endStop.rotation.x = Math.PI / 2;
    endStop.position.set(4.95, 0.2, 0);
    root.add(endStop);

    const mainFace = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 0.50),
      new THREE.MeshStandardMaterial({ map: makeMainScaleTexture(), metalness: 0.45, roughness: 0.28 })
    );
    mainFace.position.set(1.25, 0.2, 0.077);
    root.add(mainFace);

    // Fixed External Jaw (with inner relief pocket)
    const extShape = new THREE.Shape();
    extShape.moveTo(0, 0.48); extShape.lineTo(0.46, 0.48); extShape.lineTo(0.46, -0.78);
    extShape.lineTo(0.36, -1.38); extShape.lineTo(0.20, -1.68); extShape.lineTo(0, -1.68); extShape.closePath();
    const fixedExt = new THREE.Mesh(
      new THREE.ExtrudeGeometry(extShape, { depth: 0.15, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 3 }),
      steel
    );
    fixedExt.position.set(-2.55, 0, -0.075);
    fixedExt.castShadow = true;
    root.add(fixedExt);

    // Fixed Internal Jaw
    const intShape = new THREE.Shape();
    intShape.moveTo(0.12, 0.46); intShape.lineTo(0.46, 0.46); intShape.lineTo(0.46, 1.15);
    intShape.lineTo(0.30, 1.42); intShape.lineTo(0.18, 1.42); intShape.closePath();
    const fixedInt = new THREE.Mesh(
      new THREE.ExtrudeGeometry(intShape, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 2 }),
      steel
    );
    fixedInt.position.set(-2.55, 0, -0.065);
    root.add(fixedInt);

    // Sliding Vernier Carriage Group
    const slider = new THREE.Group();
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.74, 0.24), satinSteel);
    carriage.position.set(1.07, 0.18, 0);
    carriage.castShadow = true;
    slider.add(carriage);

    // Fine-Adjustment Secondary Clamp Carriage + Micrometer Screw (Pro Detail!)
    const fineClamp = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.72, 0.22), steel);
    fineClamp.position.set(2.58, 0.18, 0);
    slider.add(fineClamp);
    const fineScrewShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.72, 16), chrome);
    fineScrewShaft.rotation.z = Math.PI / 2;
    fineScrewShaft.position.set(2.38, -0.04, 0);
    slider.add(fineScrewShaft);
    const fineNut = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.14, 24), knurlMat);
    fineNut.rotation.z = Math.PI / 2;
    fineNut.position.set(2.26, -0.04, 0);
    slider.add(fineNut);
    const fineLock = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 20), knurlMat);
    fineLock.position.set(2.58, 0.63, 0);
    slider.add(fineLock);

    // Angled Bevel Reading Face + 2 Countersunk Micro-Screws
    const vFaceMat = new THREE.MeshStandardMaterial({ map: makeVernierScaleTexture(false), metalness: 0.4, roughness: 0.3 });
    const vFace = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 0.30), vFaceMat);
    vFace.position.set(0.98, 0.03, 0.123);
    slider.add(vFace);

    [-0.78, 0.78].forEach(sx => {
      const microScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14), brass);
      microScrew.rotation.x = Math.PI / 2;
      microScrew.position.set(0.98 + sx, 0.42, 0.122);
      slider.add(microScrew);
    });

    // Sliding External Jaw
    const slExtShape = new THREE.Shape();
    slExtShape.moveTo(0, 0.48); slExtShape.lineTo(0.46, 0.48); slExtShape.lineTo(0.46, -1.68);
    slExtShape.lineTo(0.26, -1.68); slExtShape.lineTo(0.10, -1.38); slExtShape.lineTo(0, -0.78); slExtShape.closePath();
    const slExt = new THREE.Mesh(
      new THREE.ExtrudeGeometry(slExtShape, { depth: 0.15, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 3 }),
      steel
    );
    slExt.position.set(0, 0, -0.075);
    slExt.castShadow = true;
    slider.add(slExt);

    // Sliding Internal Jaw
    const slIntShape = new THREE.Shape();
    slIntShape.moveTo(0, 0.46); slIntShape.lineTo(0.34, 0.46); slIntShape.lineTo(0.28, 1.42);
    slIntShape.lineTo(0.16, 1.42); slIntShape.lineTo(0, 1.15); slIntShape.closePath();
    const slInt = new THREE.Mesh(
      new THREE.ExtrudeGeometry(slIntShape, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 2 }),
      steel
    );
    slInt.position.set(0, 0, -0.065);
    slider.add(slInt);

    // Main Locking Thumbscrew Group (rotates when locked)
    const lockGroup = new THREE.Group();
    lockGroup.position.set(0.95, 0.58, 0);
    const lockCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.12, 20), chrome);
    lockCollar.position.y = 0.04;
    lockGroup.add(lockCollar);
    const lockHead = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 24), knurlMat);
    lockHead.position.y = 0.15;
    lockGroup.add(lockHead);
    slider.add(lockGroup);

    // Knurled Thumb Roller Wheel
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.11, 28), knurlMat);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(1.78, -0.22, 0);
    slider.add(roller);

    // Depth Blade on rear
    const depthRod = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.075, 0.045), chrome);
    depthRod.position.set(4.65, 0.2, -0.09);
    slider.add(depthRod);

    root.add(slider);

    // 4-Way Measurable Lab Objects: Sphere (Ext), Cylinder (Ext), Hollow Ring (Int), Depth Beaker (Depth), Step Block (Step)
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.6, 36, 28), brass);
    sphere.position.set(-1.5, -1.12, 0);
    root.add(sphere);

    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.72, 32), chrome);
    cyl.rotation.x = Math.PI / 2;
    cyl.position.set(-1.5, -1.12, 0);
    cyl.visible = false;
    root.add(cyl);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.10, 20, 48), brass);
    ring.position.set(-1.5, 1.05, 0);
    ring.visible = false;
    root.add(ring);

    const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.6, 28, 1, true), glassMat);
    beaker.rotation.z = Math.PI / 2;
    beaker.position.set(5.85, 0.2, -0.09);
    beaker.visible = false;
    root.add(beaker);

    const stepBlock = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 0.35), brass);
    stepBlock.position.set(-2.55, 0.72, 0);
    stepBlock.visible = false;
    root.add(stepBlock);

    root.position.y = 0.15;

    let objType = 'sphere';
    return {
      root,
      setMode50(m50) {
        const old = vFaceMat.map;
        vFaceMat.map = makeVernierScaleTexture(m50);
        vFaceMat.needsUpdate = true;
        if (old) old.dispose();
      },
      setLocked(locked) {
        lockGroup.position.y = locked ? 0.53 : 0.59;
        lockGroup.rotation.y = locked ? Math.PI * 0.75 : 0;
      },
      setObject(t) {
        objType = t;
        sphere.visible = t === 'sphere';
        cyl.visible = t === 'cylinder';
        ring.visible = t === 'ring';
        beaker.visible = t === 'depth';
        stepBlock.visible = t === 'step';
      },
      setValue(cm) {
        const clamped = Math.max(0, Math.min(4.0, cm));
        const worldGap = clamped * 0.62;
        slider.position.x = -2.09 + worldGap;
        roller.rotation.z = -worldGap * 4.5;
        fineNut.rotation.x = worldGap * 8.0;

        const r = Math.max(0.06, worldGap * 0.5);
        sphere.scale.setScalar(r / 0.6);
        sphere.position.x = -2.09 + r;
        sphere.visible = objType === 'sphere' && clamped > 0.08;

        cyl.scale.set(r / 0.6, 1, r / 0.6);
        cyl.position.x = -2.09 + r;
        cyl.visible = objType === 'cylinder' && clamped > 0.08;

        ring.scale.setScalar(Math.max(0.15, worldGap / 1.1));
        ring.position.x = -2.09 + worldGap * 0.5;
        ring.visible = objType === 'ring' && clamped > 0.15;

        beaker.position.x = 5.05 + worldGap * 0.5;
        beaker.scale.set(1, Math.max(0.15, worldGap / 1.6), 1);
        beaker.visible = objType === 'depth' && clamped > 0.15;

        stepBlock.scale.set(Math.max(0.1, worldGap), 1, 1);
        stepBlock.position.x = -2.55 + worldGap * 0.5;
        stepBlock.visible = objType === 'step' && clamped > 0.15;
      }
    };
  }

  function buildMicrometerModel(bumpTex, knurlTex) {
    const root = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x334155, metalness: 0.58, roughness: 0.44, bumpMap: bumpTex, bumpScale: 0.012
    });
    const padMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.15, roughness: 0.85 });
    const steel = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, metalness: 0.92, roughness: 0.18, bumpMap: bumpTex, bumpScale: 0.004
    });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.1 });
    const knurlMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, metalness: 0.88, roughness: 0.34, bumpMap: knurlTex, bumpScale: 0.02
    });
    const copper = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.82, roughness: 0.22 });

    const cShape = new THREE.Shape();
    cShape.moveTo(-1.85, 0.45);
    cShape.quadraticCurveTo(-2.62, 0.45, -2.62, -0.48);
    cShape.quadraticCurveTo(-2.62, -1.62, -1.1, -1.62);
    cShape.quadraticCurveTo(0.35, -1.62, 0.35, -0.35);
    cShape.lineTo(0.35, 0.48);
    cShape.lineTo(-0.08, 0.48);
    cShape.lineTo(-0.08, -0.35);
    cShape.quadraticCurveTo(-0.08, -1.14, -1.1, -1.14);
    cShape.quadraticCurveTo(-2.12, -1.14, -2.12, -0.48);
    cShape.quadraticCurveTo(-2.12, 0.08, -1.62, 0.08);
    cShape.lineTo(-1.62, 0.45);
    cShape.closePath();

    const frame = new THREE.Mesh(
      new THREE.ExtrudeGeometry(cShape, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 3 }),
      frameMat
    );
    frame.position.set(0, 0.2, -0.13);
    frame.castShadow = true;
    root.add(frame);

    const gripPlate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.32, 0.35), padMat);
    gripPlate.position.set(-1.1, -1.16, 0);
    root.add(gripPlate);

    const anvil = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.38, 28), steel);
    anvil.rotation.z = Math.PI / 2;
    anvil.position.set(-1.44, 0.46, 0);
    root.add(anvil);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.32, 32), chrome);
    collar.rotation.z = Math.PI / 2;
    collar.position.set(0.28, 0.46, 0);
    root.add(collar);

    const lockLever = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.14), chrome);
    lockLever.position.set(0.28, 0.72, 0.12);
    lockLever.rotation.z = -0.35;
    root.add(lockLever);

    const sleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1.8, 36),
      new THREE.MeshStandardMaterial({ map: makeSleeveTexture(), metalness: 0.55, roughness: 0.25 })
    );
    sleeve.rotation.z = Math.PI / 2;
    sleeve.rotation.x = -Math.PI / 2;
    sleeve.position.set(1.28, 0.46, 0);
    root.add(sleeve);

    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 1.7, 28), chrome);
    spindle.rotation.z = Math.PI / 2;
    spindle.position.set(-0.42, 0.46, 0);
    root.add(spindle);

    const thimbleGroup = new THREE.Group();
    thimbleGroup.position.set(1.56, 0.46, 0);

    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.255, 0.36, 36), steel);
    cone.rotation.z = Math.PI / 2;
    cone.position.set(-0.64, 0, 0);
    thimbleGroup.add(cone);

    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 1.32, 40),
      new THREE.MeshStandardMaterial({ map: makeThimbleTexture(), metalness: 0.65, roughness: 0.3, bumpMap: knurlTex, bumpScale: 0.008 })
    );
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(0.19, 0, 0);
    barrel.castShadow = true;
    thimbleGroup.add(barrel);

    const ratchetCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 28), chrome);
    ratchetCollar.rotation.z = Math.PI / 2;
    ratchetCollar.position.set(0.94, 0, 0);
    thimbleGroup.add(ratchetCollar);

    const ratchet = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.42, 28), knurlMat);
    ratchet.rotation.z = Math.PI / 2;
    ratchet.position.set(1.20, 0, 0);
    thimbleGroup.add(ratchet);

    root.add(thimbleGroup);

    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 22), chrome);
    ball.position.set(-1.05, 0.46, 0);
    root.add(ball);

    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.35, 24), copper);
    wire.position.set(-1.05, 0.46, 0);
    wire.visible = false;
    root.add(wire);

    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.72, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.1, roughness: 0.1, transparent: true, opacity: 0.68 })
    );
    plate.position.set(-1.05, 0.46, 0);
    plate.visible = false;
    root.add(plate);

    let objType = 'ball';
    return {
      root,
      setObject(t) {
        objType = t;
        ball.visible = t === 'ball';
        wire.visible = t === 'wire';
        plate.visible = t === 'plate';
      },
      setValue(mm) {
        const clamped = Math.max(0, Math.min(15.0, mm));
        const shift = clamped * 0.08;
        spindle.position.x = -0.42 + shift;
        thimbleGroup.position.x = 1.56 + shift;
        thimbleGroup.rotation.x = (clamped / 0.5) * Math.PI * 2;
        const r = Math.max(0.04, shift * 0.5);

        ball.scale.setScalar(r / 0.26);
        ball.position.x = -1.25 + r;
        ball.visible = objType === 'ball' && clamped > 0.3;

        wire.scale.set(r / 0.18, 1, r / 0.18);
        wire.position.x = -1.25 + r;
        wire.visible = objType === 'wire' && clamped > 0.3;

        plate.scale.set(Math.max(0.1, shift / 0.4), 1, 1);
        plate.position.x = -1.25 + r;
        plate.visible = objType === 'plate' && clamped > 0.3;
      }
    };
  }

  function drawVernierLoupe(canvas, obsCm, mode50) {
    if (!canvas) return;
    const g = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    g.clearRect(0, 0, w, h);

    // Brushed metallic background
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f8fafc');
    bg.addColorStop(0.5, '#e2e8f0');
    bg.addColorStop(1, '#cbd5e1');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const obsMm = obsCm * 10;
    const msrMm = Math.floor(obsMm + 1e-6);
    const pxPerMm = 26;
    const originX = 120 - (obsMm - msrMm) * pxPerMm;
    const midY = 58;

    // Divider line between Main Scale (top) & Vernier Scale (bottom)
    g.strokeStyle = '#64748b';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, midY); g.lineTo(w, midY); g.stroke();

    // Main Scale ticks (from msrMm - 4 to msrMm + 24)
    g.font = 'bold 11px system-ui, sans-serif';
    g.textAlign = 'center';
    for (let m = Math.max(0, msrMm - 4); m <= msrMm + 24; m++) {
      const x = 120 + (m - obsMm) * pxPerMm;
      const isCm = m % 10 === 0, isHalf = m % 5 === 0;
      g.strokeStyle = '#0f172a';
      g.lineWidth = isCm ? 2.4 : 1.3;
      g.beginPath();
      g.moveTo(x, midY);
      g.lineTo(x, midY - (isCm ? 28 : (isHalf ? 20 : 13)));
      g.stroke();
      if (isCm) {
        g.fillStyle = '#0f172a';
        g.fillText((m / 10).toFixed(0) + ' cm', x, midY - 33);
      } else if (isHalf) {
        g.fillStyle = '#475569';
        g.fillText(String(m), x, midY - 24);
      }
    }

    // Vernier Scale ticks
    const divs = mode50 ? 50 : 10;
    const vStepPx = mode50 ? (49 / 50) * pxPerMm * 0.45 : (9 / 10) * pxPerMm;
    const vsrIdx = mode50 ? Math.round(((obsMm - msrMm) / 0.02)) % 50 : Math.round((obsMm - msrMm) * 10) % 10;

    for (let i = 0; i <= divs; i++) {
      const x = 120 + i * (mode50 ? (0.98 * pxPerMm * 0.42) : (0.9 * pxPerMm));
      const isMatch = i === vsrIdx;
      const isZero = i === 0;
      const major = mode50 ? (i % 5 === 0) : (i % 5 === 0);

      if (isMatch) {
        g.fillStyle = 'rgba(22, 163, 74, 0.22)';
        g.fillRect(x - 4, 8, 8, h - 16);
      }
      g.strokeStyle = isMatch ? '#16a34a' : (isZero ? '#dc2626' : '#0f172a');
      g.lineWidth = isMatch || isZero ? 2.6 : (major ? 1.8 : 1.1);
      g.beginPath();
      g.moveTo(x, midY);
      g.lineTo(x, midY + (major ? 26 : 16));
      g.stroke();
      if (!mode50 || i % 10 === 0) {
        g.fillStyle = isMatch ? '#16a34a' : (isZero ? '#dc2626' : '#0f172a');
        g.fillText(String(mode50 ? i / 5 : i), x, midY + 39);
      }
    }

    // Labels
    g.textAlign = 'left';
    g.font = 'bold 11px system-ui, sans-serif';
    g.fillStyle = '#dc2626';
    g.fillText('0 Index (MSR = ' + (msrMm / 10).toFixed(1) + ' cm)', 8, 16);
    g.textAlign = 'right';
    g.fillStyle = '#16a34a';
    g.fillText('Coinciding VSR = ' + vsrIdx, w - 8, 16);
  }


  function buildGradSurfaceModel() {
    const root = new THREE.Group();
    const seg = 32, size = 4.2;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8, metalness: 0.25, roughness: 0.35, side: THREE.DoubleSide, wireframe: false, flatShading: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    root.add(mesh);

    const wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x0f172a, wireframe: true, transparent: true, opacity: 0.16 }));
    root.add(wire);

    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 20), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.4, roughness: 0.25 }));
    root.add(ball);

    const arrowDir = new THREE.Vector3(1, 0, 0);
    const arrow = new THREE.ArrowHelper(arrowDir, new THREE.Vector3(0, 0, 0), 1.0, 0xdc2626, 0.22, 0.14);
    root.add(arrow);

    let k = 0.45, px = 0.8, pz = 0.6, saddle = false;
    function U(x, z) { return saddle ? k * (x * x - z * z) * 0.45 : k * (x * x + z * z) * 0.45; }
    function updateGeo() {
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        pos.setY(i, U(x, z) - 0.6);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();

      const y = U(px, pz) - 0.6;
      ball.position.set(px, y + 0.14, pz);
      // Force F = -grad U
      const fx = saddle ? -2 * k * 0.45 * px : -2 * k * 0.45 * px;
      const fz = saddle ? 2 * k * 0.45 * pz : -2 * k * 0.45 * pz;
      const fVec = new THREE.Vector3(fx, 0, fz);
      const mag = Math.max(0.05, Math.min(1.4, fVec.length()));
      arrow.position.set(px, y + 0.16, pz);
      arrow.setDirection(fVec.length() > 1e-4 ? fVec.clone().normalize() : new THREE.Vector3(1, 0, 0));
      arrow.setLength(mag, 0.22, 0.13);
      return { u: U(px, pz), fx, fz };
    }
    updateGeo();
    return {
      root,
      setParams(nk, nx, nz, ns) { k = nk; px = nx; pz = nz; saddle = ns; return updateGeo(); }
    };
  }

  function detectKind(container) {
    const rawKey = String(container.getAttribute('data-d3') || '');
    const reg = window.VENU_D3 && window.VENU_D3[rawKey];
    const key = String((reg && reg.baseKind) || rawKey).toLowerCase();
    const title = reg ? String((reg.en || '') + ' ' + (reg.hi || '')).toLowerCase() : '';
    const txt = String(container.textContent || '').toLowerCase() + ' ' + title;
    if (/vernier|section-24/.test(key) || /vernier|वर्नियर/.test(txt)) return 'vernier';
    if (/screw|micrometer|section-26/.test(key) || /screw gauge|micrometer|स्क्रू गेज/.test(txt)) return 'micrometer';
    if (/grad3d|gradient/.test(key)) return 'grad3d';
    return null;
  }

  function mountCad(container, kind) {
    if (mounted.has(container)) return;
    const cv = container.querySelector('canvas');
    if (!cv || !cv.parentNode) return;
    const host = cv.parentNode;
    mounted.set(container, { loading: true });

    ensureThree().then(() => {
      if (!host.isConnected) return;
      const hi = !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
      cv.style.setProperty('display', 'none', 'important');
      container.querySelectorAll('.d3instrument,.d3b,.d3p,.d3time,.d3z,.d3object,.d3drive,.d3sound,.d3bar,.d3camera,.d3zoom,.d3pars').forEach(el => {
        el.style.setProperty('display', 'none', 'important');
      });
      host.querySelectorAll('.d3-cad-wrap').forEach(n => n.remove());

      const wrap = document.createElement('div');
      wrap.className = 'd3-cad-wrap';
      wrap.style.cssText = 'position:relative;width:100%;height:360px;border-radius:12px;overflow:hidden;background:radial-gradient(circle at 50% 35%, #f8fafc 0%, #cbd5e1 100%)';
      host.insertBefore(wrap, cv);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.shadowMap.enabled = true;
      renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;outline:none';
      wrap.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.environment = makeStudioEnv(renderer);

      const camera = new THREE.PerspectiveCamera(33, Math.max(1, wrap.clientWidth) / 360, 0.1, 100);
      camera.position.set(0.8, 1.9, 7.6);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 1.8;
      controls.maxDistance = 14;
      controls.target.set(0, 0, 0);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.35));
      const dir = new THREE.DirectionalLight(0xffffff, 2.3);
      dir.position.set(4, 8, 6);
      dir.castShadow = true;
      scene.add(dir);
      const rim = new THREE.DirectionalLight(0xbae6fd, 1.1);
      rim.position.set(-5, -2, -5);
      scene.add(rim);

      const bumpTex = makeBrushedMetalBump();
      const knurlTex = makeKnurlBump();
      if (kind === 'grad3d') {
        const gModel = buildGradSurfaceModel();
        scene.add(gModel.root);
        camera.position.set(3.2, 3.0, 4.4);
        controls.target.set(0, 0, 0);
        controls.update();

        const gPanel = document.createElement('div');
        gPanel.style.cssText = 'display:grid;gap:8px;padding:12px 14px;background:rgba(15,23,42,.04);border-top:1px solid rgba(15,23,42,.12);font:600 12.5px system-ui';
        gPanel.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:150px"><span>k:</span><input data-gk type="range" min="0.2" max="1.2" step="0.05" value="0.55" style="flex:1;accent-color:#2563eb"></label>' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:150px"><span>x:</span><input data-gx type="range" min="-1.6" max="1.6" step="0.1" value="0.9" style="flex:1;accent-color:#d97706"></label>' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:150px"><span>y:</span><input data-gz type="range" min="-1.6" max="1.6" step="0.1" value="0.7" style="flex:1;accent-color:#16a34a"></label>' +
            '<button type="button" data-gsad style="padding:4px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;font:600 11.5px system-ui;cursor:pointer">' + (hi ? 'सतह: विभव कूप (Bowl)' : 'Surface: Bowl') + '</button>' +
          '</div>' +
          '<div data-gout style="font-size:12px;color:#1e293b"></div>';
        host.parentNode.insertBefore(gPanel, host.nextSibling);

        let isSaddle = false;
        const gk = gPanel.querySelector('[data-gk]'), gx = gPanel.querySelector('[data-gx]'), gz = gPanel.querySelector('[data-gz]'), gsad = gPanel.querySelector('[data-gsad]'), gout = gPanel.querySelector('[data-gout]');
        const upG = () => {
          const r = gModel.setParams(parseFloat(gk.value), parseFloat(gx.value), parseFloat(gz.value), isSaddle);
          gout.innerHTML = '<b>U(x,y)</b> = ' + r.u.toFixed(2) + ' J &nbsp;|&nbsp; <b style="color:#dc2626">F = −∇U = (' + r.fx.toFixed(2) + ' i + ' + r.fz.toFixed(2) + ' j) N</b>';
        };
        gk.addEventListener('input', upG); gx.addEventListener('input', upG); gz.addEventListener('input', upG);
        gsad.addEventListener('click', () => {
          isSaddle = !isSaddle;
          gsad.textContent = isSaddle ? (hi ? 'सतह: सैडल (Saddle)' : 'Surface: Saddle') : (hi ? 'सतह: विभव कूप (Bowl)' : 'Surface: Bowl');
          upG();
        });
        upG();

        const resize = () => { if (!wrap.isConnected) return; const w = Math.max(1, wrap.clientWidth); camera.aspect = w / 360; camera.updateProjectionMatrix(); renderer.setSize(w, 360, false); };
        if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
        resize();
        const st = { wrap, renderer, scene, camera, controls };
        mounted.set(container, st); active.add(st);
        if (!raf) {
          const tick = () => { active.forEach(s => { if (!s.wrap.isConnected) { s.renderer.dispose(); active.delete(s); return; } if (s.step) s.step(); s.controls.update(); s.renderer.render(s.scene, s.camera); }); if (active.size) raf = requestAnimationFrame(tick); else raf = 0; };
          raf = requestAnimationFrame(tick);
        }
        return;
      }
      const model = kind === 'vernier' ? buildVernierModel(bumpTex, knurlTex) : buildMicrometerModel(bumpTex, knurlTex);
      scene.add(model.root);

      // Camera Presets Overlay inside 3D stage
      const camBar = document.createElement('div');
      camBar.style.cssText = 'position:absolute;top:10px;right:10px;display:flex;gap:6px;flex-wrap:wrap;z-index:3';
      const presets = kind === 'vernier'
        ? [
            { lbl: hi ? '3D व्यू' : '3D Iso', pos: [0.8, 1.9, 7.6], tgt: [0, 0, 0] },
            { lbl: hi ? 'स्केल ज़ूम' : 'Zoom Scale', pos: [-0.4, 0.15, 2.8], tgt: [-0.4, 0.15, 0] },
            { lbl: hi ? 'डेप्थ रॉड' : 'Depth Rod', pos: [4.2, 1.4, 4.6], tgt: [3.8, 0.2, 0] },
            { lbl: hi ? 'सामने से' : 'Front', pos: [0, 0.1, 7.8], tgt: [0, 0, 0] }
          ]
        : [
            { lbl: hi ? '3D व्यू' : '3D Iso', pos: [0.8, 1.9, 7.6], tgt: [0, 0, 0] },
            { lbl: hi ? 'स्केल ज़ूम' : 'Zoom Scale', pos: [1.0, 0.5, 3.0], tgt: [1.0, 0.45, 0] },
            { lbl: hi ? 'सामने से' : 'Front', pos: [0, 0.1, 7.8], tgt: [0, 0, 0] }
          ];
      presets.forEach(p => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = p.lbl;
        b.style.cssText = 'padding:4px 9px;font:600 11px system-ui;border-radius:999px;border:1px solid rgba(15,23,42,.2);background:rgba(255,255,255,.9);color:#0f172a;cursor:pointer';
        b.addEventListener('click', () => {
          camera.position.set(p.pos[0], p.pos[1], p.pos[2]);
          controls.target.set(p.tgt[0], p.tgt[1], p.tgt[2]);
          controls.update();
        });
        camBar.appendChild(b);
      });
      wrap.appendChild(camBar);

      // Advanced Control Panel below 3D viewport
      const panel = document.createElement('div');
      panel.style.cssText = 'display:grid;gap:10px;padding:12px 14px;background:rgba(15,23,42,.04);border-top:1px solid rgba(15,23,42,.12);font:600 12.5px system-ui';

      const maxVal = kind === 'vernier' ? 3.5 : 12.0;
      const initVal = kind === 'vernier' ? 1.84 : 6.72;
      const unit = kind === 'vernier' ? 'cm' : 'mm';
      const labelTxt = kind === 'vernier'
        ? (hi ? 'जबड़ा खोलें:' : 'Jaw Opening:')
        : (hi ? 'थिमबल घुमाएँ:' : 'Thimble Gap:');

      const objOpts = kind === 'vernier'
        ? [
            ['sphere', hi ? 'पीतल गोला (बाहरी)' : 'Sphere (Ext)'],
            ['cylinder', hi ? 'बेलन (बाहरी)' : 'Cylinder (Ext)'],
            ['ring', hi ? 'छल्ला (आंतरिक)' : 'Ring (Inner)'],
            ['depth', hi ? 'बीकर (गहराई)' : 'Beaker (Depth)'],
            ['step', hi ? 'ब्लॉक (स्टेप)' : 'Block (Step)']
          ]
        : [['ball', hi ? 'स्टील की गोली' : 'Steel Ball'], ['wire', hi ? 'ताँबे का तार' : 'Copper Wire'], ['plate', hi ? 'काँच की पट्टी' : 'Glass Plate']];

      const zeOpts = kind === 'vernier'
        ? [['0', '0.00 cm'], ['0.02', '+0.02 cm'], ['-0.02', '-0.02 cm']]
        : [['0', '0.00 mm'], ['0.03', '+0.03 mm'], ['-0.02', '-0.02 mm']];

      panel.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
          '<label style="display:flex;align-items:center;gap:8px;flex:1;min-width:190px">' +
            '<span>' + labelTxt + '</span>' +
            '<input data-cad-slider type="range" min="0" max="' + maxVal + '" step="0.01" value="' + initVal + '" style="flex:1;accent-color:#2563eb">' +
          '</label>' +
          '<span data-cad-readout style="padding:5px 11px;border-radius:999px;background:#1d4ed8;color:#fff;font-variant-numeric:tabular-nums"></span>' +
        '</div>' +
        (kind === 'vernier'
          ? '<div style="border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;background:#f8fafc"><canvas data-cad-loupe width="620" height="108" style="width:100%;height:auto;display:block"></canvas></div>'
          : '') +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">' +
          '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">' +
            '<span style="opacity:.75">' + (hi ? 'माप मोड:' : 'Mode:') + '</span>' +
            objOpts.map((o, idx) => '<button type="button" data-cad-obj="' + o[0] + '" style="padding:3px 8px;border-radius:999px;border:1px solid #cbd5e1;background:' + (idx === 0 ? '#1d4ed8' : '#fff') + ';color:' + (idx === 0 ? '#fff' : '#0f172a') + ';font:600 11px system-ui;cursor:pointer">' + o[1] + '</button>').join('') +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
            (kind === 'vernier'
              ? '<button type="button" data-cad-lc style="padding:3px 8px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:600 11px system-ui;cursor:pointer">LC: 0.01 cm (10 VSD)</button>' +
                '<button type="button" data-cad-lock style="padding:3px 8px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:600 11px system-ui;cursor:pointer">🔓 ' + (hi ? 'लॉक' : 'Lock') + '</button>' +
                '<button type="button" data-cad-auto style="padding:3px 8px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:600 11px system-ui;cursor:pointer">▶ ' + (hi ? 'ऑटो' : 'Auto') + '</button>'
              : '') +
            '<label style="display:flex;align-items:center;gap:5px">' +
              '<span style="opacity:.75">' + (hi ? 'शून्य त्रुटि:' : 'Zero Error:') + '</span>' +
              '<select data-cad-ze style="padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;font:600 11px system-ui">' +
                zeOpts.map(z => '<option value="' + z[0] + '">' + z[1] + '</option>').join('') +
              '</select>' +
            '</label>' +
          '</div>' +
        '</div>';

      host.parentNode.insertBefore(panel, host.nextSibling);

      const slider = panel.querySelector('[data-cad-slider]');
      const readout = panel.querySelector('[data-cad-readout]');
      const zeSel = panel.querySelector('[data-cad-ze]');
      const loupe = panel.querySelector('[data-cad-loupe]');
      const lcBtn = panel.querySelector('[data-cad-lc]');
      const lockBtn = panel.querySelector('[data-cad-lock]');
      const autoBtn = panel.querySelector('[data-cad-auto]');

      let mode50 = false, locked = false, autoPlay = false, autoDir = 1;

      if (lcBtn) {
        lcBtn.addEventListener('click', () => {
          mode50 = !mode50;
          slider.step = mode50 ? '0.002' : '0.01';
          lcBtn.textContent = mode50 ? 'LC: 0.02 mm (50 VSD)' : 'LC: 0.01 cm (10 VSD)';
          lcBtn.style.background = mode50 ? '#0f766e' : '#fff';
          lcBtn.style.color = mode50 ? '#fff' : '#0f172a';
          model.setMode50(mode50);
          updateReading();
        });
      }
      if (lockBtn) {
        lockBtn.addEventListener('click', () => {
          locked = !locked;
          slider.disabled = locked;
          lockBtn.textContent = (locked ? '🔒 ' : '🔓 ') + (hi ? (locked ? 'लॉक्ड' : 'लॉक') : (locked ? 'Locked' : 'Lock'));
          lockBtn.style.background = locked ? '#b91c1c' : '#fff';
          lockBtn.style.color = locked ? '#fff' : '#0f172a';
          model.setLocked(locked);
        });
      }
      if (autoBtn) {
        autoBtn.addEventListener('click', () => {
          autoPlay = !autoPlay;
          autoBtn.textContent = (autoPlay ? '⏸ ' : '▶ ') + (hi ? 'ऑटो' : 'Auto');
          autoBtn.style.background = autoPlay ? '#1d4ed8' : '#fff';
          autoBtn.style.color = autoPlay ? '#fff' : '#0f172a';
        });
      }

      panel.querySelectorAll('[data-cad-obj]').forEach(btn => {
        btn.addEventListener('click', () => {
          panel.querySelectorAll('[data-cad-obj]').forEach(b => {
            b.style.background = '#fff'; b.style.color = '#0f172a';
          });
          btn.style.background = '#1d4ed8'; btn.style.color = '#fff';
          model.setObject(btn.getAttribute('data-cad-obj'));
          updateReading();
        });
      });

      const updateReading = () => {
        const trueVal = parseFloat(slider.value) || 0;
        const ze = parseFloat(zeSel.value) || 0;
        const obs = Math.max(0, trueVal + ze);
        model.setValue(trueVal);
        if (kind === 'vernier') {
          if (mode50) {
            const obsMm = obs * 10;
            const msrMm = Math.floor(obsMm + 1e-6);
            const vsr50 = Math.round((obsMm - msrMm) / 0.02) % 50;
            readout.textContent = 'MSR ' + msrMm + ' mm + (' + vsr50 + '×0.02) − (' + (ze * 10).toFixed(2) + ') = ' + (trueVal * 10).toFixed(2) + ' mm';
          } else {
            const msr = (Math.floor(obs * 10 + 1e-6) / 10).toFixed(1);
            const vsr = Math.round((obs * 100) % 10);
            readout.textContent = 'MSR ' + msr + ' + (' + vsr + '×0.01) − (' + (ze >= 0 ? '+' : '') + ze.toFixed(2) + ') = ' + trueVal.toFixed(2) + ' ' + unit;
          }
          drawVernierLoupe(loupe, obs, mode50);
        } else {
          const psr = (Math.floor(obs * 2) / 2).toFixed(1);
          const csr = Math.round((obs - parseFloat(psr)) * 100);
          readout.textContent = 'PSR ' + psr + ' + (' + csr + '×0.01) − (' + (ze >= 0 ? '+' : '') + ze.toFixed(2) + ') = ' + trueVal.toFixed(2) + ' ' + unit;
        }
      };
      slider.addEventListener('input', updateReading);
      zeSel.addEventListener('change', updateReading);
      updateReading();

      const resize = () => {
        if (!wrap.isConnected) return;
        const w = Math.max(1, wrap.clientWidth);
        camera.aspect = w / 360;
        camera.updateProjectionMatrix();
        renderer.setSize(w, 360, false);
      };
      if (window.ResizeObserver) {
        new ResizeObserver(resize).observe(wrap);
      }
      resize();

      const state = {
        wrap, renderer, scene, camera, controls,
        step() {
          if (kind === 'vernier' && autoPlay && !locked) {
            let v = parseFloat(slider.value) + autoDir * 0.012;
            if (v >= maxVal) { v = maxVal; autoDir = -1; }
            if (v <= 0.15) { v = 0.15; autoDir = 1; }
            slider.value = v.toFixed(2);
            updateReading();
          }
        }
      };
      mounted.set(container, state);
      active.add(state);
      if (!raf) {
        const tick = () => {
          active.forEach(s => {
            if (!s.wrap.isConnected) {
              s.renderer.dispose();
              active.delete(s);
              return;
            }
            if (s.step) s.step();
            s.controls.update();
            s.renderer.render(s.scene, s.camera);
          });
          if (active.size) raf = requestAnimationFrame(tick);
          else raf = 0;
        };
        raf = requestAnimationFrame(tick);
      }
    }).catch(() => {});
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    const nodes = [];
    if (root.matches && root.matches('.d3[data-d3]')) nodes.push(root);
    root.querySelectorAll('.d3[data-d3]').forEach(n => nodes.push(n));
    nodes.forEach(container => {
      const kind = detectKind(container);
      if (kind) mountCad(container, kind);
    });
  }

  const observer = new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(n => {
    if (n.nodeType === 1) scan(n);
  })));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  scan(document);

  window.VENU_LAB_CAD_3D = { rescan: () => scan(document) };
})();
