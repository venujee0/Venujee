// Topic-Specific Interactive 2D Diagram Engine (Class 11 & Class 12: Physics, Chemistry, Maths)
// Renders unique, interactive, HiDPI 2D schematics, graphs, circuits, mechanisms & geometries per topic.
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  function isHi() {
    return !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"]/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
    });
  }

  function prepCanvas(cv) {
    if (!cv || cv.dataset.t2dHidpi === '1') return cv;
    var lw = parseInt(cv.getAttribute('width'), 10) || 640;
    var lh = parseInt(cv.getAttribute('height'), 10) || 270;
    var dpr = Math.max(2, Math.min(window.devicePixelRatio || 2, 3));
    cv.width = lw * dpr;
    cv.height = lh * dpr;
    cv.dataset.t2dHidpi = '1';
    var orig = cv.getContext.bind(cv);
    cv.getContext = function (type, opts) {
      var ctx = orig(type, opts);
      if (type === '2d' && ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.imageSmoothingEnabled = true;
      }
      return ctx;
    };
    try {
      Object.defineProperty(cv, 'width', { get: function () { return lw; }, configurable: true });
      Object.defineProperty(cv, 'height', { get: function () { return lh; }, configurable: true });
    } catch (e) {}
    return cv;
  }

  function grid(g, w, h, step) {
    step = step || 28;
    g.save();
    g.strokeStyle = '#e2e8f0';
    g.lineWidth = 0.7;
    for (var x = step; x < w; x += step) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (var y = step; y < h; y += step) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
    g.restore();
  }

  function axes(g, ox, oy, x1, x2, y1, y2, xl, yl) {
    g.save();
    g.strokeStyle = '#475569';
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x1, oy); g.lineTo(x2, oy); g.stroke();
    g.beginPath(); g.moveTo(ox, y1); g.lineTo(ox, y2); g.stroke();
    g.fillStyle = '#334155';
    g.font = 'bold 11px system-ui, sans-serif';
    if (xl) g.fillText(xl, x2 - 28, oy - 7);
    if (yl) g.fillText(yl, ox + 7, y1 + 12);
    g.restore();
  }

  function arrow(g, x1, y1, x2, y2, col, lw, lbl) {
    g.save();
    g.strokeStyle = col || '#2563eb';
    g.fillStyle = col || '#2563eb';
    g.lineWidth = lw || 2.2;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    var a = Math.atan2(y2 - y1, x2 - x1), hl = 8;
    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(x2 - hl * Math.cos(a - 0.42), y2 - hl * Math.sin(a - 0.42));
    g.lineTo(x2 - hl * Math.cos(a + 0.42), y2 - hl * Math.sin(a + 0.42));
    g.closePath();
    g.fill();
    if (lbl) {
      g.font = 'bold 11px system-ui, sans-serif';
      g.fillText(lbl, x2 + 6, y2 - 4);
    }
    g.restore();
  }

  function pill(g, x, y, text, bg, fg) {
    g.save();
    g.font = 'bold 11px system-ui, sans-serif';
    var tw = g.measureText(text).width + 14;
    g.fillStyle = bg || '#eff6ff';
    g.strokeStyle = fg || '#2563eb';
    g.lineWidth = 1;
    g.beginPath();
    g.roundRect ? g.roundRect(x, y - 14, tw, 20, 6) : g.rect(x, y - 14, tw, 20);
    g.fill();
    g.stroke();
    g.fillStyle = fg || '#1e3a8a';
    g.fillText(text, x + 7, y);
    g.restore();
  }

  function plotFn(g, ox, oy, sx, sy, xMin, xMax, fn, col, lw) {
    g.save();
    g.strokeStyle = col || '#2563eb';
    g.lineWidth = lw || 2.5;
    g.beginPath();
    var started = false;
    for (var px = 0; px <= 400; px++) {
      var x = xMin + (xMax - xMin) * (px / 400);
      var y = fn(x);
      if (!isFinite(y) || Math.abs(y) > 40) { started = false; continue; }
      var cx = ox + x * sx, cy = oy - y * sy;
      if (!started) { g.moveTo(cx, cy); started = true; } else g.lineTo(cx, cy);
    }
    g.stroke();
    g.restore();
  }

  // Domain-specific drawing routines keyed by archetype
  function drawScene(g, w, h, spec, v1, v2, hi) {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#f8fafc';
    g.fillRect(0, 0, w, h);
    grid(g, w, h, 28);

    var k = spec.kind || '';
    var vr = spec.variant || '';

    // --- PHYSICS: ELECTROSTATICS & GAUSS ---
    if (k === 'gauss_flux') {
      var q = v1, R = v2;
      var cx = 240, cy = 140;
      g.strokeStyle = '#0284c7'; g.lineWidth = 2; g.setLineDash([6, 4]);
      if (vr === 'cylinder') {
        g.strokeRect(cx - 75, cy - R * 10, 150, R * 20);
      } else if (vr === 'pillbox') {
        g.fillStyle = '#fef3c7'; g.fillRect(cx - 8, 35, 16, 210);
        g.strokeStyle = '#d97706'; g.setLineDash([]); g.strokeRect(cx - 8, 35, 16, 210);
        g.strokeStyle = '#0284c7'; g.setLineDash([6, 4]);
        g.strokeRect(cx - 65, cy - 35, 130, 70);
      } else {
        g.beginPath(); g.arc(cx, cy, R * 12, 0, Math.PI * 2); g.stroke();
      }
      g.setLineDash([]);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 11px sans-serif'; g.fillText('+q', cx - 7, cy + 4);
      for (var i = 0; i < 8; i++) {
        var ang = (i * Math.PI) / 4;
        arrow(g, cx + 16 * Math.cos(ang), cy + 16 * Math.sin(ang), cx + (R * 12 + 28) * Math.cos(ang), cy + (R * 12 + 28) * Math.sin(ang), '#f97316', 1.8);
      }
      arrow(g, cx + R * 12, cy, cx + R * 12 + 40, cy, '#16a34a', 2.6, 'dA, E');
      pill(g, 410, 50, 'q_enc = ' + q.toFixed(1) + ' μC', '#fef2f2', '#dc2626');
      pill(g, 410, 82, 'R = ' + R.toFixed(1) + ' cm', '#eff6ff', '#1d4ed8');
      pill(g, 410, 114, 'Φ = q/ε₀ = ' + (q * 113).toFixed(0) + ' kN·m²/C', '#ecfdf5', '#047857');
      return 'Φ = ' + (q * 113).toFixed(1) + ' × 10³ N·m²/C';
    }

    if (k === 'dipole_field') {
      var pVal = v1, th = (v2 * Math.PI) / 180;
      var cx = 230, cy = 140, L = 55;
      var x1 = cx - L * Math.cos(th), y1 = cy + L * Math.sin(th);
      var x2 = cx + L * Math.cos(th), y2 = cy - L * Math.sin(th);
      g.strokeStyle = '#334155'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(x1, y1, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(x2, y2, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 10px sans-serif';
      g.fillText('−q', x1 - 7, y1 + 3); g.fillText('+q', x2 - 7, y2 + 3);
      arrow(g, x1, y1, x2, y2, '#16a34a', 2.4, 'p');
      for (var fy = 45; fy <= 235; fy += 48) {
        arrow(g, 70, fy, 380, fy, 'rgba(100,116,139,0.45)', 1.4);
      }
      var tau = pVal * Math.sin(th);
      pill(g, 420, 55, 'p = ' + pVal.toFixed(1) + ' C·m', '#eff6ff', '#1d4ed8');
      pill(g, 420, 88, 'θ = ' + v2.toFixed(0) + '°', '#fef3c7', '#b45309');
      pill(g, 420, 121, 'τ = pE sinθ = ' + tau.toFixed(2), '#ecfdf5', '#047857');
      return 'τ = ' + tau.toFixed(2) + ' N·m';
    }

    if (k === 'capacitor_dielectric') {
      var kappa = v1, d = v2;
      var cx = 210, cy = 140, gap = 22 + d * 7;
      g.fillStyle = '#334155';
      g.fillRect(cx - gap / 2 - 12, 48, 12, 184);
      g.fillRect(cx + gap / 2, 48, 12, 184);
      if (kappa > 1.05) {
        g.fillStyle = 'rgba(56,189,248,0.32)';
        g.fillRect(cx - gap / 2 + 4, 58, gap - 8, 164);
        g.strokeStyle = '#0284c7'; g.strokeRect(cx - gap / 2 + 4, 58, gap - 8, 164);
      }
      for (var fy = 70; fy <= 210; fy += 35) {
        arrow(g, cx - gap / 2 + 2, fy, cx + gap / 2 - 2, fy, '#f97316', 1.6);
      }
      var C = (kappa * 8.85) / d;
      pill(g, 410, 55, 'κ = ' + kappa.toFixed(1), '#ecfeff', '#0e7490');
      pill(g, 410, 88, 'd = ' + d.toFixed(1) + ' mm', '#eff6ff', '#1d4ed8');
      pill(g, 410, 121, 'C ∝ κ/d = ' + C.toFixed(2) + ' pF', '#ecfdf5', '#047857');
      return 'C = ' + C.toFixed(2) + ' pF';
    }

    if (k === 'wheatstone_bridge') {
      var R1 = v1, R3 = v2;
      var pts = [[210, 45], [325, 140], [210, 235], [95, 140]];
      g.strokeStyle = '#1e293b'; g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]);
      g.lineTo(pts[2][0], pts[2][1]); g.lineTo(pts[3][0], pts[3][1]);
      g.closePath(); g.stroke();
      g.strokeStyle = '#dc2626';
      g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[2][0], pts[2][1]); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(210, 140, 16, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#dc2626'; g.stroke();
      g.fillStyle = '#dc2626'; g.font = 'bold 12px sans-serif'; g.fillText('G', 205, 144);
      var R2 = 10, R4 = (R2 * R3) / R1;
      pill(g, 95, 85, 'R₁=' + R1.toFixed(0) + 'Ω', '#eff6ff', '#1d4ed8');
      pill(g, 265, 85, 'R₂=10Ω', '#eff6ff', '#1d4ed8');
      pill(g, 95, 200, 'R₃=' + R3.toFixed(0) + 'Ω', '#fef3c7', '#b45309');
      pill(g, 265, 200, 'R₄=' + R4.toFixed(1) + 'Ω', '#ecfdf5', '#047857');
      pill(g, 405, 80, 'Balanced: R₁/R₂ = R₃/R₄', '#f1f5f9', '#0f172a');
      pill(g, 405, 115, 'I_g = 0 A (Null)', '#ecfdf5', '#047857');
      return 'R₄ = ' + R4.toFixed(2) + ' Ω';
    }

    if (k === 'rc_circuit') {
      var R = v1, C = v2;
      var tau = R * C;
      axes(g, 60, 230, 50, 390, 35, 240, 't (ms)', 'V_c');
      plotFn(g, 60, 230, 35, 160, 0, 9, function (t) {
        return vr === 'discharge' ? Math.exp(-t / (tau * 0.25)) : (1 - Math.exp(-t / (tau * 0.25)));
      }, '#2563eb', 2.8);
      pill(g, 420, 55, 'R = ' + R.toFixed(1) + ' kΩ', '#eff6ff', '#1d4ed8');
      pill(g, 420, 88, 'C = ' + C.toFixed(1) + ' μF', '#fef3c7', '#b45309');
      pill(g, 420, 121, 'τ = RC = ' + tau.toFixed(2) + ' ms', '#ecfdf5', '#047857');
      return 'τ = ' + tau.toFixed(2) + ' ms';
    }

    if (k === 'lorentz_helix') {
      var B = v1, th = (v2 * Math.PI) / 180;
      axes(g, 60, 140, 50, 400, 35, 245, 'x (B)', 'y');
      g.strokeStyle = '#0284c7'; g.lineWidth = 2.4; g.beginPath();
      var amp = 50 * Math.sin(th), pitch = 24 * Math.cos(th) + 8;
      for (var t = 0; t <= 22; t += 0.1) {
        var px = 70 + t * pitch * 0.5, py = 140 - amp * Math.sin(t * B * 0.6);
        if (px > 395) break;
        if (t === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      pill(g, 420, 55, 'B = ' + B.toFixed(1) + ' T', '#eff6ff', '#1d4ed8');
      pill(g, 420, 88, 'θ = ' + v2.toFixed(0) + '°', '#fef3c7', '#b45309');
      pill(g, 420, 121, 'r = mv sinθ / qB', '#ecfdf5', '#047857');
      return 'r ∝ ' + (Math.sin(th) / B).toFixed(2);
    }

    if (k === 'lcr_phasor') {
      var f = v1, Q = v2;
      axes(g, 65, 225, 55, 395, 35, 235, 'ω', 'I(ω)');
      var w0 = 5;
      plotFn(g, 65, 225, 32, 155, 0.2, 10, function (w) {
        var d = (w - w0) * Q * 0.45;
        return 1 / Math.sqrt(1 + d * d);
      }, '#7c3aed', 2.8);
      var vx = 65 + f * 32;
      g.strokeStyle = '#dc2626'; g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(vx, 45); g.lineTo(vx, 225); g.stroke();
      g.setLineDash([]);
      pill(g, 415, 55, 'ω / ω₀ = ' + (f / w0).toFixed(2), '#f3e8ff', '#6d28d9');
      pill(g, 415, 88, 'Q-factor = ' + Q.toFixed(1), '#eff6ff', '#1d4ed8');
      pill(g, 415, 121, 'f₀ = 1/(2π√LC)', '#ecfdf5', '#047857');
      return 'I/I_max = ' + (1 / Math.sqrt(1 + Math.pow((f - w0) * Q * 0.45, 2))).toFixed(2);
    }

    if (k === 'em_wave_2d') {
      var lam = v1, E0 = v2;
      axes(g, 60, 140, 50, 410, 30, 250, 'x (prop)', 'E, B');
      plotFn(g, 60, 140, 32, 16, 0, 10.5, function (x) { return E0 * Math.sin((2 * Math.PI * x) / lam); }, '#dc2626', 2.5);
      plotFn(g, 60, 140, 32, 16, 0, 10.5, function (x) { return 0.65 * E0 * Math.sin((2 * Math.PI * x) / lam); }, '#2563eb', 2.0);
      pill(g, 425, 55, 'E ⊥ B ⊥ c', '#fef2f2', '#dc2626');
      pill(g, 425, 88, 'λ = ' + lam.toFixed(1) + ' μm', '#eff6ff', '#1d4ed8');
      pill(g, 425, 121, 'E₀ / B₀ = c', '#ecfdf5', '#047857');
      return 'λ = ' + lam.toFixed(1) + ' μm';
    }

    if (k === 'lens_ray') {
      var u = -v1, f = v2;
      var cy = 140, lx = 240;
      g.strokeStyle = '#64748b'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(40, cy); g.lineTo(440, cy); g.stroke();
      g.strokeStyle = '#0284c7'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(lx, 50); g.lineTo(lx, 230); g.stroke();
      var ox = lx + u * 8, oh = 45;
      arrow(g, ox, cy, ox, cy - oh, '#dc2626', 2.4, 'Obj');
      var invV = 1 / f + 1 / u;
      var vDist = Math.abs(invV) > 0.01 ? 1 / invV : 99;
      var ix = lx + Math.max(-18, Math.min(20, vDist)) * 8;
      var ih = (vDist / u) * oh;
      g.strokeStyle = '#f59e0b'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(ox, cy - oh); g.lineTo(lx, cy - oh); g.lineTo(ix, cy - ih); g.stroke();
      g.beginPath(); g.moveTo(ox, cy - oh); g.lineTo(ix, cy - ih); g.stroke();
      arrow(g, ix, cy, ix, cy - ih, '#16a34a', 2.4, 'Img');
      pill(g, 455, 55, 'u = ' + u.toFixed(0) + ' cm', '#fef2f2', '#dc2626');
      pill(g, 455, 88, 'f = +' + f.toFixed(0) + ' cm', '#eff6ff', '#1d4ed8');
      pill(g, 455, 121, 'v = ' + vDist.toFixed(1) + ' cm', '#ecfdf5', '#047857');
      return 'v = ' + vDist.toFixed(1) + ' cm';
    }

    if (k === 'ydse_fringe') {
      var lam = v1, d = v2;
      axes(g, 60, 225, 50, 405, 35, 235, 'y (screen)', 'I(y)');
      var freq = (d * 2.2) / lam;
      plotFn(g, 60, 225, 34, 150, 0, 10, function (y) {
        return Math.pow(Math.cos(freq * (y - 5)), 2);
      }, '#2563eb', 2.6);
      var beta = (lam * 1.0) / d;
      pill(g, 420, 55, 'λ = ' + (lam * 100).toFixed(0) + ' nm', '#eff6ff', '#1d4ed8');
      pill(g, 420, 88, 'd = ' + d.toFixed(1) + ' mm', '#fef3c7', '#b45309');
      pill(g, 420, 121, 'β = λD/d ∝ ' + beta.toFixed(2), '#ecfdf5', '#047857');
      return 'β ∝ ' + beta.toFixed(2) + ' mm';
    }

    if (k === 'photoelectric_graph') {
      var nu = v1, phi = v2;
      axes(g, 70, 210, 55, 395, 35, 235, 'ν (10¹⁴ Hz)', 'K_max (eV)');
      plotFn(g, 70, 210, 30, 22, phi * 0.8, 10.5, function (x) {
        return 0.9 * (x - phi * 0.8);
      }, '#dc2626', 2.8);
      var kmax = Math.max(0, 0.9 * (nu - phi * 0.8));
      pill(g, 415, 55, 'ν = ' + nu.toFixed(1) + '×10¹⁴ Hz', '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'φ₀ = ' + phi.toFixed(1) + ' eV', '#fef3c7', '#b45309');
      pill(g, 415, 121, 'K_max = ' + kmax.toFixed(2) + ' eV', '#ecfdf5', '#047857');
      return 'K_max = ' + kmax.toFixed(2) + ' eV';
    }

    if (k === 'bohr_levels') {
      var n2 = Math.round(v1), n1 = Math.max(1, Math.round(v2));
      if (n2 <= n1) n2 = n1 + 1;
      for (var n = 1; n <= 5; n++) {
        var y = 235 - (1 - 1 / (n * n)) * 185;
        g.strokeStyle = '#334155'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(80, y); g.lineTo(350, y); g.stroke();
        g.fillStyle = '#0f172a'; g.font = 'bold 11px sans-serif';
        g.fillText('n=' + n + ' (' + (-13.6 / (n * n)).toFixed(2) + ' eV)', 358, y + 4);
      }
      var yTop = 235 - (1 - 1 / (n2 * n2)) * 185;
      var yBot = 235 - (1 - 1 / (n1 * n1)) * 185;
      arrow(g, 215, yTop, 215, yBot, '#dc2626', 2.8, 'hν');
      var dE = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
      pill(g, 480, 60, 'n: ' + n2 + ' → ' + n1, '#eff6ff', '#1d4ed8');
      pill(g, 480, 95, 'ΔE = ' + dE.toFixed(2) + ' eV', '#ecfdf5', '#047857');
      return 'ΔE = ' + dE.toFixed(2) + ' eV';
    }

    if (k === 'pn_diode') {
      var V = v1, Vb = v2;
      axes(g, 215, 145, 55, 385, 35, 245, 'V', 'I');
      plotFn(g, 215, 145, 28, 20, -4.5, 4.5, function (x) {
        if (x > Vb * 0.3) return Math.exp((x - Vb * 0.3) * 1.4) - 1;
        if (x < -3.2) return -Math.exp((-x - 3.2) * 2.5);
        return x * 0.05;
      }, '#2563eb', 2.8);
      pill(g, 415, 55, 'V_bias = ' + V.toFixed(1) + ' V', '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'V_knee = ' + Vb.toFixed(1) + ' V', '#fef3c7', '#b45309');
      pill(g, 415, 121, V >= Vb ? 'Forward Conducting' : (V < 0 ? 'Reverse Bias' : 'Depletion Barrier'), '#ecfdf5', '#047857');
      return 'V = ' + V.toFixed(1) + ' V';
    }

    // --- CHEMISTRY ---
    if (k === 'vsepr_shape') {
      var cx = 210, cy = 140;
      var shapes = {
        linear: [[0, 180], [0, 0]],
        trigonal: [[0, 120, 240], []],
        tetrahedral: [[90, 210, 330, 35], []],
        tbp: [[90, 270, 0, 155, 205], []],
        octahedral: [[0, 90, 180, 270, 45, 225], []],
        bent: [[210, 330], [90]],
        pyramidal: [[210, 270, 330], [90]]
      };
      var shp = shapes[vr] || shapes.tetrahedral;
      g.fillStyle = '#0284c7'; g.beginPath(); g.arc(cx, cy, 18, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 12px sans-serif'; g.fillText('A', cx - 4, cy + 4);
      shp[0].forEach(function (deg, idx) {
        var rad = (deg * Math.PI) / 180;
        var bx = cx + 78 * Math.cos(rad), by = cy - 78 * Math.sin(rad);
        g.strokeStyle = '#334155'; g.lineWidth = 3.5;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(bx, by); g.stroke();
        g.fillStyle = '#16a34a'; g.beginPath(); g.arc(bx, by, 13, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff'; g.font = 'bold 10px sans-serif'; g.fillText('X' + (idx + 1), bx - 6, by + 4);
      });
      pill(g, 405, 60, 'Geometry: ' + (vr || 'tetrahedral').toUpperCase(), '#eff6ff', '#1d4ed8');
      pill(g, 405, 95, 'Steric = ' + v1.toFixed(0), '#fef3c7', '#b45309');
      pill(g, 405, 130, 'Angle ≈ ' + v2.toFixed(1) + '°', '#ecfdf5', '#047857');
      return '∠ = ' + v2.toFixed(1) + '°';
    }

    if (k === 'cft_splitting') {
      var deltaO = v1, P = v2;
      g.strokeStyle = '#334155'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(70, 140); g.lineTo(150, 140); g.stroke();
      var sep = deltaO * 14;
      g.strokeStyle = '#2563eb';
      g.beginPath(); g.moveTo(230, 140 - sep * 0.6); g.lineTo(320, 140 - sep * 0.6); g.stroke();
      g.strokeStyle = '#16a34a';
      g.beginPath(); g.moveTo(230, 140 + sep * 0.4); g.lineTo(320, 140 + sep * 0.4); g.stroke();
      g.fillStyle = '#0f172a'; g.font = 'bold 11px sans-serif';
      g.fillText('5 d-orbitals', 72, 130);
      g.fillText('e_g (+0.6Δ₀)', 232, 132 - sep * 0.6);
      g.fillText('t₂g (−0.4Δ₀)', 232, 156 + sep * 0.4);
      var lowSpin = deltaO > P;
      pill(g, 400, 55, 'Δ₀ = ' + deltaO.toFixed(1) + ' kJ/mol', '#eff6ff', '#1d4ed8');
      pill(g, 400, 88, 'P = ' + P.toFixed(1) + ' kJ/mol', '#fef3c7', '#b45309');
      pill(g, 400, 121, lowSpin ? 'Low Spin (Δ₀ > P)' : 'High Spin (Δ₀ < P)', '#ecfdf5', '#047857');
      return lowSpin ? 'Low Spin' : 'High Spin';
    }

    if (k === 'raoult_law') {
      var pA = v1, pB = v2;
      axes(g, 65, 225, 55, 385, 35, 235, 'x_B', 'P');
      plotFn(g, 65, 225, 300, 1.4, 0, 1, function (x) { return pA * (1 - x) + pB * x; }, '#7c3aed', 2.8);
      plotFn(g, 65, 225, 300, 1.4, 0, 1, function (x) { return pA * (1 - x); }, '#2563eb', 1.8);
      plotFn(g, 65, 225, 300, 1.4, 0, 1, function (x) { return pB * x; }, '#16a34a', 1.8);
      pill(g, 405, 55, 'P°_A = ' + pA.toFixed(0) + ' mmHg', '#eff6ff', '#1d4ed8');
      pill(g, 405, 88, 'P°_B = ' + pB.toFixed(0) + ' mmHg', '#ecfdf5', '#047857');
      pill(g, 405, 121, 'P_tot = P_A + P_B', '#f3e8ff', '#6d28d9');
      return 'P_mid = ' + ((pA + pB) / 2).toFixed(1) + ' mmHg';
    }

    if (k === 'kinetics_order') {
      var kRate = v1, c0 = v2;
      axes(g, 65, 225, 55, 385, 35, 235, 't', '[A]');
      plotFn(g, 65, 225, 32, 30, 0, 9.5, function (t) {
        if (vr === 'zero') return Math.max(0, c0 - kRate * 0.4 * t);
        return c0 * Math.exp(-kRate * 0.25 * t);
      }, '#dc2626', 2.8);
      var tHalf = vr === 'zero' ? (c0 / (2 * kRate)) : (0.693 / kRate);
      pill(g, 410, 55, 'k = ' + kRate.toFixed(2), '#fef2f2', '#dc2626');
      pill(g, 410, 88, '[A]₀ = ' + c0.toFixed(1) + ' M', '#eff6ff', '#1d4ed8');
      pill(g, 410, 121, 't₁/₂ = ' + tHalf.toFixed(2) + ' s', '#ecfdf5', '#047857');
      return 't₁/₂ = ' + tHalf.toFixed(2) + ' s';
    }

    if (k === 'org_rxn_mech') {
      var Ea = v1, dH = v2;
      axes(g, 60, 225, 50, 390, 35, 235, 'Reaction Coord', 'Energy');
      plotFn(g, 60, 225, 32, 18, 0, 10, function (x) {
        var ts = Ea * Math.exp(-Math.pow(x - 4.5, 2) * 0.45);
        var prod = (dH - 2) * (1 / (1 + Math.exp(-(x - 5.5) * 1.8)));
        return 4 + ts + prod;
      }, '#7c3aed', 2.8);
      pill(g, 410, 55, 'E_a = ' + Ea.toFixed(1) + ' kJ/mol', '#f3e8ff', '#6d28d9');
      pill(g, 410, 88, 'ΔH = ' + (dH - 2).toFixed(1) + ' kJ/mol', '#eff6ff', '#1d4ed8');
      pill(g, 410, 121, (dH - 2) < 0 ? 'Exothermic' : 'Endothermic', '#ecfdf5', '#047857');
      return 'E_a = ' + Ea.toFixed(1) + ' kJ/mol';
    }

    // --- MATHEMATICS ---
    if (k === 'conic_section') {
      var a = v1, e = v2;
      axes(g, 210, 140, 50, 390, 30, 250, 'x', 'y');
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.6;
      if (vr === 'parabola' || Math.abs(e - 1) < 0.08) {
        plotFn(g, 130, 140, 24, 24, 0, 8, function (x) { return Math.sqrt(4 * a * x); }, '#2563eb', 2.6);
        plotFn(g, 130, 140, 24, 24, 0, 8, function (x) { return -Math.sqrt(4 * a * x); }, '#2563eb', 2.6);
      } else if (vr === 'hyperbola' || e > 1.08) {
        plotFn(g, 210, 140, 24, 24, a, 7, function (x) { return a * Math.sqrt((x * x) / (a * a) - 1); }, '#dc2626', 2.6);
        plotFn(g, 210, 140, 24, 24, a, 7, function (x) { return -a * Math.sqrt((x * x) / (a * a) - 1); }, '#dc2626', 2.6);
        plotFn(g, 210, 140, 24, 24, -7, -a, function (x) { return a * Math.sqrt((x * x) / (a * a) - 1); }, '#dc2626', 2.6);
        plotFn(g, 210, 140, 24, 24, -7, -a, function (x) { return -a * Math.sqrt((x * x) / (a * a) - 1); }, '#dc2626', 2.6);
      } else {
        var b = a * Math.sqrt(Math.max(0.15, 1 - e * e));
        g.beginPath(); g.ellipse(210, 140, a * 26, b * 26, 0, 0, Math.PI * 2); g.stroke();
      }
      pill(g, 415, 55, 'a = ' + a.toFixed(1), '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'e = ' + e.toFixed(2), '#fef3c7', '#b45309');
      pill(g, 415, 121, e < 1 ? 'Ellipse' : (e > 1 ? 'Hyperbola' : 'Parabola'), '#ecfdf5', '#047857');
      return 'e = ' + e.toFixed(2);
    }

    if (k === 'deriv_tangent') {
      var x0 = v1, c = v2;
      axes(g, 200, 210, 50, 390, 30, 245, 'x', 'f(x)');
      var fn = function (x) { return 0.18 * x * x + c * 0.3 * x; };
      var df = function (x) { return 0.36 * x + c * 0.3; };
      plotFn(g, 200, 210, 32, 26, -4.5, 4.5, fn, '#2563eb', 2.8);
      var y0 = fn(x0), m = df(x0);
      plotFn(g, 200, 210, 32, 26, x0 - 2.5, x0 + 2.5, function (x) { return y0 + m * (x - x0); }, '#dc2626', 2.2);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(200 + x0 * 32, 210 - y0 * 26, 5, 0, Math.PI * 2); g.fill();
      pill(g, 415, 55, 'x₀ = ' + x0.toFixed(1), '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, "f'(x₀) = " + m.toFixed(2), '#fef2f2', '#dc2626');
      return "f'(x₀) = " + m.toFixed(2);
    }

    if (k === 'integral_area') {
      var a = v1, b = Math.max(a + 0.5, v2);
      axes(g, 70, 220, 50, 395, 30, 245, 'x', 'y');
      var fn = function (x) { return 0.25 * x * x + 0.8; };
      g.fillStyle = 'rgba(37,99,235,0.22)';
      g.beginPath();
      g.moveTo(70 + a * 45, 220);
      for (var x = a; x <= b; x += 0.08) g.lineTo(70 + x * 45, 220 - fn(x) * 28);
      g.lineTo(70 + b * 45, 220); g.closePath(); g.fill();
      plotFn(g, 70, 220, 45, 28, 0, 6.8, fn, '#2563eb', 2.8);
      var area = (Math.pow(b, 3) - Math.pow(a, 3)) / 12 + 0.8 * (b - a);
      pill(g, 415, 55, 'a = ' + a.toFixed(1) + ', b = ' + b.toFixed(1), '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, '∫ f(x)dx = ' + area.toFixed(2), '#ecfdf5', '#047857');
      return 'Area = ' + area.toFixed(2);
    }

    if (k === 'trig_unit') {
      var deg = v1, amp = v2;
      var cx = 140, cy = 140, R = 68;
      g.strokeStyle = '#64748b'; g.lineWidth = 1.6;
      g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      var rad = (deg * Math.PI) / 180;
      var px = cx + R * Math.cos(rad), py = cy - R * Math.sin(rad);
      arrow(g, cx, cy, px, py, '#2563eb', 2.4);
      g.strokeStyle = '#dc2626'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(px, cy); g.lineTo(px, py); g.stroke();
      axes(g, 255, 140, 245, 455, 50, 230, 'θ', 'sin θ');
      plotFn(g, 255, 140, 28, 45 * amp, 0, 6.4, Math.sin, '#16a34a', 2.4);
      pill(g, 465, 55, 'θ = ' + deg.toFixed(0) + '°', '#eff6ff', '#1d4ed8');
      pill(g, 465, 88, 'sin θ = ' + Math.sin(rad).toFixed(3), '#fef2f2', '#dc2626');
      pill(g, 465, 121, 'cos θ = ' + Math.cos(rad).toFixed(3), '#ecfdf5', '#047857');
      return 'sin θ = ' + Math.sin(rad).toFixed(3);
    }

    if (k === 'venn_sets') {
      var pA = v1, pB = v2;
      var cx1 = 175, cx2 = 255, cy = 140, r = 68;
      g.fillStyle = 'rgba(37,99,235,0.18)'; g.beginPath(); g.arc(cx1, cy, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(22,163,74,0.18)'; g.beginPath(); g.arc(cx2, cy, r, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.2; g.beginPath(); g.arc(cx1, cy, r, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#16a34a'; g.beginPath(); g.arc(cx2, cy, r, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#0f172a'; g.font = 'bold 13px sans-serif';
      g.fillText('A', cx1 - 35, cy); g.fillText('B', cx2 + 25, cy);
      var inter = Math.min(pA, pB, Math.round((pA + pB) * 0.25));
      pill(g, 400, 55, 'n(A) = ' + pA.toFixed(0), '#eff6ff', '#1d4ed8');
      pill(g, 400, 88, 'n(B) = ' + pB.toFixed(0), '#ecfdf5', '#047857');
      pill(g, 400, 121, 'n(A∪B) = ' + (pA + pB - inter).toFixed(0), '#f3e8ff', '#6d28d9');
      return 'n(A∪B) = ' + (pA + pB - inter).toFixed(0);
    }

    if (k === 'kinematics_motion') {
      var u0 = v1, acc = v2;
      axes(g, 60, 210, 45, 385, 35, 235, 't (s)', 'x (m)');
      plotFn(g, 60, 210, 32, 3.2, 0, 9.5, function (t) { return u0 * t + 0.5 * acc * t * t; }, '#2563eb', 2.8);
      plotFn(g, 60, 210, 32, 4.5, 0, 9.5, function (t) { return u0 + acc * t; }, '#16a34a', 2.0);
      var x5 = u0 * 5 + 0.5 * acc * 25, v5 = u0 + acc * 5;
      pill(g, 415, 55, 'u = ' + u0.toFixed(1) + ' m/s, a = ' + acc.toFixed(1) + ' m/s²', '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'At t=5s: x = ' + x5.toFixed(1) + ' m', '#ecfdf5', '#047857');
      pill(g, 415, 121, 'v(5s) = ' + v5.toFixed(1) + ' m/s', '#fef3c7', '#b45309');
      return 'x(5s) = ' + x5.toFixed(1) + ' m';
    }

    if (k === 'projectile_2d') {
      var uP = v1, th = (v2 * Math.PI) / 180, gAcc = 9.8;
      var ux = uP * Math.cos(th), uy = uP * Math.sin(th);
      var T = (2 * uy) / gAcc, R = ux * T, H = (uy * uy) / (2 * gAcc);
      axes(g, 60, 215, 45, 405, 35, 230, 'x (m)', 'y (m)');
      var sx = 320 / Math.max(10, R), sy = 155 / Math.max(5, H);
      var sc = Math.min(sx, sy);
      plotFn(g, 60, 215, sc, sc, 0, Math.max(1, R), function (x) {
        return x * Math.tan(th) - (gAcc * x * x) / (2 * ux * ux + 1e-6);
      }, '#2563eb', 2.8);
      arrow(g, 60, 215, 60 + 48 * Math.cos(th), 215 - 48 * Math.sin(th), '#dc2626', 2.4, 'u');
      pill(g, 425, 55, 'R = ' + R.toFixed(1) + ' m', '#eff6ff', '#1d4ed8');
      pill(g, 425, 88, 'H = ' + H.toFixed(1) + ' m', '#ecfdf5', '#047857');
      pill(g, 425, 121, 'T = ' + T.toFixed(2) + ' s', '#fef3c7', '#b45309');
      return 'R = ' + R.toFixed(1) + ' m, H = ' + H.toFixed(1) + ' m';
    }

    if (k === 'vector_resolve') {
      var A = v1, degV = v2, radV = (degV * Math.PI) / 180;
      var B = 6.0;
      var rx = A + B * Math.cos(radV), ry = B * Math.sin(radV);
      var Rmag = Math.hypot(rx, ry);
      var ox = 155, oy = 185, sc = 16;
      axes(g, ox, oy, 70, 390, 45, 225, 'x', 'y');
      arrow(g, ox, oy, ox + A * sc, oy, '#2563eb', 3, 'A');
      arrow(g, ox, oy, ox + B * Math.cos(radV) * sc, oy - B * Math.sin(radV) * sc, '#16a34a', 3, 'B');
      arrow(g, ox, oy, ox + rx * sc, oy - ry * sc, '#dc2626', 3.2, 'R');
      g.save(); g.setLineDash([4, 4]); g.strokeStyle = '#94a3b8';
      g.beginPath(); g.moveTo(ox + A * sc, oy); g.lineTo(ox + rx * sc, oy - ry * sc);
      g.moveTo(ox + B * Math.cos(radV) * sc, oy - B * Math.sin(radV) * sc); g.lineTo(ox + rx * sc, oy - ry * sc); g.stroke(); g.restore();
      pill(g, 415, 55, '|R| = ' + Rmag.toFixed(2) + ' units', '#fef2f2', '#dc2626');
      pill(g, 415, 88, 'θ = ' + degV.toFixed(0) + '°', '#eff6ff', '#1d4ed8');
      return '|R| = ' + Rmag.toFixed(2);
    }

    if (k === 'fbd_incline') {
      var degI = v1, mu = v2, radI = (degI * Math.PI) / 180;
      var x0 = 95, y0 = 215, L = 240;
      var xTop = x0 + L * Math.cos(radI), yTop = y0 - L * Math.sin(radI);
      g.fillStyle = '#e2e8f0'; g.strokeStyle = '#334155'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + L * Math.cos(radI), y0); g.lineTo(xTop, yTop); g.closePath(); g.fill(); g.stroke();
      var bx = x0 + 0.55 * L * Math.cos(radI), by = y0 - 0.55 * L * Math.sin(radI);
      g.save(); g.translate(bx, by); g.rotate(-radI);
      g.fillStyle = '#93c5fd'; g.strokeStyle = '#1d4ed8'; g.fillRect(-18, -28, 36, 28); g.strokeRect(-18, -28, 36, 28);
      g.restore();
      arrow(g, bx, by - 10, bx, by + 48, '#dc2626', 2.4, 'mg');
      arrow(g, bx, by - 10, bx - 40 * Math.sin(radI), by - 10 - 40 * Math.cos(radI), '#059669', 2.4, 'N');
      var aNet = Math.max(0, 9.8 * (Math.sin(radI) - mu * Math.cos(radI)));
      pill(g, 405, 55, 'θ = ' + degI.toFixed(0) + '°, μ = ' + mu.toFixed(2), '#eff6ff', '#1d4ed8');
      pill(g, 405, 88, 'a_net = ' + aNet.toFixed(2) + ' m/s²', '#ecfdf5', '#047857');
      return 'a = ' + aNet.toFixed(2) + ' m/s²';
    }

    if (k === 'work_spring') {
      var kSp = v1, xSp = v2;
      axes(g, 70, 210, 50, 385, 40, 230, 'x (m)', 'F (N)');
      g.fillStyle = 'rgba(37,99,235,0.18)';
      g.beginPath(); g.moveTo(70, 210); g.lineTo(70 + xSp * 60, 210 - (kSp * xSp) * 2.4); g.lineTo(70 + xSp * 60, 210); g.closePath(); g.fill();
      plotFn(g, 70, 210, 60, 2.4, 0, 5, function (x) { return kSp * x; }, '#2563eb', 2.8);
      var U = 0.5 * kSp * xSp * xSp;
      pill(g, 405, 55, 'F = kx = ' + (kSp * xSp).toFixed(1) + ' N', '#eff6ff', '#1d4ed8');
      pill(g, 405, 88, 'U = ½kx² = ' + U.toFixed(2) + ' J', '#ecfdf5', '#047857');
      return 'U = ' + U.toFixed(2) + ' J';
    }

    if (k === 'collision_2d') {
      var e = v1, u1 = v2;
      var v1f = ((1 - e) * u1) / 2, v2f = ((1 + e) * u1) / 2;
      g.fillStyle = '#e2e8f0'; g.fillRect(50, 145, 340, 6);
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(135, 125, 20, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(265, 125, 20, 0, Math.PI * 2); g.fill();
      arrow(g, 135, 92, 135 + v1f * 14, 92, '#2563eb', 2.5, 'v₁=' + v1f.toFixed(1));
      arrow(g, 265, 92, 265 + v2f * 14, 92, '#16a34a', 2.5, 'v₂=' + v2f.toFixed(1));
      pill(g, 415, 55, 'e = ' + e.toFixed(2) + ', u₁ = ' + u1.toFixed(1) + ' m/s', '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'v₁′=' + v1f.toFixed(2) + ', v₂′=' + v2f.toFixed(2) + ' m/s', '#ecfdf5', '#047857');
      return 'v₂′ = ' + v2f.toFixed(2) + ' m/s';
    }

    if (k === 'rotation_moi') {
      var tau = v1, I = v2, alpha = tau / Math.max(0.1, I);
      g.strokeStyle = '#2563eb'; g.lineWidth = 4; g.beginPath(); g.arc(195, 135, 62, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#dbeafe'; g.beginPath(); g.arc(195, 135, 60, 0, Math.PI * 2); g.fill();
      arrow(g, 195, 73, 275, 73, '#dc2626', 2.6, 'F·R = τ');
      axes(g, 330, 210, 320, 480, 120, 225, 't', 'ω');
      plotFn(g, 330, 210, 24, 6, 0, 6, function (t) { return alpha * t; }, '#059669', 2.4);
      pill(g, 430, 55, 'τ = ' + tau.toFixed(1) + ' N·m, I = ' + I.toFixed(1) + ' kg·m²', '#eff6ff', '#1d4ed8');
      pill(g, 430, 88, 'α = τ/I = ' + alpha.toFixed(2) + ' rad/s²', '#ecfdf5', '#047857');
      return 'α = ' + alpha.toFixed(2) + ' rad/s²';
    }

    if (k === 'gravitation_orbit') {
      var rNorm = v1, eOrb = v2;
      axes(g, 70, 210, 55, 385, 35, 225, 'r/R', 'g / g₀');
      plotFn(g, 70, 210, 55, 140, 0, 1.0, function (r) { return r; }, '#2563eb', 2.6);
      plotFn(g, 70, 210, 55, 140, 1.0, 5.2, function (r) { return 1 / (r * r); }, '#dc2626', 2.6);
      var gVal = rNorm <= 1 ? rNorm : 1 / (rNorm * rNorm);
      pill(g, 415, 55, 'r/R = ' + rNorm.toFixed(2), '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'g/g₀ = ' + gVal.toFixed(3), '#fef2f2', '#dc2626');
      pill(g, 415, 121, 'v_o/v_e = ' + (1 / Math.sqrt(2 * Math.max(1, rNorm))).toFixed(3), '#ecfdf5', '#047857');
      return 'g/g₀ = ' + gVal.toFixed(3);
    }

    if (k === 'fluid_bernoulli') {
      var vIn = v1, ratio = v2;
      var vOut = vIn * ratio;
      var dP = 0.5 * 1000 * (vOut * vOut - vIn * vIn) / 1000;
      g.fillStyle = '#dbeafe'; g.strokeStyle = '#2563eb'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(55, 85); g.lineTo(175, 85); g.lineTo(225, 110); g.lineTo(355, 110); g.lineTo(355, 160); g.lineTo(225, 160); g.lineTo(175, 185); g.lineTo(55, 185); g.closePath(); g.fill(); g.stroke();
      arrow(g, 75, 135, 150, 135, '#1d4ed8', 2.5, 'v₁');
      arrow(g, 245, 135, 340, 135, '#dc2626', 3.0, 'v₂');
      pill(g, 405, 55, 'v₁ = ' + vIn.toFixed(1) + ' m/s → v₂ = ' + vOut.toFixed(1) + ' m/s', '#eff6ff', '#1d4ed8');
      pill(g, 405, 88, 'ΔP = ' + dP.toFixed(1) + ' kPa', '#fef2f2', '#dc2626');
      return 'ΔP = ' + dP.toFixed(1) + ' kPa';
    }

    if (k === 'thermo_pv') {
      var nRT = v1, V2 = v2, V1 = 1.5;
      axes(g, 70, 215, 50, 385, 35, 230, 'V (L)', 'P (atm)');
      g.fillStyle = 'rgba(37,99,235,0.16)';
      g.beginPath(); g.moveTo(70 + V1 * 48, 215);
      for (var vx = V1; vx <= V2; vx += 0.1) g.lineTo(70 + vx * 48, 215 - (nRT / vx) * 18);
      g.lineTo(70 + V2 * 48, 215); g.closePath(); g.fill();
      plotFn(g, 70, 215, 48, 18, 0.8, 6.2, function (V) { return nRT / V; }, '#2563eb', 2.8);
      var W = nRT * Math.log(Math.max(1.01, V2 / V1));
      pill(g, 415, 55, 'V₂/V₁ = ' + (V2 / V1).toFixed(2), '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, 'W = nRT ln(V₂/V₁) = ' + W.toFixed(2), '#ecfdf5', '#047857');
      return 'W = ' + W.toFixed(2) + ' L·atm';
    }

    if (k === 'shm_wave') {
      var Amp = v1, om = v2;
      axes(g, 60, 138, 45, 405, 45, 230, 't (s)', 'x (cm)');
      plotFn(g, 60, 138, 36, 18 * Amp, 0, 9.2, function (t) { return Math.cos(om * t); }, '#2563eb', 2.8);
      plotFn(g, 60, 138, 36, 12 * Amp, 0, 9.2, function (t) { return -Math.sin(om * t); }, '#16a34a', 1.8);
      var vmax = Amp * om, T = (2 * Math.PI) / Math.max(0.2, om);
      pill(g, 425, 55, 'A = ' + Amp.toFixed(1) + ' cm, ω = ' + om.toFixed(1) + ' rad/s', '#eff6ff', '#1d4ed8');
      pill(g, 425, 88, 'v_max = ' + vmax.toFixed(1) + ' cm/s', '#ecfdf5', '#047857');
      pill(g, 425, 121, 'T = ' + T.toFixed(2) + ' s', '#fef3c7', '#b45309');
      return 'T = ' + T.toFixed(2) + ' s';
    }

    if (k === 'mole_stoich') {
      var nA = v1, nB = v2;
      var prod = Math.min(nA, nB / 2);
      var bars = [{ l: 'A (mol)', v: nA, c: '#2563eb' }, { l: 'B (mol)', v: nB, c: '#16a34a' }, { l: 'Prod (mol)', v: prod, c: '#d97706' }];
      bars.forEach(function (b, idx) {
        var bx = 85 + idx * 100, bh = Math.min(140, b.v * 18);
        g.fillStyle = b.c; g.fillRect(bx, 205 - bh, 52, bh);
        g.fillStyle = '#0f172a'; g.font = 'bold 11px sans-serif';
        g.fillText(b.l, bx, 222); g.fillText(b.v.toFixed(2), bx + 10, 198 - bh);
      });
      pill(g, 405, 55, 'Limiting: ' + (nA < nB / 2 ? 'Reactant A' : 'Reactant B'), '#fef2f2', '#dc2626');
      pill(g, 405, 88, 'Yield = ' + prod.toFixed(2) + ' mol', '#ecfdf5', '#047857');
      return 'Yield = ' + prod.toFixed(2) + ' mol';
    }

    if (k === 'periodic_trend') {
      var Z = Math.round(v1), groupScale = v2;
      var els = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
      var ie = [5.39, 9.32, 8.30, 11.26, 14.53, 13.62, 17.42, 21.56];
      axes(g, 65, 210, 50, 395, 35, 225, 'Period 2 Element', 'IE₁ (eV)');
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      els.forEach(function (el, idx) {
        var px = 85 + idx * 42, py = 210 - (ie[idx] * 7.2 * (groupScale / 2));
        if (idx === 0) g.moveTo(px, py); else g.lineTo(px, py);
        g.fillStyle = idx + 3 === Z ? '#dc2626' : '#2563eb';
        g.fillRect(px - 4, py - 4, 8, 8);
        g.fillStyle = '#0f172a'; g.font = '10.5px sans-serif'; g.fillText(el, px - 6, 224);
      });
      g.stroke();
      var idxSel = Math.max(0, Math.min(7, Z - 3));
      pill(g, 420, 55, 'Element: ' + els[idxSel] + ' (Z=' + (idxSel + 3) + ')', '#eff6ff', '#1d4ed8');
      pill(g, 420, 88, 'IE₁ = ' + ie[idxSel].toFixed(2) + ' eV', '#ecfdf5', '#047857');
      return els[idxSel] + ': IE₁ = ' + ie[idxSel] + ' eV';
    }

    if (k === 'thermo_gibbs') {
      var dH = v1, dS = v2;
      axes(g, 70, 135, 50, 385, 40, 225, 'T (×100 K)', 'ΔG');
      plotFn(g, 70, 135, 32, 1.4, 0, 9.5, function (T100) { return dH - (T100 * 0.1 * dS); }, '#2563eb', 2.8);
      var dG300 = dH - 0.3 * dS;
      pill(g, 405, 55, 'ΔH = ' + dH.toFixed(1) + ' kJ, ΔS = ' + dS.toFixed(0) + ' J/K', '#eff6ff', '#1d4ed8');
      pill(g, 405, 88, 'ΔG(300K) = ' + dG300.toFixed(1) + ' kJ', dG300 < 0 ? '#ecfdf5' : '#fef2f2', dG300 < 0 ? '#047857' : '#dc2626');
      return dG300 < 0 ? 'Spontaneous (ΔG < 0)' : 'Non-spontaneous (ΔG > 0)';
    }

    if (k === 'chem_eq_lechatelier' || k === 'electrochem_nernst' || k === 'titration_ph') {
      if (k === 'electrochem_nernst') {
        var E0 = v1, logQ = v2;
        var Ecell = E0 - (0.0591 / 2) * logQ;
        axes(g, 70, 195, 50, 385, 35, 225, 'log Q', 'E_cell (V)');
        plotFn(g, 70, 195, 35, 70, -2, 6, function (lq) { return E0 - (0.0591 / 2) * lq; }, '#2563eb', 2.8);
        pill(g, 415, 55, 'E° = ' + E0.toFixed(2) + ' V, log Q = ' + logQ.toFixed(1), '#eff6ff', '#1d4ed8');
        pill(g, 415, 88, 'E_cell = ' + Ecell.toFixed(3) + ' V', '#ecfdf5', '#047857');
        return 'E_cell = ' + Ecell.toFixed(3) + ' V';
      }
      if (k === 'titration_ph') {
        var Vb = v1, Ka = v2;
        axes(g, 70, 215, 50, 385, 35, 230, 'V_base (mL)', 'pH');
        plotFn(g, 70, 215, 7, 11.5, 0, 44, function (V) {
          return 1.5 + 11.0 / (1 + Math.exp(-(V - 22) * 0.65));
        }, '#2563eb', 2.8);
        var pHcur = 1.5 + 11.0 / (1 + Math.exp(-(Vb - 22) * 0.65));
        pill(g, 415, 55, 'V_base = ' + Vb.toFixed(1) + ' mL', '#eff6ff', '#1d4ed8');
        pill(g, 415, 88, 'pH = ' + pHcur.toFixed(2), '#ecfdf5', '#047857');
        return 'pH = ' + pHcur.toFixed(2);
      }
      var Kc = v1, Q = v2;
      axes(g, 70, 210, 50, 385, 35, 225, 't', '[Prod]/[React]');
      plotFn(g, 70, 210, 32, 22, 0, 9.5, function (t) { return Kc + (Q - Kc) * Math.exp(-0.5 * t); }, '#2563eb', 2.8);
      pill(g, 415, 55, 'Q = ' + Q.toFixed(1) + ', K_c = ' + Kc.toFixed(1), '#eff6ff', '#1d4ed8');
      pill(g, 415, 88, Q < Kc ? 'Shifts Forward →' : (Q > Kc ? '← Shifts Backward' : 'At Equilibrium'), '#ecfdf5', '#047857');
      return Q < Kc ? 'Q < K_c (Forward)' : (Q > Kc ? 'Q > K_c (Reverse)' : 'Q = K_c');
    }

    if (k === 'complex_argand') {
      var rC = v1, degC = v2, radC = (degC * Math.PI) / 180;
      var ox = 225, oy = 135, sc = 20;
      axes(g, ox, oy, 110, 360, 40, 230, 'Re(z)', 'Im(z)');
      var zx = ox + rC * Math.cos(radC) * sc, zy = oy - rC * Math.sin(radC) * sc;
      g.strokeStyle = '#cbd5e1'; g.beginPath(); g.arc(ox, oy, rC * sc, 0, Math.PI * 2); g.stroke();
      arrow(g, ox, oy, zx, zy, '#2563eb', 2.8, 'z');
      pill(g, 410, 55, '|z| = ' + rC.toFixed(1) + ', arg(z) = ' + degC.toFixed(0) + '°', '#eff6ff', '#1d4ed8');
      pill(g, 410, 88, 'z = ' + (rC * Math.cos(radC)).toFixed(2) + ' + ' + (rC * Math.sin(radC)).toFixed(2) + 'i', '#ecfdf5', '#047857');
      return '|z| = ' + rC.toFixed(1);
    }

    if (k === 'inequality_wavy' || k === 'sequence_ap_gp' || k === 'straight_line_2d' || k === 'probability_dist' || k === 'lpp_feasible' || k === 'matrix_transform') {
      if (k === 'straight_line_2d') {
        var mL = v1, cL = v2;
        axes(g, 200, 140, 75, 355, 40, 230, 'x', 'y');
        plotFn(g, 200, 140, 22, 18, -5, 6, function (x) { return mL * x + cL; }, '#2563eb', 2.8);
        pill(g, 405, 55, 'y = ' + mL.toFixed(1) + 'x + ' + cL.toFixed(1), '#eff6ff', '#1d4ed8');
        pill(g, 405, 88, 'θ = ' + (Math.atan(mL) * 180 / Math.PI).toFixed(1) + '°', '#ecfdf5', '#047857');
        return 'Slope m = ' + mL.toFixed(1);
      }
      if (k === 'sequence_ap_gp') {
        var a1 = v1, dOrR = v2;
        axes(g, 65, 210, 50, 390, 35, 225, 'n', 'a_n');
        for (var n = 1; n <= 8; n++) {
          var an = a1 + (n - 1) * dOrR;
          var bx = 75 + n * 34, bh = Math.max(4, Math.min(150, an * 4));
          g.fillStyle = '#2563eb'; g.fillRect(bx, 210 - bh, 18, bh);
        }
        var s8 = (8 / 2) * (2 * a1 + 7 * dOrR);
        pill(g, 415, 55, 'a₁ = ' + a1.toFixed(1) + ', d = ' + dOrR.toFixed(1), '#eff6ff', '#1d4ed8');
        pill(g, 415, 88, 'S₈ = ' + s8.toFixed(1), '#ecfdf5', '#047857');
        return 'S₈ = ' + s8.toFixed(1);
      }
      if (k === 'probability_dist') {
        var nTr = 8, pPr = Math.max(0.1, Math.min(0.9, v1 / 10));
        axes(g, 65, 210, 50, 385, 35, 225, 'k', 'P(X=k)');
        function fact(m) { var r = 1; for (var i = 2; i <= m; i++) r *= i; return r; }
        for (var kk = 0; kk <= nTr; kk++) {
          var pk = (fact(nTr) / (fact(kk) * fact(nTr - kk))) * Math.pow(pPr, kk) * Math.pow(1 - pPr, nTr - kk);
          var bx = 80 + kk * 32, bh = pk * 380;
          g.fillStyle = '#0d9488'; g.fillRect(bx, 210 - bh, 20, bh);
        }
        pill(g, 415, 55, 'p = ' + pPr.toFixed(2) + ', n = 8', '#eff6ff', '#1d4ed8');
        pill(g, 415, 88, 'Mean μ = np = ' + (nTr * pPr).toFixed(2), '#ecfdf5', '#047857');
        return 'μ = ' + (nTr * pPr).toFixed(2);
      }
      if (k === 'lpp_feasible') {
        var c1 = v1, c2 = v2;
        axes(g, 70, 210, 55, 380, 40, 225, 'x', 'y');
        g.fillStyle = 'rgba(37,99,235,0.18)'; g.strokeStyle = '#2563eb'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(70, 210); g.lineTo(250, 210); g.lineTo(190, 120); g.lineTo(70, 150); g.closePath(); g.fill(); g.stroke();
        var zOpt = Math.max(4 * c1, 3 * c1 + 2 * c2, 3 * c2);
        pill(g, 405, 55, 'Z = ' + c1.toFixed(0) + 'x + ' + c2.toFixed(0) + 'y', '#eff6ff', '#1d4ed8');
        pill(g, 405, 88, 'Z_max = ' + zOpt.toFixed(1), '#ecfdf5', '#047857');
        return 'Z_max = ' + zOpt.toFixed(1);
      }
      if (k === 'matrix_transform') {
        var aM = v1, dM = v2, det = aM * dM - 0.5;
        axes(g, 200, 145, 75, 360, 40, 225, 'x', 'y');
        g.strokeStyle = '#94a3b8'; g.strokeRect(200, 115, 30, 30);
        g.fillStyle = 'rgba(22,163,74,0.22)'; g.strokeStyle = '#16a34a'; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(200, 145); g.lineTo(200 + aM * 25, 145 - 12); g.lineTo(200 + (aM + 0.5) * 25, 145 - (dM + 0.5) * 25); g.lineTo(200 + 12, 145 - dM * 25); g.closePath(); g.fill(); g.stroke();
        pill(g, 405, 55, 'det(A) = ' + det.toFixed(2), '#ecfdf5', '#047857');
        return 'det(A) = ' + det.toFixed(2);
      }
      // inequality_wavy
      var r1w = v1, r2w = v2;
      axes(g, 195, 145, 65, 375, 40, 225, 'x', 'f(x)');
      plotFn(g, 195, 145, 24, 10, -5, 6, function (x) { return (x - r1w) * (x - r2w); }, '#2563eb', 2.8);
      pill(g, 405, 55, 'Roots: ' + r1w.toFixed(1) + ', ' + r2w.toFixed(1), '#eff6ff', '#1d4ed8');
      return 'Roots: ' + r1w.toFixed(1) + ', ' + r2w.toFixed(1);
    }

    // No generic sine-wave fallback allowed: unmapped kinds must not render a misleading graph
    pill(g, 160, 125, hi ? 'इस विषय के लिए 2D ग्राफ़ आवश्यक नहीं (1D आरेख देखें)' : 'No 2D graph required for this topic (see 1D diagram)', '#f1f5f9', '#475569');
    return '';
  }

  function mountTopic2D(box) {
    var raw = box.getAttribute('data-t2d-spec');
    if (!raw) return;
    var spec;
    try { spec = JSON.parse(raw); } catch (e) { return; }
    var hi = isHi();
    var title = hi ? (spec.titleHi || spec.titleEn) : (spec.titleEn || spec.titleHi);
    var p1 = spec.p1 || { label: 'Parameter A', min: 1, max: 10, step: 0.5, val: 4 };
    var p2 = spec.p2 || { label: 'Parameter B', min: 1, max: 10, step: 0.5, val: 3 };

    box.innerHTML =
      '<div class="t2d-head" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">' +
        '<strong style="font-size:13px;color:#0f172a">' + esc(title) + '</strong>' +
        '<span style="font-size:11px;padding:2px 8px;border-radius:999px;background:#e0f2fe;color:#0369a1;font-weight:600">' + esc(spec.badge || 'Interactive 2D') + '</span>' +
      '</div>' +
      (spec.formula ? '<div class="t2d-fx" style="font-size:12px;padding:5px 9px;margin-bottom:6px;background:#f1f5f9;border-left:3px solid #2563eb;border-radius:4px;color:#1e293b">' + esc(spec.formula) + '</div>' : '') +
      '<div style="display:flex;justify-content:flex-end;gap:4px;margin-bottom:4px"><button type="button" class="btn sm" data-t2d-z="-0.2">−</button><button type="button" class="btn sm" data-t2d-z="0">100%</button><button type="button" class="btn sm" data-t2d-z="0.2">+</button></div>' +
      '<div class="t2d-vp" style="overflow:hidden;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;cursor:grab;touch-action:none"><canvas width="640" height="260" style="width:100%;max-width:640px;height:auto;display:block;transform-origin:center center"></canvas></div>' +
      '<div class="t2d-ctrls" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:8px;font-size:12px">' +
        '<label style="display:flex;align-items:center;gap:6px"><span>' + esc(p1.label) + ':</span><input type="range" data-k="1" min="' + p1.min + '" max="' + p1.max + '" step="' + p1.step + '" value="' + p1.val + '" style="flex:1"><output data-o="1">' + p1.val + '</output></label>' +
        '<label style="display:flex;align-items:center;gap:6px"><span>' + esc(p2.label) + ':</span><input type="range" data-k="2" min="' + p2.min + '" max="' + p2.max + '" step="' + p2.step + '" value="' + p2.val + '" style="flex:1"><output data-o="2">' + p2.val + '</output></label>' +
      '</div>' +
      '<div data-t2d-out style="margin-top:5px;font-size:12px;font-weight:600;color:#047857"></div>';

    var cv = prepCanvas(box.querySelector('canvas'));
    var g = cv.getContext('2d');
    var r1 = box.querySelector('input[data-k="1"]');
    var r2 = box.querySelector('input[data-k="2"]');
    var o1 = box.querySelector('output[data-o="1"]');
    var o2 = box.querySelector('output[data-o="2"]');
    var out = box.querySelector('[data-t2d-out]');

    function redraw() {
      var v1 = parseFloat(r1.value), v2 = parseFloat(r2.value);
      o1.textContent = v1; o2.textContent = v2;
      var res = drawScene(g, 640, 260, spec, v1, v2, isHi());
      if (out && res) out.textContent = (isHi() ? 'लाइव मान: ' : 'Live Output: ') + res;
    }
    var zScale = 1, zTx = 0, zTy = 0, vp = box.querySelector('.t2d-vp');
    function applyZoom() { cv.style.transform = 'translate(' + zTx.toFixed(1) + 'px,' + zTy.toFixed(1) + 'px) scale(' + zScale.toFixed(2) + ')'; }
    box.querySelectorAll('[data-t2d-z]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dz = parseFloat(b.getAttribute('data-t2d-z'));
        if (dz === 0) { zScale = 1; zTx = 0; zTy = 0; }
        else zScale = Math.max(0.75, Math.min(2.5, zScale + dz));
        applyZoom();
      });
    });
    if (vp) {
      var drag2 = false, sx2 = 0, sy2 = 0;
      vp.addEventListener('pointerdown', function (e) { drag2 = true; sx2 = e.clientX - zTx; sy2 = e.clientY - zTy; vp.style.cursor = 'grabbing'; });
      window.addEventListener('pointerup', function () { drag2 = false; vp.style.cursor = 'grab'; });
      vp.addEventListener('pointermove', function (e) { if (!drag2) return; zTx = e.clientX - sx2; zTy = e.clientY - sy2; applyZoom(); });
      vp.addEventListener('wheel', function (e) { e.preventDefault(); zScale = Math.max(0.75, Math.min(2.5, zScale + (e.deltaY < 0 ? 0.12 : -0.12))); applyZoom(); }, { passive: false });
    }
    r1.addEventListener('input', redraw);
    r2.addEventListener('input', redraw);
    redraw();
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.i2d[data-i2d="topic_2d_custom"]').forEach(function (box) {
      if (box.dataset.t2dInit === '1') return;
      box.dataset.t2dInit = '1';
      mountTopic2D(box);
    });
  }

  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    var obs = new MutationObserver(function (recs) {
      recs.forEach(function (r) {
        r.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); });
      });
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
  scan(document);

  window.VENU_TOPIC_2D = {
    register: function (key, spec) {
      window.VENU_DG = window.VENU_DG || {};
      var json = JSON.stringify(spec).replace(/'/g, '&#39;');
      window.VENU_DG[key] = function () {
        return '<div class="i2d topic2d" data-i2d="topic_2d_custom" data-t2d-spec=\'' + json + '\'></div>';
      };
    },
    rescan: function () { scan(document); }
  };
})();
