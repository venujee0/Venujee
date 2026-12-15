// Self-contained Interactive 3D Renderer for Parts 4-15 (Works in Venujee app + Canvas Preview)
// Supports drag-to-rotate 3D camera + topic-specific sliders + real-time 3D physics animation.
(function () {
  'use strict';

  var MODELS = {
    vector: {
      titleEn: '3D Unit Vectors (î, ĵ, k̂) & Resultant', titleHi: '3D एकांक सदिश (î, ĵ, k̂) व परिणामी',
      sliders: [{ k: 'a', en: '|A|', hi: '|A|', min: 1, max: 3, step: 0.2, val: 2 }, { k: 'b', en: '|B|', hi: '|B|', min: 1, max: 3, step: 0.2, val: 1.8 }, { k: 'th', en: 'θ (°)', hi: 'θ (°)', min: 15, max: 150, step: 5, val: 60 }]
    },
    cross: {
      titleEn: '3D Cross Product (A × B ⊥ Plane)', titleHi: '3D सदिश गुणनफल (A × B ⊥ तल)',
      sliders: [{ k: 'a', en: '|A|', hi: '|A|', min: 1, max: 2.5, step: 0.2, val: 1.8 }, { k: 'b', en: '|B|', hi: '|B|', min: 1, max: 2.5, step: 0.2, val: 1.6 }, { k: 'th', en: 'θ (°)', hi: 'θ (°)', min: 15, max: 165, step: 5, val: 70 }]
    },
    projectile: {
      titleEn: '3D Parabolic Trajectory & Velocity Vectors', titleHi: '3D प्रक्षेप्य पथ व वेग सदिश',
      sliders: [{ k: 'u', en: 'u (m/s)', hi: 'u (m/s)', min: 10, max: 40, step: 2, val: 26 }, { k: 'th', en: 'θ (°)', hi: 'θ (°)', min: 15, max: 80, step: 5, val: 45 }]
    },
    pulley: {
      titleEn: '3D Atwood Pulley & Tension System', titleHi: '3D एटवुड चरखी व तनाव निकाय',
      sliders: [{ k: 'm1', en: 'm₁ (kg)', hi: 'm₁ (kg)', min: 2, max: 12, step: 1, val: 7 }, { k: 'm2', en: 'm₂ (kg)', hi: 'm₂ (kg)', min: 2, max: 12, step: 1, val: 4 }]
    },
    incline: {
      titleEn: '3D Rough Inclined Plane & Wedge', titleHi: '3D खुरदरा आनत तल व कील',
      sliders: [{ k: 'th', en: 'θ (°)', hi: 'θ (°)', min: 10, max: 55, step: 5, val: 30 }, { k: 'mu', en: 'μ_s', hi: 'μ_s', min: 0.1, max: 0.8, step: 0.05, val: 0.3 }]
    },
    banked: {
      titleEn: '3D Banked Circular Track', titleHi: '3D बैंक की गई वृत्तीय सड़क',
      sliders: [{ k: 'th', en: 'Bank θ (°)', hi: 'झुकाव θ (°)', min: 5, max: 40, step: 5, val: 20 }, { k: 'v', en: 'Speed', hi: 'चाल', min: 1, max: 3, step: 0.2, val: 1.8 }]
    },
    loop: {
      titleEn: '3D Vertical Circular Loop (T & mg)', titleHi: '3D ऊर्ध्वाधर वृत्तीय लूप',
      sliders: [{ k: 'v', en: 'Speed', hi: 'चाल', min: 1, max: 4, step: 0.2, val: 2.2 }]
    },
    pendulum: {
      titleEn: '3D Conical / Simple Pendulum', titleHi: '3D शंक्वाकार / सरल लोलक',
      sliders: [{ k: 'th', en: 'Cone θ (°)', hi: 'कोण θ (°)', min: 10, max: 60, step: 5, val: 30 }, { k: 'w', en: 'ω', hi: 'ω', min: 1, max: 4, step: 0.2, val: 2 }]
    },
    spring: {
      titleEn: '3D Spring-Mass Oscillator (F = −kx)', titleHi: '3D स्प्रिंग-द्रव्यमान दोलक',
      sliders: [{ k: 'k', en: 'k (N/m)', hi: 'k (N/m)', min: 100, max: 500, step: 50, val: 250 }, { k: 'a', en: 'Amp', hi: 'आयाम', min: 0.3, max: 1.0, step: 0.1, val: 0.7 }]
    },
    collision2d: {
      titleEn: '3D Oblique Elastic Collision (θ₁+θ₂=90°)', titleHi: '3D तिर्यक प्रत्यास्थ टक्कर',
      sliders: [{ k: 'al', en: 'Impact α (°)', hi: 'कोण α (°)', min: 10, max: 60, step: 5, val: 30 }]
    },
    torque3d: {
      titleEn: '3D Torque (τ = r × F) & Angular Momentum', titleHi: '3D बलाघूर्ण (τ = r × F) व कोणीय संवेग',
      sliders: [{ k: 'r', en: 'r (m)', hi: 'r (m)', min: 0.8, max: 2.2, step: 0.2, val: 1.5 }, { k: 'th', en: 'θ (°)', hi: 'θ (°)', min: 20, max: 150, step: 10, val: 90 }]
    },
    moi3d: {
      titleEn: '3D Rigid Disc & Parallel Axis', titleHi: '3D दृढ़ चकती व समांतर अक्ष',
      sliders: [{ k: 'd', en: 'Offset d', hi: 'दूरी d', min: 0, max: 1.5, step: 0.1, val: 0.6 }, { k: 'w', en: 'ω', hi: 'ω', min: 0.5, max: 4, step: 0.5, val: 2 }]
    },
    rolling3d: {
      titleEn: '3D Pure Rolling Wheel (v = ωR)', titleHi: '3D शुद्ध लुढ़कन (v = ωR)',
      sliders: [{ k: 'v', en: 'v_cm', hi: 'v_cm', min: 0.5, max: 3, step: 0.25, val: 1.5 }]
    },
    gyro3d: {
      titleEn: '3D Gyroscope & Precession (Ω_p = τ/L)', titleHi: '3D जाइरोस्कोप व अग्रगमन',
      sliders: [{ k: 'ws', en: 'Spin ω_s', hi: 'चक्रण ω_s', min: 1, max: 5, step: 0.5, val: 3 }]
    },
    orbit3d: {
      titleEn: '3D Satellite Orbit Around Earth', titleHi: '3D पृथ्वी के चारों ओर उपग्रह कक्षा',
      sliders: [{ k: 'r', en: 'r / R_E', hi: 'r / R_E', min: 1.3, max: 2.6, step: 0.1, val: 1.8 }]
    },
    kepler3d: {
      titleEn: '3D Kepler Elliptical Orbit', titleHi: '3D केप्लर दीर्घवृत्ताकार कक्षा',
      sliders: [{ k: 'e', en: 'Eccentricity e', hi: 'उत्केंद्रता e', min: 0.1, max: 0.7, step: 0.1, val: 0.5 }]
    },
    bernoulli3d: {
      titleEn: '3D Venturi Tube & Bernoulli Flow', titleHi: '3D वेंचुरी नली व बरनौली प्रवाह',
      sliders: [{ k: 'v', en: 'Flow Speed', hi: 'प्रवाह चाल', min: 1, max: 4, step: 0.5, val: 2 }]
    },
    capillary3d: {
      titleEn: '3D Capillary Rise & Meniscus', titleHi: '3D केशिका उन्नयन व मेनिस्कस',
      sliders: [{ k: 'r', en: 'Radius r', hi: 'त्रिज्या r', min: 0.2, max: 0.8, step: 0.1, val: 0.4 }]
    },
    wave3d: {
      titleEn: '3D Standing Wave Harmonics', titleHi: '3D अप्रगामी तरंग संनादी',
      sliders: [{ k: 'n', en: 'Harmonic n', hi: 'संनादी n', min: 1, max: 4, step: 1, val: 2 }]
    },
    orbital3d: {
      titleEn: '3D Atomic Orbitals (s, p, d)', titleHi: '3D परमाणु कक्षक (s, p, d)',
      sliders: [{ k: 'l', en: 'Subshell l (0=s,1=p,2=d)', hi: 'उपकक्षक l (0=s,1=p,2=d)', min: 0, max: 2, step: 1, val: 1 }]
    },
    bohr3d: {
      titleEn: '3D Bohr Atom & Quantum Orbits', titleHi: '3D बोर परमाणु मॉडल',
      sliders: [{ k: 'n', en: 'Principal n', hi: 'मुख्य क्वांटम n', min: 1, max: 4, step: 1, val: 2 }]
    },
    photo3d: {
      titleEn: '3D Photoelectric Effect & Photon', titleHi: '3D प्रकाश विद्युत प्रभाव',
      sliders: [{ k: 'nu', en: 'Frequency ν', hi: 'आवृत्ति ν', min: 1, max: 5, step: 0.5, val: 3 }]
    },
    vsepr3d: {
      titleEn: '3D VSEPR Molecular Geometry', titleHi: '3D VSEPR आणविक ज्यामिति',
      sliders: [{ k: 'sn', en: 'Steric Number', hi: 'त्रिविम संख्या', min: 2, max: 6, step: 1, val: 4 }]
    },
    mo3d: {
      titleEn: '3D Molecular Orbitals (σ / π)', titleHi: '3D आणविक कक्षक (σ / π)',
      sliders: [{ k: 'bo', en: 'Bond Order', hi: 'आबंध कोटि', min: 1, max: 3, step: 1, val: 2 }]
    },
    crystal3d: {
      titleEn: '3D Crystal Lattice (SC/BCC/FCC)', titleHi: '3D क्रिस्टल जालक (SC/BCC/FCC)',
      sliders: [{ k: 'type', en: '1=SC 2=BCC 3=FCC', hi: '1=SC 2=BCC 3=FCC', min: 1, max: 3, step: 1, val: 3 }]
    }
  };

  function isHi() { return (window.VENU_LANG || 'hi') === 'hi'; }

  function mount3D(box, kind, meta) {
    var baseCfg = MODELS[kind] || MODELS.vector;
    var cfg = meta ? Object.assign({}, baseCfg, { titleEn: meta.en || baseCfg.titleEn, titleHi: meta.hi || baseCfg.titleHi }) : baseCfg;
    var hi = isHi();
    var slHtml = cfg.sliders.map(function (s, idx) {
      return '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px;font:600 12px system-ui;color:#cbd5e1">' +
        '<span>' + (hi ? s.hi : s.en) + ':</span>' +
        '<input data-k="' + s.k + '" type="range" min="' + s.min + '" max="' + s.max + '" step="' + s.step + '" value="' + s.val + '" style="flex:1;accent-color:#38bdf8">' +
        '<span data-val="' + s.k + '" style="min-width:28px;color:#38bdf8">' + s.val + '</span></label>';
    }).join('');

    box.innerHTML =
      '<div style="background:#0f172a;border:1px solid #334155;border-radius:14px;padding:12px;color:#f8fafc;display:grid;gap:8px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">' +
          '<b style="font:700 13px system-ui;color:#38bdf8">🧊 ' + (hi ? cfg.titleHi : cfg.titleEn) + '</b>' +
          '<span style="font:600 11px system-ui;color:#94a3b8">' + (hi ? 'घुमाने के लिए ड्रैग करें' : 'Drag to rotate 3D') + '</span>' +
        '</div>' +
        '<canvas width="600" height="240" style="width:100%;height:auto;display:block;background:radial-gradient(circle at 50% 40%,#1e293b,#020617);border-radius:10px;cursor:grab;touch-action:none"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px">' + slHtml + '</div>' +
      '</div>';

    var cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    var yaw = 0.55, pitch = 0.38, dragging = false, lx = 0, ly = 0, t = 0;
    var vals = {};
    cfg.sliders.forEach(function (s) { vals[s.k] = s.val; });

    box.querySelectorAll('input[data-k]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var k = inp.getAttribute('data-k');
        vals[k] = parseFloat(inp.value);
        var sp = box.querySelector('[data-val="' + k + '"]');
        if (sp) sp.textContent = vals[k];
      });
    });

    cv.addEventListener('pointerdown', function (e) { dragging = true; lx = e.clientX; ly = e.clientY; cv.style.cursor = 'grabbing'; });
    window.addEventListener('pointerup', function () { dragging = false; cv.style.cursor = 'grab'; });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      yaw += (e.clientX - lx) * 0.012;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - ly) * 0.012));
      lx = e.clientX; ly = e.clientY;
    });

    function proj(p) {
      var x = p[0], y = p[1], z = p[2];
      var cy = Math.cos(yaw), sy = Math.sin(yaw);
      var x1 = x * cy - z * sy, z1 = x * sy + z * cy;
      var cp = Math.cos(pitch), sp = Math.sin(pitch);
      var y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      var d = 5.2 / (5.2 - z2 * 0.65);
      return [300 + x1 * 72 * d, 125 - y2 * 72 * d, z2, d];
    }

    function line3(a, b, col, lw, dash) {
      var pa = proj(a), pb = proj(b);
      ctx.save();
      ctx.strokeStyle = col; ctx.lineWidth = lw || 2.5;
      if (dash) ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
      ctx.restore();
    }

    function arrow3(a, b, col, lw) {
      line3(a, b, col, lw || 3);
      var pa = proj(a), pb = proj(b), ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]), hl = 9;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(pb[0], pb[1]);
      ctx.lineTo(pb[0] - hl * Math.cos(ang - 0.4), pb[1] - hl * Math.sin(ang - 0.4));
      ctx.lineTo(pb[0] - hl * Math.cos(ang + 0.4), pb[1] - hl * Math.sin(ang + 0.4));
      ctx.closePath(); ctx.fill();
    }

    function sphere3(p, r, col) {
      var pp = proj(p), rr = Math.max(3, r * 72 * pp[3]);
      var gr = ctx.createRadialGradient(pp[0] - rr * 0.3, pp[1] - rr * 0.3, rr * 0.1, pp[0], pp[1], rr);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, col); gr.addColorStop(1, '#0f172a');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(pp[0], pp[1], rr, 0, Math.PI * 2); ctx.fill();
    }

    function label3(p, txt, col) {
      var pp = proj(p);
      ctx.font = 'bold 12px system-ui'; ctx.fillStyle = col || '#f8fafc';
      ctx.fillText(txt, pp[0] + 6, pp[1] - 6);
    }

    function ring3(center, rad, plane, col, lw) {
      ctx.strokeStyle = col; ctx.lineWidth = lw || 2;
      ctx.beginPath();
      for (var i = 0; i <= 48; i++) {
        var ang = (i / 48) * Math.PI * 2;
        var p = plane === 'xz' ? [center[0] + rad * Math.cos(ang), center[1], center[2] + rad * Math.sin(ang)]
              : plane === 'yz' ? [center[0], center[1] + rad * Math.cos(ang), center[2] + rad * Math.sin(ang)]
              : [center[0] + rad * Math.cos(ang), center[1] + rad * Math.sin(ang), center[2]];
        var pp = proj(p);
        if (i === 0) ctx.moveTo(pp[0], pp[1]); else ctx.lineTo(pp[0], pp[1]);
      }
      ctx.stroke();
    }

    function drawAxes() {
      arrow3([0, 0, 0], [1.6, 0, 0], '#f87171', 2); label3([1.65, 0, 0], 'X (î)', '#f87171');
      arrow3([0, 0, 0], [0, 1.4, 0], '#4ade80', 2); label3([0, 1.45, 0], 'Y (ĵ)', '#4ade80');
      arrow3([0, 0, 0], [0, 0, 1.6], '#38bdf8', 2); label3([0, 0, 1.65], 'Z (k̂)', '#38bdf8');
    }

    function frame() {
      if (!document.body.contains(box)) return;
      t += 0.03;
      ctx.clearRect(0, 0, 600, 240);
      // subtle 3D grid floor
      for (var g = -2; g <= 2; g++) {
        line3([g, -1, -2], [g, -1, 2], 'rgba(148,163,184,0.16)', 1);
        line3([-2, -1, g], [2, -1, g], 'rgba(148,163,184,0.16)', 1);
      }

      if (kind === 'vector' || kind === 'cross') {
        drawAxes();
        var A = vals.a || 1.8, B = vals.b || 1.6, rad = (vals.th || 60) * Math.PI / 180;
        var aVec = [A, 0, 0], bVec = [B * Math.cos(rad), 0, B * Math.sin(rad)];
        arrow3([0, 0, 0], aVec, '#facc15', 3.5); label3(aVec, 'A', '#facc15');
        arrow3([0, 0, 0], bVec, '#c084fc', 3.5); label3(bVec, 'B', '#c084fc');
        if (kind === 'vector') {
          var rVec = [aVec[0] + bVec[0], 0, aVec[2] + bVec[2]];
          line3(aVec, rVec, '#94a3b8', 1.5, true); line3(bVec, rVec, '#94a3b8', 1.5, true);
          arrow3([0, 0, 0], rVec, '#f43f5e', 3.5); label3(rVec, 'R = A + B', '#f43f5e');
        } else {
          var cLen = Math.min(1.8, 0.45 * A * B * Math.sin(rad));
          arrow3([0, 0, 0], [0, cLen, 0], '#22d3ee', 4); label3([0, cLen, 0], 'A × B (⊥)', '#22d3ee');
        }
      } else if (kind === 'projectile') {
        drawAxes();
        var u = (vals.u || 26) / 15, th = (vals.th || 45) * Math.PI / 180;
        var T = 2 * u * Math.sin(th) / 1.2, pts = [];
        for (var i = 0; i <= 32; i++) {
          var s = (i / 32) * T;
          var px = -1.6 + u * Math.cos(th) * s, py = -1 + u * Math.sin(th) * s - 0.6 * s * s;
          pts.push([px, py, 0]);
        }
        for (var j = 0; j < pts.length - 1; j++) line3(pts[j], pts[j + 1], '#38bdf8', 2.5);
        var cur = pts[Math.floor((t * 8) % pts.length)];
        sphere3(cur, 0.14, '#facc15');
        label3(cur, 'v_x = u cos θ', '#facc15');
      } else if (kind === 'pulley') {
        var m1 = vals.m1 || 7, m2 = vals.m2 || 4, shift = 0.35 * Math.sin(t * 0.8) * Math.sign(m1 - m2 || 1);
        ring3([0, 0.9, 0], 0.45, 'xy', '#94a3b8', 4);
        line3([0, 1.35, 0], [0, 0.9, 0], '#cbd5e1', 3);
        line3([-0.45, 0.9, 0], [-0.45, -0.1 - shift, 0], '#facc15', 2);
        line3([0.45, 0.9, 0], [0.45, -0.1 + shift, 0], '#facc15', 2);
        sphere3([-0.45, -0.25 - shift, 0], 0.18 + m1 * 0.012, '#38bdf8'); label3([-0.85, -0.25 - shift, 0], m1 + 'kg', '#38bdf8');
        sphere3([0.45, -0.25 + shift, 0], 0.18 + m2 * 0.012, '#4ade80'); label3([0.6, -0.25 + shift, 0], m2 + 'kg', '#4ade80');
      } else if (kind === 'incline' || kind === 'banked') {
        var rad = (vals.th || 25) * Math.PI / 180;
        var x1 = -1.4, y1 = -0.9, x2 = 1.4, y2 = -0.9 + 2.8 * Math.tan(rad) * 0.5;
        line3([x1, y1, -0.6], [x2, y2, -0.6], '#94a3b8', 3); line3([x1, y1, 0.6], [x2, y2, 0.6], '#94a3b8', 3);
        line3([x1, y1, -0.6], [x1, y1, 0.6], '#94a3b8', 3); line3([x2, y2, -0.6], [x2, y2, 0.6], '#94a3b8', 3);
        var uPos = kind === 'incline' ? (0.2 + 0.6 * ((t * 0.4) % 1)) : 0.5;
        var bx = x1 + (x2 - x1) * uPos, by = y1 + (y2 - y1) * uPos + 0.15;
        sphere3([bx, by, 0], 0.2, '#facc15');
        arrow3([bx, by, 0], [bx, by - 0.7, 0], '#f87171', 2.5); label3([bx, by - 0.75, 0], 'mg', '#f87171');
        arrow3([bx, by, 0], [bx - 0.6 * Math.sin(rad), by + 0.6 * Math.cos(rad), 0], '#4ade80', 2.5); label3([bx - 0.5, by + 0.65, 0], 'N', '#4ade80');
      } else if (kind === 'loop') {
        ring3([0, 0.1, 0], 1.0, 'xy', '#38bdf8', 3);
        var ang = t * (vals.v || 2.2);
        var bx = Math.cos(ang), by = 0.1 + Math.sin(ang);
        line3([0, 0.1, 0], [bx, by, 0], '#94a3b8', 2);
        sphere3([bx, by, 0], 0.16, '#facc15');
        arrow3([bx, by, 0], [bx - 0.5 * Math.cos(ang), by - 0.5 * Math.sin(ang), 0], '#4ade80', 2.5);
        label3([0, 1.2, 0], 'u_min = √(5gL)', '#facc15');
      } else if (kind === 'pendulum') {
        var rad = (vals.th || 30) * Math.PI / 180, w = vals.w || 2;
        var r = 1.2 * Math.sin(rad), y = 1.1 - 1.2 * Math.cos(rad);
        ring3([0, y, 0], r, 'xz', 'rgba(56,189,248,0.45)', 2);
        var bx = r * Math.cos(t * w), bz = r * Math.sin(t * w);
        line3([0, 1.1, 0], [bx, y, bz], '#cbd5e1', 2.5);
        sphere3([bx, y, bz], 0.18, '#facc15');
        arrow3([bx, y, bz], [0, y, 0], '#4ade80', 2.5); label3([0, 1.2, 0], 'T cos θ = mg', '#38bdf8');
      } else if (kind === 'spring') {
        var amp = vals.a || 0.7, xPos = amp * Math.sin(t * 2.5);
        line3([-1.7, 0.3, 0], [-1.7, -0.5, 0], '#94a3b8', 4);
        for (var i = 0; i < 10; i++) {
          var sx1 = -1.7 + (i / 10) * (1.7 + xPos), sx2 = -1.7 + ((i + 1) / 10) * (1.7 + xPos);
          line3([sx1, (i % 2 ? 0.15 : -0.15), 0], [sx2, (i % 2 ? -0.15 : 0.15), 0], '#38bdf8', 2.5);
        }
        sphere3([xPos, 0, 0], 0.25, '#facc15'); label3([xPos, 0.35, 0], 'F = −kx', '#facc15');
      } else if (kind === 'collision2d') {
        var al = (vals.al || 30) * Math.PI / 180, ph = (t * 0.6) % 2;
        if (ph < 1) {
          var p1 = [-1.5 + ph * 1.3, 0, 0];
          sphere3(p1, 0.2, '#38bdf8'); sphere3([0, 0, 0.2], 0.2, '#facc15');
          arrow3(p1, [p1[0] + 0.5, 0, 0], '#38bdf8', 2.5);
        } else {
          var k = ph - 1;
          var pA = [k * 1.2 * Math.sin(al), k * 1.2 * Math.cos(al), 0];
          var pB = [k * 1.2 * Math.cos(al), -k * 1.2 * Math.sin(al), 0];
          sphere3(pA, 0.2, '#38bdf8'); sphere3(pB, 0.2, '#facc15');
          label3([0, 0.9, 0], 'θ₁ + θ₂ = 90°', '#4ade80');
        }
      } else if (kind === 'torque3d' || kind === 'moi3d' || kind === 'gyro3d') {
        drawAxes();
        var r = vals.r || 1.4, w = vals.ws || vals.w || 2;
        if (kind === 'moi3d') {
          ring3([0, 0, 0], 1.0, 'xz', '#38bdf8', 4);
          var off = vals.d || 0.6;
          line3([0, -1, 0], [0, 1.2, 0], '#facc15', 3);
          line3([off, -1, 0], [off, 1.2, 0], '#f43f5e', 3);
          label3([off, 1.25, 0], 'I = I_cm + Md²', '#f43f5e');
        } else if (kind === 'gyro3d') {
          var pre = t * (1.8 / w), gx = 1.2 * Math.cos(pre), gz = 1.2 * Math.sin(pre);
          line3([0, 0, 0], [gx, 0.3, gz], '#cbd5e1', 3);
          ring3([gx, 0.3, gz], 0.45, 'xy', '#38bdf8', 4);
          arrow3([0, 0, 0], [0, 1.2, 0], '#facc15', 2.5); label3([gx, 0.85, gz], 'Ω_p = Mgr/(Iω_s)', '#facc15');
        } else {
          line3([0, 0, 0], [r, 0, 0], '#cbd5e1', 4);
          var rad = (vals.th || 90) * Math.PI / 180;
          arrow3([r, 0, 0], [r + 0.8 * Math.cos(rad), 0, 0.8 * Math.sin(rad)], '#4ade80', 3);
          arrow3([0, 0, 0], [0, 1.1 * Math.sin(rad), 0], '#facc15', 3.5);
          label3([0, 1.15, 0], 'τ = r × F', '#facc15');
        }
      } else if (kind === 'rolling3d') {
        var v = vals.v || 1.5, x = -1.4 + ((t * v * 0.5) % 2.8);
        line3([-1.8, -0.6, 0], [1.8, -0.6, 0], '#94a3b8', 3);
        ring3([x, 0, 0], 0.6, 'xy', '#facc15', 4);
        var sp = -t * v * 1.2;
        line3([x, 0, 0], [x + 0.6 * Math.cos(sp), 0.6 * Math.sin(sp), 0], '#38bdf8', 2.5);
        arrow3([x, 0.6, 0], [x + 0.8, 0.6, 0], '#4ade80', 2.5); label3([x + 0.8, 0.7, 0], '2v_cm', '#4ade80');
        sphere3([x, -0.6, 0], 0.08, '#f43f5e'); label3([x, -0.85, 0], 'v=0', '#f43f5e');
      } else if (kind === 'orbit3d' || kind === 'kepler3d') {
        var r = vals.r || 1.8, e = vals.e || 0.5;
        sphere3([0, 0, 0], 0.35, kind === 'kepler3d' ? '#facc15' : '#38bdf8');
        if (kind === 'orbit3d') {
          ring3([0, 0, 0], r * 0.8, 'xz', '#4ade80', 2);
          var sx = r * 0.8 * Math.cos(t * 1.4), sz = r * 0.8 * Math.sin(t * 1.4);
          sphere3([sx, 0, sz], 0.14, '#facc15'); arrow3([sx, 0, sz], [0, 0, 0], '#f87171', 2);
        } else {
          var a = 1.5, b = a * Math.sqrt(1 - e * e), f = a * e;
          for (var k = 0; k < 48; k++) {
            var a1 = (k / 48) * Math.PI * 2, a2 = ((k + 1) / 48) * Math.PI * 2;
            line3([-f + a * Math.cos(a1), 0, b * Math.sin(a1)], [-f + a * Math.cos(a2), 0, b * Math.sin(a2)], '#38bdf8', 2);
          }
          var px = -f + a * Math.cos(t * 1.2), pz = b * Math.sin(t * 1.2);
          sphere3([px, 0, pz], 0.14, '#4ade80'); line3([0, 0, 0], [px, 0, pz], 'rgba(255,255,255,0.4)', 1.5);
        }
      } else if (kind === 'bernoulli3d' || kind === 'capillary3d') {
        if (kind === 'bernoulli3d') {
          ring3([-1.4, 0, 0], 0.5, 'yz', '#38bdf8', 2.5); ring3([0, 0, 0], 0.22, 'yz', '#facc15', 2.5); ring3([1.4, 0, 0], 0.5, 'yz', '#38bdf8', 2.5);
          line3([-1.4, 0.5, 0], [0, 0.22, 0], '#94a3b8', 2); line3([0, 0.22, 0], [1.4, 0.5, 0], '#94a3b8', 2);
          line3([-1.4, -0.5, 0], [0, -0.22, 0], '#94a3b8', 2); line3([0, -0.22, 0], [1.4, -0.5, 0], '#94a3b8', 2);
          var fx = -1.4 + ((t * (vals.v || 2) * 0.6) % 2.8);
          sphere3([fx, 0, 0], 0.1, '#f43f5e'); label3([0, 0.45, 0], 'High v, Low P', '#facc15');
        } else {
          var rad = vals.r || 0.4, rise = 0.45 / rad;
          ring3([0, -0.8, 0], 1.2, 'xz', '#38bdf8', 2);
          ring3([0, rise, 0], rad, 'xz', '#facc15', 2.5);
          line3([-rad, -0.8, 0], [-rad, 1.1, 0], '#cbd5e1', 2); line3([rad, -0.8, 0], [rad, 1.1, 0], '#cbd5e1', 2);
          label3([rad + 0.1, rise, 0], 'h = 2T cos θ/(rρg)', '#facc15');
        }
      } else if (kind === 'wave3d') {
        var n = vals.n || 2, pts = [];
        for (var i = 0; i <= 40; i++) {
          var u = i / 40, x = -1.6 + 3.2 * u, y = 0.75 * Math.sin(n * Math.PI * u) * Math.cos(t * 3);
          pts.push([x, y, 0]);
        }
        for (var j = 0; j < pts.length - 1; j++) line3(pts[j], pts[j + 1], '#38bdf8', 3);
        for (var k = 0; k <= n; k++) sphere3([-1.6 + (3.2 * k) / n, 0, 0], 0.08, '#f43f5e');
        label3([0, 0.95, 0], 'Harmonic n = ' + n, '#facc15');
      } else if (kind === 'orbital3d') {
        var lq = Math.round(vals.l != null ? vals.l : 1);
        sphere3([0, 0, 0], 0.1, '#facc15');
        if (lq === 0) {
          ring3([0, 0, 0], 0.95, 'xz', '#38bdf8', 2); ring3([0, 0, 0], 0.95, 'xy', '#38bdf8', 2); ring3([0, 0, 0], 0.95, 'yz', '#38bdf8', 2);
          label3([0, 1.2, 0], 's-orbital (l = 0, spherical)', '#38bdf8');
        } else if (lq === 1) {
          sphere3([0, 0.65, 0], 0.45, '#38bdf8'); sphere3([0, -0.65, 0], 0.45, '#f43f5e');
          line3([0, -1.25, 0], [0, 1.25, 0], '#94a3b8', 1.5);
          label3([0, 1.35, 0], 'p-orbital (l = 1, nodal plane xz)', '#facc15');
        } else {
          [[0.65, 0.65, 0], [-0.65, -0.65, 0]].forEach(function (p) { sphere3(p, 0.34, '#38bdf8'); });
          [[-0.65, 0.65, 0], [0.65, -0.65, 0]].forEach(function (p) { sphere3(p, 0.34, '#f43f5e'); });
          label3([0, 1.3, 0], 'd-orbital (l = 2, 4 lobes)', '#a78bfa');
        }
      } else if (kind === 'bohr3d') {
        var bn = Math.round(vals.n || 2);
        sphere3([0, 0, 0], 0.16, '#f43f5e');
        for (var bi = 1; bi <= 4; bi++) {
          var br = 0.38 * bi;
          ring3([0, 0, 0], br, 'xz', bi === bn ? '#38bdf8' : 'rgba(148,163,184,0.35)', bi === bn ? 2.5 : 1.2);
        }
        var er = 0.38 * bn, ea = t * (2.5 / bn);
        sphere3([er * Math.cos(ea), 0, er * Math.sin(ea)], 0.1, '#22c55e');
        label3([0, 1.3, 0], 'Bohr Orbit n = ' + bn + ' (r ∝ n²)', '#facc15');
      } else if (kind === 'photo3d') {
        var nu = vals.nu || 3;
        line3([-1.3, -0.6, 0], [-1.3, 0.6, 0], '#94a3b8', 4);
        line3([1.3, -0.6, 0], [1.3, 0.6, 0], '#38bdf8', 4);
        var phx = -1.3 + ((t * nu * 0.7) % 2.6);
        sphere3([phx, 0.25, 0], 0.09, '#facc15');
        if (nu >= 2) sphere3([phx, -0.15, 0], 0.08, '#22c55e');
        label3([0, 0.95, 0], 'KE_max = hν - φ (ν = ' + nu + ')', '#facc15');
      } else if (kind === 'vsepr3d') {
        var sn = Math.round(vals.sn || 4);
        sphere3([0, 0, 0], 0.22, '#facc15');
        var dirs = sn === 2 ? [[1.2, 0, 0], [-1.2, 0, 0]]
          : sn === 3 ? [[1.1, 0, 0], [-0.55, 0.95, 0], [-0.55, -0.95, 0]]
          : sn === 4 ? [[0, 1.1, 0], [1.04, -0.37, 0], [-0.52, -0.37, 0.9], [-0.52, -0.37, -0.9]]
          : sn === 5 ? [[0, 1.15, 0], [0, -1.15, 0], [1.1, 0, 0], [-0.55, 0, 0.95], [-0.55, 0, -0.95]]
          : [[1.1, 0, 0], [-1.1, 0, 0], [0, 1.1, 0], [0, -1.1, 0], [0, 0, 1.1], [0, 0, -1.1]];
        dirs.forEach(function (d) { line3([0, 0, 0], d, '#cbd5e1', 2.5); sphere3(d, 0.14, '#38bdf8'); });
        var gNames = { 2: 'Linear (180°)', 3: 'Trigonal Planar (120°)', 4: 'Tetrahedral (109.5°)', 5: 'Trigonal Bipyramidal', 6: 'Octahedral (90°)' };
        label3([0, 1.4, 0], gNames[sn] || 'VSEPR', '#facc15');
      } else if (kind === 'mo3d') {
        var bo = Math.round(vals.bo || 2);
        sphere3([-0.75, 0, 0], 0.18, '#facc15'); sphere3([0.75, 0, 0], 0.18, '#facc15');
        line3([-0.75, 0, 0], [0.75, 0, 0], '#38bdf8', 3.5);
        if (bo >= 2) {
          line3([-0.75, 0.35, 0], [0.75, 0.35, 0], '#a78bfa', 2.5);
          line3([-0.75, -0.35, 0], [0.75, -0.35, 0], '#a78bfa', 2.5);
        }
        if (bo >= 3) {
          line3([-0.75, 0, 0.35], [0.75, 0, 0.35], '#22c55e', 2.5);
          line3([-0.75, 0, -0.35], [0.75, 0, -0.35], '#22c55e', 2.5);
        }
        label3([0, 0.95, 0], 'MO Bond Order = ' + bo + ' (1σ' + (bo > 1 ? ' + ' + (bo - 1) + 'π' : '') + ')', '#facc15');
      } else if (kind === 'crystal3d') {
        var ct = Math.round(vals.type || 3), s = 0.85;
        var cs = [[-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],[-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s]];
        [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function (e) {
          line3(cs[e[0]], cs[e[1]], '#64748b', 1.8);
        });
        cs.forEach(function (p) { sphere3(p, 0.11, '#38bdf8'); });
        if (ct === 2) sphere3([0, 0, 0], 0.15, '#f43f5e');
        if (ct === 3) [[s,0,0],[-s,0,0],[0,s,0],[0,-s,0],[0,0,s],[0,0,-s]].forEach(function (p) { sphere3(p, 0.12, '#22c55e'); });
        label3([0, 1.25, 0], ct === 1 ? 'Simple Cubic (Z=1)' : ct === 2 ? 'BCC (Z=2)' : 'FCC (Z=4)', '#facc15');
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Register every key in VENU_D3 for the main Venujee app
  window.VENU_D3 = window.VENU_D3 || {};
  Object.keys(MODELS).forEach(function (k) {
    if (!window.VENU_D3[k]) {
      window.VENU_D3[k] = { en: MODELS[k].titleEn, hi: MODELS[k].titleHi, h: 1.35, timeline: false, params: [], frame: function () {} };
    }
  });

  // Auto-mount any .slot-3d[data-d3] or .i3d[data-d3] in Canvas Previews / notes
  function scan3D(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.slot-3d[data-d3], .i3d[data-d3], .d3[data-d3]').forEach(function (box) {
      if (box.dataset.d3Init === '1') return;
      var k = box.getAttribute('data-d3');
      var reg = window.VENU_D3 && window.VENU_D3[k];
      var mk = (reg && reg.baseKind && MODELS[reg.baseKind]) ? reg.baseKind : k;
      if (mk && MODELS[mk]) { box.dataset.d3Init = '1'; mount3D(box, mk, reg); }
    });
  }

  var obs = new MutationObserver(function (recs) {
    recs.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan3D(n); }); });
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  scan3D(document);
  window.VENU_P3D = { mount: mount3D, rescan: function () { scan3D(document); }, models: MODELS };
})();
