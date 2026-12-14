// Interactive 2D SVG/Canvas Diagrams with topic-specific sliders for Venu JEE.
(function () {
  'use strict';

  function isHi() {
    return !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
  }

  function renderTrigApprox(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff">' +
        '<canvas width="640" height="280" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
            '<label style="display:flex;align-items:center;gap:8px;flex:1;min-width:200px">' +
              '<span>' + (hi ? 'कोण θ (डिग्री):' : 'Angle θ (deg):') + '</span>' +
              '<input type="range" min="1" max="60" step="1" value="10" style="flex:1;accent-color:#2563eb">' +
            '</label>' +
            '<span data-out style="padding:4px 10px;border-radius:999px;background:#1d4ed8;color:#fff;font-variant-numeric:tabular-nums"></span>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#334155"></div>' +
        '</div>' +
      '</div>';

    var cv = box.querySelector('canvas'), sl = box.querySelector('input'), out = box.querySelector('[data-out]'), info = box.querySelector('[data-info]');
    function draw() {
      var deg = parseFloat(sl.value), rad = deg * Math.PI / 180;
      var s = Math.sin(rad), c = Math.cos(rad), tn = Math.tan(rad);
      var err = Math.abs(rad - s) / s * 100;
      out.textContent = 'θ = ' + deg + '° (' + rad.toFixed(4) + ' rad)';
      info.innerHTML = '<b>sin θ</b> = ' + s.toFixed(4) + ' &nbsp;|&nbsp; <b>θ (rad)</b> = ' + rad.toFixed(4) + ' &nbsp;|&nbsp; <b>tan θ</b> = ' + tn.toFixed(4) + ' &nbsp;|&nbsp; <b style="color:' + (err < 2 ? '#16a34a' : '#dc2626') + '">' + (hi ? 'सन्निकटन त्रुटि: ' : 'Approx Error: ') + err.toFixed(2) + '%</b>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      // Left: Unit Circle & Arc
      var cx = 135, cy = 215, R = 145;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(cx - 20, cy); g.lineTo(cx + R + 35, cy); g.moveTo(cx, cy + 20); g.lineTo(cx, cy - R - 20); g.stroke();
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2;
      g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, 0); g.stroke();

      var px = cx + R * c, py = cy - R * s;
      // Arc s = R*theta
      g.strokeStyle = '#d97706'; g.lineWidth = 4;
      g.beginPath(); g.arc(cx, cy, R, -rad, 0); g.stroke();
      // Radius & sin/cos
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
      g.strokeStyle = '#16a34a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(px, cy); g.lineTo(px, py); g.stroke();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('sin θ', px + 8, (cy + py) / 2);
      g.fillStyle = '#d97706';
      g.fillText('Arc = θ', cx + R + 8, cy - R * Math.sin(rad / 2));
      g.fillStyle = '#0f172a';
      g.fillText('θ = ' + deg + '°', cx + 32, cy - 10);

      // Right: Graph y = x vs y = sin(x)
      var gx = 355, gy = 220, gw = 250, gh = 165;
      g.strokeStyle = '#334155'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke();
      g.strokeStyle = '#d97706'; g.lineWidth = 2; g.setLineDash([5, 4]);
      g.beginPath();
      for (var i = 0; i <= 60; i++) {
        var r = i * Math.PI / 180, x = gx + (i / 60) * gw, y = gy - (r / 1.1) * gh;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var i = 0; i <= 60; i++) {
        var r = i * Math.PI / 180, x = gx + (i / 60) * gw, y = gy - (Math.sin(r) / 1.1) * gh;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      var mx = gx + (deg / 60) * gw, my = gy - (s / 1.1) * gh;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(mx, my, 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2563eb'; g.font = 'bold 12px system-ui'; g.fillText('y = sin θ', gx + 150, gy - 115);
      g.fillStyle = '#d97706'; g.fillText('y = θ (rad)', gx + 125, gy - 150);
    }
    sl.addEventListener('input', draw);
    draw();
  }

  function renderDiffSlope(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff">' +
        '<canvas width="640" height="280" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
            '<label style="display:flex;align-items:center;gap:8px;flex:1;min-width:200px">' +
              '<span>' + (hi ? 'बिंदु x चुनें:' : 'Point x:') + '</span>' +
              '<input type="range" min="-2.2" max="2.2" step="0.05" value="1.0" style="flex:1;accent-color:#2563eb">' +
            '</label>' +
            '<span data-out style="padding:4px 10px;border-radius:999px;background:#1d4ed8;color:#fff;font-variant-numeric:tabular-nums"></span>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#334155"></div>' +
        '</div>' +
      '</div>';

    var cv = box.querySelector('canvas'), sl = box.querySelector('input'), out = box.querySelector('[data-out]'), info = box.querySelector('[data-info]');
    function f(x) { return x * x * x - 3 * x + 2; }
    function df(x) { return 3 * x * x - 3; }
    function d2f(x) { return 6 * x; }

    function draw() {
      var x0 = parseFloat(sl.value), y0 = f(x0), slope = df(x0), d2 = d2f(x0);
      var state = Math.abs(slope) < 0.12
        ? (d2 < 0 ? (hi ? 'उच्चिष्ठ (Local Max)' : 'Local Maximum') : (hi ? 'निम्निष्ठ (Local Min)' : 'Local Minimum'))
        : (slope > 0 ? (hi ? 'बढ़ता हुआ (dy/dx > 0)' : 'Increasing (dy/dx > 0)') : (hi ? 'घटता हुआ (dy/dx < 0)' : 'Decreasing (dy/dx < 0)'));
      out.textContent = 'x = ' + x0.toFixed(2) + ' · Slope = ' + slope.toFixed(2);
      info.innerHTML = '<b>y = x³ − 3x + 2</b> = ' + y0.toFixed(2) + ' &nbsp;|&nbsp; <b>dy/dx</b> = ' + slope.toFixed(2) + ' &nbsp;|&nbsp; <b>d²y/dx²</b> = ' + d2.toFixed(2) + ' &nbsp;|&nbsp; <b style="color:#1d4ed8">' + state + '</b>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      function sx(x) { return 320 + x * 95; }
      function sy(y) { return 165 - y * 24; }

      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(40, sy(0)); g.lineTo(600, sy(0)); g.moveTo(sx(0), 20); g.lineTo(sx(0), 260); g.stroke();

      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var x = -2.4; x <= 2.4; x += 0.04) {
        var px = sx(x), py = sy(f(x));
        if (x === -2.4) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();

      // Tangent line at x0
      var dx = 0.85, x1 = x0 - dx, y1 = y0 - slope * dx, x2 = x0 + dx, y2 = y0 + slope * dx;
      g.strokeStyle = '#16a34a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(sx(x1), sy(y1)); g.lineTo(sx(x2), sy(y2)); g.stroke();

      g.fillStyle = '#d97706'; g.beginPath(); g.arc(sx(x0), sy(y0), 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('Tangent (dy/dx = ' + slope.toFixed(2) + ')', Math.min(450, Math.max(40, sx(x0) + 12)), Math.max(24, sy(y0) - 10));
    }
    sl.addEventListener('input', draw);
    draw();
  }

  function renderIntegArea(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff">' +
        '<canvas width="640" height="280" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:160px"><span>' + (hi ? 'निचली सीमा a:' : 'Limit a:') + '</span><input data-a type="range" min="0" max="3" step="0.2" value="0.6" style="flex:1;accent-color:#2563eb"></label>' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:160px"><span>' + (hi ? 'ऊपरी सीमा b:' : 'Limit b:') + '</span><input data-b type="range" min="1" max="5" step="0.2" value="4.0" style="flex:1;accent-color:#16a34a"></label>' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:150px"><span>' + (hi ? 'पट्टियाँ N:' : 'Strips N:') + '</span><input data-n type="range" min="4" max="40" step="2" value="12" style="flex:1;accent-color:#d97706"></label>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#0f172a"></div>' +
        '</div>' +
      '</div>';

    var cv = box.querySelector('canvas'), slA = box.querySelector('[data-a]'), slB = box.querySelector('[data-b]'), slN = box.querySelector('[data-n]'), info = box.querySelector('[data-info]');
    function F(x) { return 2 + 0.35 * x * x; }
    function anti(x) { return 2 * x + (0.35 / 3) * x * x * x; }

    function draw() {
      var a = parseFloat(slA.value), b = Math.max(a + 0.4, parseFloat(slB.value)), n = parseInt(slN.value, 10);
      var exact = anti(b) - anti(a);
      var riemann = 0, dx = (b - a) / n;
      for (var i = 0; i < n; i++) riemann += F(a + (i + 0.5) * dx) * dx;
      info.innerHTML = '<b>∫<sub>a</sub><sup>b</sup> F(x) dx</b> = <span style="color:#1d4ed8">' + exact.toFixed(3) + ' J</span> &nbsp;|&nbsp; ' + (hi ? 'रीमान योग (' + n + ' पट्टियाँ): ' : 'Riemann Sum (' + n + ' strips): ') + '<span style="color:#d97706">' + riemann.toFixed(3) + ' J</span>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      function sx(x) { return 75 + x * 95; }
      function sy(y) { return 235 - y * 17; }

      g.strokeStyle = '#64748b'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(60, sy(0)); g.lineTo(590, sy(0)); g.moveTo(sx(0), 20); g.lineTo(sx(0), 250); g.stroke();

      // Riemann rectangles
      g.fillStyle = 'rgba(37, 99, 235, 0.22)';
      g.strokeStyle = 'rgba(37, 99, 235, 0.65)';
      g.lineWidth = 1;
      for (var i = 0; i < n; i++) {
        var xm = a + (i + 0.5) * dx, xL = sx(a + i * dx), xR = sx(a + (i + 1) * dx), yTop = sy(F(xm));
        g.fillRect(xL, yTop, xR - xL, sy(0) - yTop);
        g.strokeRect(xL, yTop, xR - xL, sy(0) - yTop);
      }

      // Curve
      g.strokeStyle = '#1d4ed8'; g.lineWidth = 3;
      g.beginPath();
      for (var x = 0; x <= 5.2; x += 0.05) {
        var px = sx(x), py = sy(F(x));
        if (x === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();

      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('a = ' + a.toFixed(1), sx(a) - 12, sy(0) + 18);
      g.fillText('b = ' + b.toFixed(1), sx(b) - 12, sy(0) + 18);
      g.fillText('x (m)', 575, sy(0) + 18);
      g.fillText('F (N)', 22, 32);
    }
    slA.addEventListener('input', draw); slB.addEventListener('input', draw); slN.addEventListener('input', draw);
    draw();
  }

  function renderBinomApprox(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff">' +
        '<canvas width="640" height="270" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:180px"><span>x (-0.40 to +0.40):</span><input data-x type="range" min="-0.4" max="0.4" step="0.02" value="0.08" style="flex:1;accent-color:#2563eb"></label>' +
            '<label style="display:flex;align-items:center;gap:6px;flex:1;min-width:180px"><span>' + (hi ? 'घात n:' : 'Power n:') + '</span><input data-n type="range" min="-3" max="3" step="0.5" value="-2" style="flex:1;accent-color:#d97706"></label>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#0f172a"></div>' +
        '</div>' +
      '</div>';

    var cv = box.querySelector('canvas'), slX = box.querySelector('[data-x]'), slN = box.querySelector('[data-n]'), info = box.querySelector('[data-info]');
    function draw() {
      var x0 = parseFloat(slX.value), n = parseFloat(slN.value);
      var exact = Math.pow(1 + x0, n), approx = 1 + n * x0;
      var err = Math.abs(exact - approx) / Math.abs(exact) * 100;
      info.innerHTML = '<b>(1 + ' + x0.toFixed(2) + ')<sup>' + n + '</sup></b> = <span style="color:#2563eb">' + exact.toFixed(4) + '</span> &nbsp;|&nbsp; <b>1 + nx</b> = <span style="color:#16a34a">' + approx.toFixed(4) + '</span> &nbsp;|&nbsp; <b style="color:' + (err < 2 ? '#16a34a' : '#dc2626') + '">' + (hi ? 'त्रुटि: ' : 'Error: ') + err.toFixed(2) + '%</b>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      function sx(x) { return 320 + x * 520; }
      function sy(y) { return 210 - y * 65; }

      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(60, sy(0)); g.lineTo(580, sy(0)); g.moveTo(sx(0), 20); g.lineTo(sx(0), 245); g.stroke();

      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var x = -0.45; x <= 0.45; x += 0.01) {
        var px = sx(x), py = Math.max(15, Math.min(245, sy(Math.pow(1 + x, n))));
        if (x === -0.45) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();

      g.strokeStyle = '#16a34a'; g.lineWidth = 2.5; g.setLineDash([6, 4]);
      g.beginPath();
      g.moveTo(sx(-0.45), sy(1 + n * (-0.45)));
      g.lineTo(sx(0.45), sy(1 + n * (0.45)));
      g.stroke(); g.setLineDash([]);

      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(sx(x0), sy(exact), 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(sx(x0), sy(approx), 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2563eb'; g.font = 'bold 12px system-ui'; g.fillText('Exact: (1+x)^n', 75, 36);
      g.fillStyle = '#16a34a'; g.fillText('Linear: 1 + nx', 75, 56);
    }
    slX.addEventListener('input', draw); slN.addEventListener('input', draw);
    draw();
  }


  function renderDimHomogeneity(box) {
    var hi = isHi();
    var eqs = [
      { name: 'T = 2π Lᵃ gᵇ', target: [0, 0.5, -0.5], labels: ['a (L)', 'b (g)'], lhs: '[M⁰ L⁰ T¹]', calc: function (a, b) { return { M: 0, L: a + b, T: -2 * b }; } },
      { name: 'F = mᵃ vᵇ rᶜ', target: [1, 2, -1], labels: ['a (m)', 'b (v)', 'c (r)'], lhs: '[M¹ L¹ T⁻²]', calc: function (a, b, c) { return { M: a, L: b + c, T: -b }; } },
      { name: 'E = mᵃ cᵇ', target: [1, 2, 0], labels: ['a (m)', 'b (c)'], lhs: '[M¹ L² T⁻²]', calc: function (a, b) { return { M: a, L: b, T: -b }; } }
    ];
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
          eqs.map(function (e, i) { return '<button type="button" data-eq="' + i + '" style="padding:4px 10px;border-radius:999px;border:1px solid #cbd5e1;background:' + (i === 0 ? '#1d4ed8' : '#f8fafc') + ';color:' + (i === 0 ? '#fff' : '#0f172a') + ';font:700 12px system-ui;cursor:pointer">' + e.name + '</button>'; }).join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
          '<label style="flex:1;min-width:140px;font:600 12px system-ui"><span data-la>a:</span> <input data-a type="range" min="-2" max="2" step="0.5" value="0.5" style="width:100%;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;font:600 12px system-ui"><span data-lb>b:</span> <input data-b type="range" min="-2" max="2" step="0.5" value="-0.5" style="width:100%;accent-color:#d97706"></label>' +
          '<label data-wc style="flex:1;min-width:140px;font:600 12px system-ui;display:none"><span data-lc>c:</span> <input data-c type="range" min="-2" max="2" step="0.5" value="-1" style="width:100%;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;font:700 13px ui-monospace,monospace"></div>' +
      '</div>';

    var cur = 0, slA = box.querySelector('[data-a]'), slB = box.querySelector('[data-b]'), slC = box.querySelector('[data-c]'), wc = box.querySelector('[data-wc]'), out = box.querySelector('[data-out]');
    function update() {
      var eq = eqs[cur], a = parseFloat(slA.value), b = parseFloat(slB.value), c = parseFloat(slC.value);
      box.querySelector('[data-la]').textContent = eq.labels[0] + ' = ' + a;
      box.querySelector('[data-lb]').textContent = eq.labels[1] + ' = ' + b;
      if (eq.labels[2]) { wc.style.display = 'block'; box.querySelector('[data-lc]').textContent = eq.labels[2] + ' = ' + c; } else wc.style.display = 'none';
      var r = eq.calc(a, b, c);
      var rhs = '[M^' + r.M + ' L^' + r.L + ' T^' + r.T + ']';
      var ok = Math.abs(a - eq.target[0]) < 1e-6 && Math.abs(b - eq.target[1]) < 1e-6 && (!eq.labels[2] || Math.abs(c - eq.target[2]) < 1e-6);
      out.innerHTML = 'LHS = ' + eq.lhs + ' &nbsp;|&nbsp; RHS = ' + rhs + ' &nbsp;→&nbsp; <span style="color:' + (ok ? '#16a34a' : '#dc2626') + '">' + (ok ? (hi ? '✓ विमीय संतुलित!' : '✓ Dimensionally Balanced!') : (hi ? '✗ असंतुलित' : '✗ Not Balanced')) + '</span>';
    }
    box.querySelectorAll('[data-eq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cur = parseInt(btn.getAttribute('data-eq'), 10);
        box.querySelectorAll('[data-eq]').forEach(function (b) { b.style.background = '#f8fafc'; b.style.color = '#0f172a'; });
        btn.style.background = '#1d4ed8'; btn.style.color = '#fff';
        slA.value = eqs[cur].target[0]; slB.value = eqs[cur].target[1]; slC.value = eqs[cur].target[2] || 0;
        update();
      });
    });
    slA.addEventListener('input', update); slB.addEventListener('input', update); slC.addEventListener('input', update);
    update();
  }

  function renderSigFigs(box) {
    var hi = isHi();
    var samples = ['0.002308', '4.700 × 10³', '12300', '108.050'];
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' +
          '<span style="font:700 12px system-ui">' + (hi ? 'उदाहरण चुनें:' : 'Sample:') + '</span>' +
          samples.map(function (s, i) { return '<button type="button" data-sf="' + s + '" style="padding:4px 10px;border-radius:999px;border:1px solid #cbd5e1;background:' + (i === 0 ? '#1d4ed8' : '#f8fafc') + ';color:' + (i === 0 ? '#fff' : '#0f172a') + ';font:700 12px system-ui;cursor:pointer">' + s + '</button>'; }).join('') +
        '</div>' +
        '<div data-vis style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px"></div>' +
        '<div data-out style="font:600 12.5px system-ui;color:#334155"></div>' +
      '</div>';

    var vis = box.querySelector('[data-vis]'), out = box.querySelector('[data-out]');
    function show(str) {
      var mant = str.split('×')[0].trim();
      var hasDot = mant.indexOf('.') >= 0;
      var firstNz = -1, lastNz = -1;
      for (var i = 0; i < mant.length; i++) {
        if (/[1-9]/.test(mant[i])) { if (firstNz === -1) firstNz = i; lastNz = i; }
      }
      var count = 0, html = '';
      for (var i = 0; i < mant.length; i++) {
        var ch = mant[i];
        if (ch === '.') { html += '<span style="font:700 22px monospace;padding:0 2px">.</span>'; continue; }
        var sig = firstNz !== -1 && i >= firstNz && (hasDot || i <= lastNz);
        if (sig) count++;
        html += '<span style="display:inline-grid;place-items:center;width:30px;height:36px;border-radius:8px;font:700 18px monospace;background:' + (sig ? '#dcfce7' : '#e2e8f0') + ';color:' + (sig ? '#15803d' : '#64748b') + ';border:1.5px solid ' + (sig ? '#16a34a' : '#cbd5e1') + '">' + ch + '</span>';
      }
      if (str.indexOf('×') >= 0) html += '<span style="font:700 16px monospace;color:#64748b;margin-left:6px">× ' + str.split('×')[1].trim() + '</span>';
      vis.innerHTML = html;
      out.innerHTML = (hi ? 'सार्थक अंक (हरा रंग) = ' : 'Significant Figures (Green) = ') + '<b style="color:#15803d">' + count + '</b>';
    }
    box.querySelectorAll('[data-sf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        box.querySelectorAll('[data-sf]').forEach(function (b) { b.style.background = '#f8fafc'; b.style.color = '#0f172a'; });
        btn.style.background = '#1d4ed8'; btn.style.color = '#fff';
        show(btn.getAttribute('data-sf'));
      });
    });
    show(samples[0]);
  }

  function renderErrorProp(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<div style="font:700 13px system-ui">Z = Aᵃ · Bᵇ / Cᶜ &nbsp;→&nbsp; ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;font:600 12px system-ui">' +
          '<label>% Err A (<span data-ea>1.0</span>%): <input data-ia type="range" min="0" max="5" step="0.5" value="1" style="width:100%;accent-color:#2563eb"></label>' +
          '<label>% Err B (<span data-eb>2.0</span>%): <input data-ib type="range" min="0" max="5" step="0.5" value="2" style="width:100%;accent-color:#16a34a"></label>' +
          '<label>% Err C (<span data-ec>1.5</span>%): <input data-ic type="range" min="0" max="5" step="0.5" value="1.5" style="width:100%;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font:600 12px system-ui">' +
          '<label>Power a=<span data-pa>2</span> <input data-qa type="range" min="1" max="4" step="1" value="2" style="width:100%"></label>' +
          '<label>Power b=<span data-pb>1</span> <input data-qb type="range" min="1" max="4" step="1" value="1" style="width:100%"></label>' +
          '<label>Power c=<span data-pc>3</span> <input data-qc type="range" min="1" max="4" step="1" value="3" style="width:100%"></label>' +
        '</div>' +
        '<div data-bar style="display:flex;height:20px;border-radius:999px;overflow:hidden;background:#e2e8f0"></div>' +
        '<div data-out style="font:700 13px system-ui;color:#0f172a"></div>' +
      '</div>';

    var q = function (s) { return box.querySelector(s); };
    function update() {
      var ea = parseFloat(q('[data-ia]').value), eb = parseFloat(q('[data-ib]').value), ec = parseFloat(q('[data-ic]').value);
      var pa = parseInt(q('[data-qa]').value, 10), pb = parseInt(q('[data-qb]').value, 10), pc = parseInt(q('[data-qc]').value, 10);
      q('[data-ea]').textContent = ea; q('[data-eb]').textContent = eb; q('[data-ec]').textContent = ec;
      q('[data-pa]').textContent = pa; q('[data-pb]').textContent = pb; q('[data-pc]').textContent = pc;
      var ca = pa * ea, cb = pb * eb, cc = pc * ec, tot = Math.max(0.01, ca + cb + cc);
      q('[data-bar]').innerHTML =
        '<div style="width:' + (ca / tot * 100) + '%;background:#2563eb" title="A"></div>' +
        '<div style="width:' + (cb / tot * 100) + '%;background:#16a34a" title="B"></div>' +
        '<div style="width:' + (cc / tot * 100) + '%;background:#dc2626" title="C"></div>';
      q('[data-out]').innerHTML = (hi ? 'अधिकतम % त्रुटि ΔZ/Z = ' : 'Max % Error ΔZ/Z = ') + '<span style="color:#1d4ed8">' + (ca + cb + cc).toFixed(2) + '%</span> &nbsp;(A: ' + ca.toFixed(1) + '% + B: ' + cb.toFixed(1) + '% + C: ' + cc.toFixed(1) + '%)';
    }
    box.querySelectorAll('input').forEach(function (inp) { inp.addEventListener('input', update); });
    update();
  }


  function renderKinGraphs(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff">' +
        '<canvas width="640" height="270" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
            '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>u (m/s):</span><input data-u type="range" min="-10" max="15" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
            '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>a (m/s²):</span><input data-a type="range" min="-6" max="6" step="0.5" value="2" style="flex:1;accent-color:#16a34a"></label>' +
            '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>t (s):</span><input data-t type="range" min="1" max="8" step="0.5" value="5" style="flex:1;accent-color:#d97706"></label>' +
          '</div>' +
          '<div data-out style="font-size:12px;color:#0f172a"></div>' +
        '</div>' +
      '</div>';

    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var u = parseFloat(q('[data-u]').value), a = parseFloat(q('[data-a]').value), T = parseFloat(q('[data-t]').value);
      var v = u + a * T, s = u * T + 0.5 * a * T * T;
      q('[data-out]').innerHTML = '<b>u</b>=' + u + ' m/s · <b>a</b>=' + a + ' m/s² · <b>t</b>=' + T + ' s &nbsp;|&nbsp; <b style="color:#2563eb">v = ' + v.toFixed(1) + ' m/s</b> &nbsp;|&nbsp; <b style="color:#16a34a">s = ' + s.toFixed(1) + ' m</b>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);

      // Left: v-t graph (Area = s)
      var lx = 55, ly = 145, lw = 235;
      g.strokeStyle = '#64748b'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + lw, ly); g.moveTo(lx, 30); g.lineTo(lx, 245); g.stroke();
      var sx1 = function (t) { return lx + (t / 8) * 220; };
      var sy1 = function (vel) { return ly - vel * 2.2; };
      g.fillStyle = 'rgba(22, 163, 74, 0.22)';
      g.beginPath(); g.moveTo(sx1(0), ly); g.lineTo(sx1(0), sy1(u)); g.lineTo(sx1(T), sy1(v)); g.lineTo(sx1(T), ly); g.closePath(); g.fill();
      g.strokeStyle = '#16a34a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(sx1(0), sy1(u)); g.lineTo(sx1(T), sy1(v)); g.stroke();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('v–t (' + (hi ? 'क्षेत्रफल = s' : 'Area = s') + ')', lx + 40, 22);

      // Right: x-t parabola
      var rx = 365, ry = 185;
      g.strokeStyle = '#64748b'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + 240, ry); g.moveTo(rx, 30); g.lineTo(rx, 245); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var t = 0; t <= T; t += 0.1) {
        var px = rx + (t / 8) * 220, py = Math.max(25, Math.min(245, ry - (u * t + 0.5 * a * t * t) * 0.7));
        if (t === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#0f172a';
      g.fillText('x–t (' + (hi ? 'ढाल = v' : 'Slope = v') + ')', rx + 40, 22);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  function renderRelMotion1D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="150" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>v_A (m/s):</span><input data-va type="range" min="-20" max="30" step="2" value="20" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>v_B (m/s):</span><input data-vb type="range" min="-20" max="30" step="2" value="10" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';

    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var va = parseFloat(q('[data-va]').value), vb = parseFloat(q('[data-vb]').value), vab = va - vb;
      var tMeet = vab > 0 ? (100 / vab).toFixed(2) + ' s' : (hi ? 'कभी नहीं पकड़ेगा' : 'Never catches up');
      q('[data-out]').innerHTML = '<b>v_AB = v_A − v_B</b> = <span style="color:#1d4ed8">' + vab + ' m/s</span> &nbsp;|&nbsp; ' + (hi ? '100 m अंतर पार करने का समय: ' : 'Time to close 100 m gap: ') + '<span style="color:#16a34a">' + tMeet + '</span>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#94a3b8'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(30, 105); g.lineTo(610, 105); g.stroke();
      // Car A
      g.fillStyle = '#2563eb'; g.fillRect(80, 70, 68, 28);
      g.fillStyle = '#fff'; g.font = 'bold 12px system-ui'; g.fillText('A: ' + va + ' m/s', 86, 89);
      // Car B
      g.fillStyle = '#d97706'; g.fillRect(360, 70, 68, 28);
      g.fillStyle = '#fff'; g.fillText('B: ' + vb + ' m/s', 366, 89);
      // Gap
      g.fillStyle = '#0f172a'; g.fillText('← d = 100 m →', 210, 52);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 10. PART 4: Vector Addition, Dot & Cross Product Simulator
  function renderVecAdd(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="230" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>|A|:</span><input data-a type="range" min="1" max="10" step="0.5" value="6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>|B|:</span><input data-b type="range" min="1" max="10" step="0.5" value="5" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="0" max="180" step="5" value="60" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function arrow(g, x1, y1, x2, y2, col, lw) {
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      var ang = Math.atan2(y2 - y1, x2 - x1), hl = 9;
      g.beginPath(); g.moveTo(x2, y2);
      g.lineTo(x2 - hl * Math.cos(ang - 0.4), y2 - hl * Math.sin(ang - 0.4));
      g.lineTo(x2 - hl * Math.cos(ang + 0.4), y2 - hl * Math.sin(ang + 0.4));
      g.closePath(); g.fill();
    }
    function draw() {
      var A = parseFloat(q('[data-a]').value), B = parseFloat(q('[data-b]').value), th = parseFloat(q('[data-th]').value);
      var rad = th * Math.PI / 180;
      var rx = A + B * Math.cos(rad), ry = B * Math.sin(rad);
      var R = Math.hypot(rx, ry);
      var alpha = Math.atan2(ry, rx) * 180 / Math.PI;
      var dot = A * B * Math.cos(rad), cross = A * B * Math.sin(rad);
      q('[data-out]').innerHTML =
        '<b>|R|</b> = <span style="color:#dc2626">' + R.toFixed(2) + '</span> (α = ' + alpha.toFixed(1) + '°) &nbsp;|&nbsp; ' +
        '<b>A·B</b> = ' + dot.toFixed(2) + ' &nbsp;|&nbsp; <b>|A×B|</b> = ' + cross.toFixed(2);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 250, oy = 185, sc = 17;
      g.strokeStyle = '#e2e8f0'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(30, oy); g.lineTo(610, oy); g.moveTo(ox, 20); g.lineTo(ox, 215); g.stroke();
      var ax = ox + A * sc, ay = oy;
      var bx = ox + B * Math.cos(rad) * sc, by = oy - B * Math.sin(rad) * sc;
      var rpx = ox + rx * sc, rpy = oy - ry * sc;
      g.setLineDash([5, 4]); g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(rpx, rpy); g.lineTo(bx, by); g.stroke();
      g.setLineDash([]);
      arrow(g, ox, oy, ax, ay, '#2563eb', 3);
      arrow(g, ox, oy, bx, by, '#16a34a', 3);
      arrow(g, ox, oy, rpx, rpy, '#dc2626', 3.5);
      g.font = 'bold 12px system-ui';
      g.fillStyle = '#2563eb'; g.fillText('A = ' + A, (ox + ax) / 2 - 12, oy + 16);
      g.fillStyle = '#16a34a'; g.fillText('B = ' + B, bx - 10, by - 10);
      g.fillStyle = '#dc2626'; g.fillText('R = ' + R.toFixed(2), rpx + 8, rpy - 6);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 11. PART 4: Oblique Projectile Motion Simulator
  function renderProj2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="230" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>u (m/s):</span><input data-u type="range" min="10" max="50" step="2" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="10" max="85" step="1" value="45" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var u = parseFloat(q('[data-u]').value), th = parseFloat(q('[data-th]').value), gAcc = 10;
      var rad = th * Math.PI / 180;
      var T = 2 * u * Math.sin(rad) / gAcc;
      var H = (u * u * Math.sin(rad) * Math.sin(rad)) / (2 * gAcc);
      var R = (u * u * Math.sin(2 * rad)) / gAcc;
      q('[data-out]').innerHTML =
        '<b>T</b> = ' + T.toFixed(2) + ' s &nbsp;|&nbsp; <b>H_max</b> = <span style="color:#dc2626">' + H.toFixed(1) + ' m</span> &nbsp;|&nbsp; ' +
        '<b>Range R</b> = <span style="color:#2563eb">' + R.toFixed(1) + ' m</span> &nbsp;|&nbsp; ' +
        (hi ? 'समान परास कोण: ' : 'Same-R angle: ') + (90 - th) + '°';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 50, oy = 195, maxX = 260, maxY = 135;
      var scX = (w - 90) / maxX, scY = (oy - 25) / maxY;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var i = 0; i <= 80; i++) {
        var x = (R * i) / 80;
        var y = x * Math.tan(rad) - (gAcc * x * x) / (2 * u * u * Math.cos(rad) * Math.cos(rad));
        var px = ox + x * scX, py = oy - y * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      // Peak marker
      var hx = ox + (R / 2) * scX, hy = oy - H * scY;
      g.setLineDash([4, 4]); g.strokeStyle = '#dc2626'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(hx, oy); g.lineTo(hx, hy); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(hx, hy, 5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui';
      g.fillText('H = ' + H.toFixed(1) + ' m', hx + 8, hy + 4);
      g.fillStyle = '#0f172a'; g.fillText('R = ' + R.toFixed(1) + ' m', ox + R * scX - 35, oy + 18);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 12. PART 4: River-Boat 2D Relative Velocity Simulator
  function renderRiverBoat(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="210" style="width:100%;height:auto;display:block;background:#eff6ff;border-radius:10px;border:1px solid #bfdbfe"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v_boat (m/s):</span><input data-vb type="range" min="2" max="12" step="0.5" value="5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v_river (m/s):</span><input data-vr type="range" min="0" max="10" step="0.5" value="3" style="flex:1;accent-color:#0891b2"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>θ_up (°):</span><input data-th type="range" min="15" max="150" step="5" value="90" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var vb = parseFloat(q('[data-vb]').value), vr = parseFloat(q('[data-vr]').value), th = parseFloat(q('[data-th]').value);
      var rad = th * Math.PI / 180, d = 100;
      var vy = vb * Math.sin(rad), vx = vr - vb * Math.cos(rad);
      var t = d / vy, drift = vx * t;
      q('[data-out]').innerHTML =
        '<b>t_cross (d=100m)</b> = <span style="color:#16a34a">' + t.toFixed(1) + ' s</span> &nbsp;|&nbsp; ' +
        '<b>Drift x</b> = <span style="color:#dc2626">' + drift.toFixed(1) + ' m</span> &nbsp;|&nbsp; ' +
        (Math.abs(drift) < 2 ? (hi ? 'लघुत्तम पथ!' : 'Shortest Path!') : (th === 90 ? (hi ? 'न्यूनतम समय!' : 'Shortest Time!') : ''));
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.fillStyle = '#cbd5e1'; g.fillRect(0, 0, w, 24); g.fillRect(0, h - 24, w, 24);
      var sx = 240, sy = h - 24, sc = 13;
      // v_boat vector
      var bx = sx - vb * Math.cos(rad) * sc, by = sy - vb * Math.sin(rad) * sc;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(bx, by); g.stroke();
      // v_river vector from tip
      g.strokeStyle = '#0891b2'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + vr * sc, by); g.stroke();
      // Resultant path to opposite bank
      var endX = sx + drift * 0.9;
      g.strokeStyle = '#dc2626'; g.lineWidth = 2.5; g.setLineDash([6, 4]);
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(Math.max(40, Math.min(w - 40, endX)), 24); g.stroke();
      g.setLineDash([]);
      g.font = 'bold 12px system-ui';
      g.fillStyle = '#2563eb'; g.fillText('v_b=' + vb, bx - 35, by + 16);
      g.fillStyle = '#0891b2'; g.fillText('v_r=' + vr, bx + 4, by - 8);
      g.fillStyle = '#dc2626'; g.fillText('v_net', (sx + Math.max(40, Math.min(w - 40, endX))) / 2 + 8, h / 2);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 13. PART 4: Circular Motion (a_c and a_t) Simulator
  function renderCirc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="220" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v (m/s):</span><input data-v type="range" min="2" max="20" step="1" value="10" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>r (m):</span><input data-r type="range" min="1" max="10" step="0.5" value="5" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>a_t (m/s²):</span><input data-at type="range" min="0" max="20" step="1" value="10" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var v = parseFloat(q('[data-v]').value), r = parseFloat(q('[data-r]').value), at = parseFloat(q('[data-at]').value);
      var ac = (v * v) / r, anet = Math.hypot(ac, at), omega = v / r;
      q('[data-out]').innerHTML =
        '<b>ω</b> = ' + omega.toFixed(2) + ' rad/s &nbsp;|&nbsp; <b>a_c = v²/r</b> = <span style="color:#2563eb">' + ac.toFixed(1) + ' m/s²</span> &nbsp;|&nbsp; ' +
        '<b>a_t</b> = <span style="color:#d97706">' + at + ' m/s²</span> &nbsp;|&nbsp; <b>a_net</b> = <span style="color:#dc2626">' + anet.toFixed(2) + ' m/s²</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 250, cy = 110, radPx = 50 + r * 3.5;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(cx, cy, radPx, 0, Math.PI * 2); g.stroke();
      // Particle at top-right (315 deg) -> (cx + radPx, cy)
      var px = cx + radPx, py = cy;
      g.fillStyle = '#0f172a'; g.beginPath(); g.arc(px, py, 6, 0, Math.PI * 2); g.fill();
      // a_c inward (-x)
      var acLen = Math.min(85, 18 + ac * 1.4), atLen = Math.min(75, at * 2.5);
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(px, py); g.lineTo(px - acLen, py); g.stroke();
      // a_t upward (-y)
      if (at > 0) {
        g.strokeStyle = '#d97706'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - atLen); g.stroke();
      }
      // a_net
      g.strokeStyle = '#dc2626'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(px, py); g.lineTo(px - acLen, py - atLen); g.stroke();
      g.font = 'bold 12px system-ui';
      g.fillStyle = '#2563eb'; g.fillText('a_c', px - acLen - 22, py + 15);
      g.fillStyle = '#d97706'; g.fillText('a_t', px + 8, py - atLen);
      g.fillStyle = '#dc2626'; g.fillText('a_net', px - acLen - 35, py - atLen - 6);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 14. PART 5: Atwood Machine & Pulley Simulator
  function renderAtwood2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="220" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>m₁ (kg):</span><input data-m1 type="range" min="1" max="15" step="1" value="6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>m₂ (kg):</span><input data-m2 type="range" min="1" max="15" step="1" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var m1 = parseFloat(q('[data-m1]').value), m2 = parseFloat(q('[data-m2]').value), gAcc = 10;
      var a = ((m1 - m2) / (m1 + m2)) * gAcc;
      var T = (2 * m1 * m2 * gAcc) / (m1 + m2);
      q('[data-out]').innerHTML =
        '<b>a</b> = <span style="color:#dc2626">' + Math.abs(a).toFixed(2) + ' m/s²</span> (' + (m1 > m2 ? 'm₁ ↓' : m1 < m2 ? 'm₂ ↓' : 'Equilibrium') + ') &nbsp;|&nbsp; ' +
        '<b>T</b> = <span style="color:#2563eb">' + T.toFixed(1) + ' N</span> &nbsp;|&nbsp; ' +
        '<b>Pulley Load 2T</b> = ' + (2 * T).toFixed(1) + ' N';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var px = 320, py = 46, r = 24;
      g.strokeStyle = '#475569'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(px, 10); g.lineTo(px, py); g.stroke();
      g.fillStyle = '#e2e8f0'; g.strokeStyle = '#334155'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(px, py, r, 0, Math.PI * 2); g.fill(); g.stroke();
      var y1 = 120 + (m1 - m2) * 3, y2 = 120 - (m1 - m2) * 3;
      g.strokeStyle = '#64748b'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(px - r, py); g.lineTo(px - r, y1); g.moveTo(px + r, py); g.lineTo(px + r, y2); g.stroke();
      g.fillStyle = '#2563eb'; g.fillRect(px - r - 22, y1, 44, 34);
      g.fillStyle = '#16a34a'; g.fillRect(px + r - 22, y2, 44, 34);
      g.fillStyle = '#fff'; g.font = 'bold 12px system-ui';
      g.fillText(m1 + ' kg', px - r - 15, y1 + 21);
      g.fillText(m2 + ' kg', px + r - 15, y2 + 21);
      g.fillStyle = '#dc2626';
      g.fillText('T=' + T.toFixed(0) + 'N', px - r - 68, (py + y1) / 2);
      g.fillText('T=' + T.toFixed(0) + 'N', px + r + 10, (py + y2) / 2);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 15. PART 5: Friction vs Applied Force Simulator
  function renderFriction2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="210" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>m (kg):</span><input data-m type="range" min="2" max="20" step="1" value="10" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>μ_s:</span><input data-ms type="range" min="0.1" max="0.9" step="0.05" value="0.5" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>F_app (N):</span><input data-f type="range" min="0" max="140" step="2" value="40" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var m = parseFloat(q('[data-m]').value), ms = parseFloat(q('[data-ms]').value), F = parseFloat(q('[data-f]').value);
      var mk = Math.max(0.05, +(ms * 0.8).toFixed(2)), N = m * 10, fMax = ms * N, fk = mk * N;
      var moving = F > fMax, f = moving ? fk : F, a = moving ? (F - fk) / m : 0;
      q('[data-out]').innerHTML =
        '<b>f_max = μ_s N</b> = ' + fMax.toFixed(1) + ' N &nbsp;|&nbsp; ' +
        '<b>' + (moving ? (hi ? 'गतिज घर्षण f_k' : 'Kinetic f_k') : (hi ? 'स्थैतिक घर्षण f_s' : 'Static f_s')) + '</b> = <span style="color:#dc2626">' + f.toFixed(1) + ' N</span> &nbsp;|&nbsp; ' +
        '<b>a</b> = <span style="color:#2563eb">' + a.toFixed(2) + ' m/s²</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, oy = 175, scX = 3.6, scY = 1.1;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(ox, 20); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      // Graph line
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + fMax * scX, oy - fMax * scY);
      g.lineTo(ox + fMax * scX, oy - fk * scY); g.lineTo(ox + 140 * scX, oy - fk * scY); g.stroke();
      // Current point
      var cx = ox + F * scX, cy = oy - f * scY;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('f_max=' + fMax.toFixed(0) + 'N', ox + fMax * scX - 30, oy - fMax * scY - 10);
      g.fillText('f_k=' + fk.toFixed(0) + 'N', ox + 115 * scX, oy - fk * scY - 8);
      g.fillText('F_app (N) →', w - 110, oy + 20);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 16. PART 5: Rough Inclined Plane & Angle of Repose Simulator
  function renderIncline2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="220" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="5" max="60" step="1" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>μ_s:</span><input data-ms type="range" min="0.1" max="0.9" step="0.05" value="0.4" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value), ms = parseFloat(q('[data-ms]').value), gAcc = 10;
      var rad = th * Math.PI / 180, mk = ms * 0.8, thRep = Math.atan(ms) * 180 / Math.PI;
      var slides = Math.tan(rad) > ms;
      var a = slides ? gAcc * (Math.sin(rad) - mk * Math.cos(rad)) : 0;
      q('[data-out]').innerHTML =
        '<b>θ_repose = tan⁻¹(μ_s)</b> = ' + thRep.toFixed(1) + '° &nbsp;|&nbsp; ' +
        (slides ? '<span style="color:#dc2626">' + (hi ? 'फिसलता है! a = ' : 'Slides down! a = ') + a.toFixed(2) + ' m/s²</span>'
                : '<span style="color:#16a34a">' + (hi ? 'स्थिर है (a = 0)' : 'At rest (a = 0)') + '</span>');
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var bx = 460, by = 190, L = 240;
      var tx = bx - L * Math.cos(rad), ty = by - L * Math.sin(rad);
      g.fillStyle = '#e2e8f0'; g.strokeStyle = '#475569'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(tx, by); g.lineTo(tx, ty); g.closePath(); g.fill(); g.stroke();
      // Block at midpoint
      var mx = (bx + tx) / 2, my = (by + ty) / 2;
      g.save(); g.translate(mx, my); g.rotate(rad);
      g.fillStyle = '#2563eb'; g.fillRect(-18, -28, 36, 28);
      g.restore();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('θ = ' + th + '°', bx - 70, by - 8);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 17. PART 5: Banked Circular Road Simulator
  function renderBanked2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="0" max="35" step="1" value="15" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R (m):</span><input data-r type="range" min="20" max="200" step="10" value="80" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>μ_s:</span><input data-ms type="range" min="0" max="0.6" step="0.05" value="0.2" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value), R = parseFloat(q('[data-r]').value), ms = parseFloat(q('[data-ms]').value), gAcc = 10;
      var rad = th * Math.PI / 180, t = Math.tan(rad);
      var v0 = Math.sqrt(R * gAcc * t);
      var vmax = Math.sqrt(R * gAcc * ((ms + t) / (1 - ms * t)));
      var vmin = t > ms ? Math.sqrt(R * gAcc * ((t - ms) / (1 + ms * t))) : 0;
      q('[data-out]').innerHTML =
        '<b>v_ideal (f=0)</b> = <span style="color:#2563eb">' + v0.toFixed(1) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>v_max</b> = <span style="color:#dc2626">' + vmax.toFixed(1) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>v_min</b> = ' + vmin.toFixed(1) + ' m/s';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var bx = 180, by = 165, L = 280;
      var tx = bx + L * Math.cos(rad), ty = by - L * Math.sin(rad);
      g.fillStyle = '#e2e8f0'; g.strokeStyle = '#475569'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(tx, by); g.lineTo(tx, ty); g.closePath(); g.fill(); g.stroke();
      var mx = (bx + tx) / 2, my = (by + ty) / 2;
      g.save(); g.translate(mx, my); g.rotate(-rad);
      g.fillStyle = '#2563eb'; g.fillRect(-24, -22, 48, 22);
      g.restore();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('θ = ' + th + '°', bx + 55, by - 8);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 18. PART 6: Variable Force Work (Area under F-x graph)
  function renderWorkFx(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>F₀ (N):</span><input data-f0 type="range" min="10" max="80" step="5" value="20" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Slope k:</span><input data-k type="range" min="-5" max="10" step="1" value="5" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>x_max (m):</span><input data-x type="range" min="2" max="10" step="1" value="6" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="0" max="180" step="15" value="0" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var F0 = parseFloat(q('[data-f0]').value), k = parseFloat(q('[data-k]').value), xm = parseFloat(q('[data-x]').value), th = parseFloat(q('[data-th]').value);
      var F1 = F0 + k * xm, W = ((F0 + F1) / 2) * xm * Math.cos(th * Math.PI / 180);
      q('[data-out]').innerHTML =
        '<b>F(x) = ' + F0 + ' + (' + k + ')x</b> &nbsp;|&nbsp; <b>cos θ</b> = ' + Math.cos(th * Math.PI / 180).toFixed(2) + ' &nbsp;|&nbsp; ' +
        '<b>Work W</b> = <span style="color:#dc2626">' + W.toFixed(1) + ' J</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 165, scX = 48, scY = 0.85;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.fillStyle = W >= 0 ? 'rgba(37,99,235,0.22)' : 'rgba(220,38,38,0.22)';
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, oy - F0 * scY); g.lineTo(ox + xm * scX, oy - F1 * scY); g.lineTo(ox + xm * scX, oy); g.closePath(); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, oy - F0 * scY); g.lineTo(ox + xm * scX, oy - F1 * scY); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('F(0)=' + F0 + 'N', ox + 6, oy - F0 * scY - 6);
      g.fillText('F(' + xm + ')=' + F1 + 'N', ox + xm * scX - 40, oy - F1 * scY - 8);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 19. PART 6: Spring Potential & Kinetic Energy Conservation
  function renderSpringPE(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>k (N/m):</span><input data-k type="range" min="100" max="800" step="50" value="400" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>x / A:</span><input data-r type="range" min="-1" max="1" step="0.05" value="0.5" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var k = parseFloat(q('[data-k]').value), r = parseFloat(q('[data-r]').value), A = 0.5, x = r * A;
      var E = 0.5 * k * A * A, U = 0.5 * k * x * x, K = E - U;
      q('[data-out]').innerHTML =
        '<b>E_total</b> = ' + E.toFixed(1) + ' J &nbsp;|&nbsp; <b>U = ½kx²</b> = <span style="color:#2563eb">' + U.toFixed(1) + ' J</span> &nbsp;|&nbsp; ' +
        '<b>K = E − U</b> = <span style="color:#16a34a">' + K.toFixed(1) + ' J</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 175, scX = 200, scY = 120;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(80, oy); g.lineTo(560, oy); g.moveTo(ox, 20); g.lineTo(ox, oy + 10); g.stroke();
      g.strokeStyle = '#dc2626'; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(ox - scX, oy - scY); g.lineTo(ox + scX, oy - scY); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var i = -20; i <= 20; i++) {
        var u = i / 20, px = ox + u * scX, py = oy - u * u * scY;
        if (i === -20) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var cx = ox + r * scX, cy = oy - r * r * scY;
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('E = ½kA²', ox + scX + 8, oy - scY + 4);
      g.fillText('x = ' + x.toFixed(2) + ' m', cx - 25, oy + 16);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 20. PART 6: Potential Energy Curve & Equilibrium Stability
  function renderPECurve(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>Position x (m):</span><input data-x type="range" min="-2.1" max="2.1" step="0.05" value="1.4" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value);
      var U = x * x * x * x - 4 * x * x + 4;
      var F = -(4 * x * x * x - 8 * x);
      var state = Math.abs(Math.abs(x) - 1.414) < 0.08 ? (hi ? 'स्थायी संतुलन (Stable)' : 'Stable Equilibrium')
                : Math.abs(x) < 0.08 ? (hi ? 'अस्थायी संतुलन (Unstable)' : 'Unstable Equilibrium')
                : (F > 0 ? (hi ? 'बल +x की ओर' : 'Force → +x') : (hi ? 'बल −x की ओर' : 'Force → −x'));
      q('[data-out]').innerHTML =
        '<b>U(x)</b> = ' + U.toFixed(2) + ' J &nbsp;|&nbsp; <b>F = −dU/dx</b> = <span style="color:#dc2626">' + F.toFixed(2) + ' N</span> &nbsp;|&nbsp; <b>' + state + '</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 175, scX = 110, scY = 26;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(60, oy); g.lineTo(580, oy); g.moveTo(ox, 15); g.lineTo(ox, oy + 10); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var i = -42; i <= 42; i++) {
        var xi = i / 20, ui = xi * xi * xi * xi - 4 * xi * xi + 4;
        var px = ox + xi * scX, py = oy - ui * scY;
        if (i === -42) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var cx = ox + x * scX, cy = oy - U * scY;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 21. PART 6: 1D Collision (Elastic / Inelastic) Simulator
  function renderCollision1D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="160" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>m₁ (kg):</span><input data-m1 type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>m₂ (kg):</span><input data-m2 type="range" min="1" max="10" step="1" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>u₁ (m/s):</span><input data-u1 type="range" min="2" max="20" step="2" value="12" style="flex:1;accent-color:#d97706"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>e:</span><input data-e type="range" min="0" max="1" step="0.1" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var m1 = parseFloat(q('[data-m1]').value), m2 = parseFloat(q('[data-m2]').value), u1 = parseFloat(q('[data-u1]').value), e = parseFloat(q('[data-e]').value);
      var v1 = ((m1 - e * m2) * u1) / (m1 + m2);
      var v2 = ((1 + e) * m1 * u1) / (m1 + m2);
      var dK = 0.5 * ((m1 * m2) / (m1 + m2)) * u1 * u1 * (1 - e * e);
      q('[data-out]').innerHTML =
        '<b>v₁</b> = <span style="color:#2563eb">' + v1.toFixed(2) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>v₂</b> = <span style="color:#16a34a">' + v2.toFixed(2) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>ΔKE_loss</b> = <span style="color:#dc2626">' + dK.toFixed(1) + ' J</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(30, 120); g.lineTo(610, 120); g.stroke();
      g.fillStyle = '#2563eb'; g.fillRect(140, 82, 48, 36);
      g.fillStyle = '#16a34a'; g.fillRect(390, 82, 48, 36);
      g.fillStyle = '#fff'; g.font = 'bold 12px system-ui';
      g.fillText('m₁=' + m1, 146, 105); g.fillText('m₂=' + m2, 396, 105);
      g.fillStyle = '#0f172a';
      g.fillText('Before: u₁ = ' + u1 + ' m/s, u₂ = 0', 40, 35);
      g.fillText('After: v₁ = ' + v1.toFixed(1) + ' m/s →', 130, 68);
      g.fillText('v₂ = ' + v2.toFixed(1) + ' m/s →', 385, 68);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 22. PART 7: Two-Particle Center of Mass Simulator
  function renderCom2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="160" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>m₁ (kg):</span><input data-m1 type="range" min="1" max="15" step="1" value="6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>m₂ (kg):</span><input data-m2 type="range" min="1" max="15" step="1" value="3" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>d (m):</span><input data-d type="range" min="2" max="10" step="1" value="6" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var m1 = parseFloat(q('[data-m1]').value), m2 = parseFloat(q('[data-m2]').value), d = parseFloat(q('[data-d]').value);
      var r1 = (m2 * d) / (m1 + m2), r2 = d - r1;
      q('[data-out]').innerHTML =
        '<b>r₁ (from m₁)</b> = <span style="color:#dc2626">' + r1.toFixed(2) + ' m</span> &nbsp;|&nbsp; ' +
        '<b>r₂ (from m₂)</b> = ' + r2.toFixed(2) + ' m &nbsp;|&nbsp; ' +
        '<b>m₁r₁ = m₂r₂</b> = ' + (m1 * r1).toFixed(1) + ' kg·m';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var x1 = 110, x2 = 110 + d * 42, cy = 85;
      g.strokeStyle = '#64748b'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(x1, cy); g.lineTo(x2, cy); g.stroke();
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(x1, cy, 10 + m1 * 0.9, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(x2, cy, 10 + m2 * 0.9, 0, Math.PI * 2); g.fill();
      var xcm = x1 + r1 * 42;
      g.fillStyle = '#dc2626';
      g.beginPath(); g.moveTo(xcm, cy + 6); g.lineTo(xcm - 9, cy + 24); g.lineTo(xcm + 9, cy + 24); g.closePath(); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('m₁=' + m1 + 'kg', x1 - 22, cy - 26);
      g.fillText('m₂=' + m2 + 'kg', x2 - 22, cy - 26);
      g.fillStyle = '#dc2626'; g.fillText('CM', xcm - 10, cy + 40);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 23. PART 7: Torque & Lever Arm Simulator
  function renderTorque2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>r (m):</span><input data-r type="range" min="1" max="5" step="0.5" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>F (N):</span><input data-f type="range" min="5" max="50" step="5" value="20" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="0" max="180" step="10" value="60" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var r = parseFloat(q('[data-r]').value), F = parseFloat(q('[data-f]').value), th = parseFloat(q('[data-th]').value);
      var rad = th * Math.PI / 180, rPerp = r * Math.sin(rad), tau = r * F * Math.sin(rad);
      q('[data-out]').innerHTML =
        '<b>r_⊥ = r sin θ</b> = ' + rPerp.toFixed(2) + ' m &nbsp;|&nbsp; <b>Torque τ = rF sin θ</b> = <span style="color:#dc2626">' + tau.toFixed(1) + ' N·m</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 180, oy = 120, px = ox + r * 55;
      g.strokeStyle = '#334155'; g.lineWidth = 6;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(px, oy); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox, oy, 6, 0, Math.PI * 2); g.fill();
      var fx = px + F * 1.8 * Math.cos(rad), fy = oy - F * 1.8 * Math.sin(rad);
      g.strokeStyle = '#16a34a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(px, oy); g.lineTo(fx, fy); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Pivot O', ox - 20, oy + 22);
      g.fillStyle = '#16a34a'; g.fillText('F = ' + F + ' N (θ=' + th + '°)', fx - 20, fy - 8);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 24. PART 7: Moment of Inertia & Parallel Axis Theorem Simulator
  function renderMoi2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>M (kg):</span><input data-m type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R (m):</span><input data-r type="range" min="0.5" max="3" step="0.5" value="1" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Offset d (m):</span><input data-d type="range" min="0" max="3" step="0.5" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var M = parseFloat(q('[data-m]').value), R = parseFloat(q('[data-r]').value), d = parseFloat(q('[data-d]').value);
      var bodies = [
        ['Solid Sphere (2/5 MR²)', 0.4, '#2563eb'],
        ['Disc (1/2 MR²)', 0.5, '#16a34a'],
        ['Hollow Sphere (2/3 MR²)', 0.667, '#d97706'],
        ['Ring (1 MR²)', 1.0, '#dc2626']
      ];
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var maxI = M * (R * R + d * d) * 1.05;
      g.font = 'bold 12px system-ui';
      bodies.forEach(function (b, idx) {
        var Icm = b[1] * M * R * R, Itot = Icm + M * d * d;
        var y = 24 + idx * 36, barW = (Itot / maxI) * 280;
        g.fillStyle = '#0f172a'; g.fillText(b[0], 20, y + 16);
        g.fillStyle = b[2]; g.fillRect(210, y + 2, barW, 20);
        g.fillStyle = '#0f172a'; g.fillText('I = ' + Itot.toFixed(2) + ' kg·m²', 218 + barW, y + 16);
      });
      q('[data-out]').innerHTML = '<b>Parallel Axis Theorem:</b> I = I_cm + Md² &nbsp;|&nbsp; <b>Md²</b> = ' + (M * d * d).toFixed(2) + ' kg·m²';
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 25. PART 7: Rolling Race on Inclined Plane Simulator
  function renderRollingRace(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="10" max="45" step="1" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>μ_s:</span><input data-ms type="range" min="0.05" max="0.6" step="0.05" value="0.25" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value), ms = parseFloat(q('[data-ms]').value), gAcc = 10;
      var rad = th * Math.PI / 180, tanTh = Math.tan(rad);
      var racers = [
        ['1. Solid Sphere (k²/R²=2/5)', 0.4, '#16a34a'],
        ['2. Disc / Cylinder (1/2)', 0.5, '#2563eb'],
        ['3. Hollow Sphere (2/3)', 0.667, '#d97706'],
        ['4. Ring / Hollow Cyl (1)', 1.0, '#dc2626']
      ];
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.font = 'bold 12px system-ui';
      racers.forEach(function (r, idx) {
        var a = (gAcc * Math.sin(rad)) / (1 + r[1]);
        var muReq = tanTh / (1 + 1 / r[1]);
        var pure = muReq <= ms;
        var y = 22 + idx * 38, barW = (a / gAcc) * 290;
        g.fillStyle = '#0f172a'; g.fillText(r[0], 18, y + 17);
        g.fillStyle = r[2]; g.fillRect(225, y + 3, barW, 20);
        g.fillStyle = pure ? '#15803d' : '#b91c1c';
        g.fillText('a=' + a.toFixed(2) + ' m/s² (' + (pure ? (hi ? 'शुद्ध लुढ़कन' : 'Pure Roll') : (hi ? 'फिसलेगा' : 'Slips')) + ')', 232 + barW, y + 17);
      });
      q('[data-out]').innerHTML = '<b>a = g sin θ / (1 + K²/R²)</b> &nbsp;|&nbsp; <b>Winner:</b> Solid Sphere (smallest K²/R² = 2/5)';
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 26. PART 8: Variation of g with Depth & Altitude
  function renderGravGVar(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>r / R_E:</span><input data-r type="range" min="0" max="3" step="0.05" value="1" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var r = parseFloat(q('[data-r]').value), gSurf = 9.8;
      var gVal = r <= 1 ? gSurf * r : gSurf / (r * r);
      var region = r < 1 ? (hi ? 'पृथ्वी के भीतर (g ∝ r)' : 'Inside Earth (g ∝ r)') : (r === 1 ? (hi ? 'पृथ्वी की सतह (अधिकतम)' : 'Surface (Maximum g)') : (hi ? 'ऊँचाई पर (g ∝ 1/r²)' : 'Above Surface (g ∝ 1/r²)'));
      q('[data-out]').innerHTML = '<b>r = ' + r.toFixed(2) + ' R_E</b> &nbsp;|&nbsp; <b>g(r)</b> = <span style="color:#dc2626">' + gVal.toFixed(2) + ' m/s²</span> &nbsp;|&nbsp; ' + region;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 160, scX = 170, scY = 125;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + scX, oy - scY);
      for (var i = 20; i <= 60; i++) {
        var ri = i / 20, gi = 1 / (ri * ri);
        g.lineTo(ox + ri * scX, oy - gi * scY);
      }
      g.stroke();
      var cx = ox + r * scX, cy = oy - (gVal / gSurf) * scY;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('R_E (Surface)', ox + scX - 30, oy + 16);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 27. PART 8: Gravitational Potential (Solid Sphere vs Shell)
  function renderGravPot(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>r / R:</span><input data-r type="range" min="0" max="2.5" step="0.05" value="0.5" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var r = parseFloat(q('[data-r]').value);
      var vSolid = r <= 1 ? -0.5 * (3 - r * r) : -1 / r;
      var vShell = r <= 1 ? -1 : -1 / r;
      q('[data-out]').innerHTML =
        '<b>r/R = ' + r.toFixed(2) + '</b> &nbsp;|&nbsp; ' +
        '<span style="color:#2563eb"><b>V_solid</b> = ' + vSolid.toFixed(2) + ' (GM/R)</span> &nbsp;|&nbsp; ' +
        '<span style="color:#16a34a"><b>V_shell</b> = ' + vShell.toFixed(2) + ' (GM/R)</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 24, scX = 200, scY = 92;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 10); g.lineTo(ox, 175); g.moveTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      // Solid sphere
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var i = 0; i <= 50; i++) {
        var ri = i / 20, vs = ri <= 1 ? -0.5 * (3 - ri * ri) : -1 / ri;
        var px = ox + ri * scX, py = oy - vs * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      // Shell
      g.strokeStyle = '#16a34a'; g.lineWidth = 2.5; g.setLineDash([6, 4]); g.beginPath();
      g.moveTo(ox, oy + scY); g.lineTo(ox + scX, oy + scY); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + r * scX, oy - vSolid * scY, 5.5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('V=0', ox - 28, oy + 4);
      g.fillText('−1.5 GM/R (Center)', ox + 6, oy + 1.5 * scY + 12);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 28. PART 8: Satellite Orbital Velocity, Escape Speed & Energy
  function renderOrbit2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>Orbit r / R_E:</span><input data-r type="range" min="1.05" max="6.6" step="0.15" value="1.5" style="flex:1;accent-color:#38bdf8"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var rRatio = parseFloat(q('[data-r]').value);
      var vo = 7.91 / Math.sqrt(rRatio), ve = vo * Math.SQRT2, T = 84.6 * Math.pow(rRatio, 1.5);
      q('[data-out]').innerHTML =
        '<b>r = ' + rRatio.toFixed(2) + ' R_E</b> &nbsp;|&nbsp; ' +
        '<b>v_o</b> = <span style="color:#0284c7">' + vo.toFixed(2) + ' km/s</span> &nbsp;|&nbsp; ' +
        '<b>v_esc</b> = <span style="color:#dc2626">' + ve.toFixed(2) + ' km/s</span> &nbsp;|&nbsp; ' +
        '<b>T</b> = ' + (T > 120 ? (T / 60).toFixed(1) + ' hr' : T.toFixed(0) + ' min');
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 320, cy = 95, re = 18, ro = re + (rRatio - 1) * 12;
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(cx, cy, re, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(56,189,248,0.65)'; g.lineWidth = 2; g.setLineDash([5, 4]);
      g.beginPath(); g.arc(cx, cy, ro, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#facc15'; g.beginPath(); g.arc(cx + ro, cy, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#e2e8f0';
      g.fillText('Earth (R_E)', cx - 32, cy + re + 16);
      g.fillStyle = '#facc15'; g.fillText('Satellite', cx + ro + 10, cy + 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 29. PART 8: Kepler Elliptical Orbit & Areal Velocity
  function renderKepler2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Eccentricity e:</span><input data-e type="range" min="0" max="0.75" step="0.05" value="0.5" style="flex:1;accent-color:#facc15"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Angle θ (°):</span><input data-th type="range" min="0" max="360" step="10" value="45" style="flex:1;accent-color:#38bdf8"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var e = parseFloat(q('[data-e]').value), th = parseFloat(q('[data-th]').value);
      var rad = th * Math.PI / 180, rp = 1 - e, ra = 1 + e;
      var r = (1 - e * e) / (1 + e * Math.cos(rad));
      var vRatio = (1 - e) / r; // v / v_perihelion by L = m r v_perp
      q('[data-out]').innerHTML =
        '<b>r_p / r_a</b> = ' + (rp / ra).toFixed(2) + ' &nbsp;|&nbsp; ' +
        '<b>v_max / v_min = (1+e)/(1−e)</b> = <span style="color:#dc2626">' + (ra / rp).toFixed(2) + '</span> &nbsp;|&nbsp; ' +
        '<b>L = mvr_⊥ = const</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 320, cy = 95, aPx = 150, bPx = aPx * Math.sqrt(1 - e * e), sunX = cx + aPx * e;
      g.strokeStyle = '#38bdf8'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(cx, cy, aPx, bPx, 0, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#facc15'; g.beginPath(); g.arc(sunX, cy, 11, 0, Math.PI * 2); g.fill();
      var px = sunX + r * aPx * Math.cos(rad), py = cy - r * aPx * Math.sin(rad);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.moveTo(sunX, cy); g.lineTo(px, py); g.stroke();
      g.fillStyle = '#4ade80'; g.beginPath(); g.arc(px, py, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#e2e8f0';
      g.fillText('Sun (Focus)', sunX - 28, cy + 24);
      g.fillStyle = '#4ade80'; g.fillText('v/v_p=' + vRatio.toFixed(2), px + 8, py - 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 30. PART 9: Stress-Strain & Wire Extension Simulator
  function renderStressStrain2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Load F (kN):</span><input data-f type="range" min="1" max="20" step="1" value="8" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Length L (m):</span><input data-l type="range" min="1" max="5" step="0.5" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Radius r (mm):</span><input data-r type="range" min="1" max="4" step="0.5" value="2" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var F = parseFloat(q('[data-f]').value) * 1e3, L = parseFloat(q('[data-l]').value), r = parseFloat(q('[data-r]').value) * 1e-3;
      var Y = 2e11, A = Math.PI * r * r, stress = F / A, strain = stress / Y, dL = strain * L * 1e3, u = 0.5 * stress * strain;
      q('[data-out]').innerHTML = '<b>Stress σ</b> = ' + (stress / 1e6).toFixed(1) + ' MPa &nbsp;|&nbsp; <b>ΔL</b> = <span style="color:#dc2626">' + dL.toFixed(2) + ' mm</span> &nbsp;|&nbsp; <b>Energy Density</b> = ' + (u / 1e3).toFixed(1) + ' kJ/m³';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 150;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + 260, oy - 110);
      g.quadraticCurveTo(ox + 360, oy - 125, ox + 460, oy - 95); g.stroke();
      var px = ox + Math.min(260, (stress / 1.5e9) * 260), py = oy - Math.min(110, (stress / 1.5e9) * 110);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(px, py, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Hooke Region (Slope = Y)', ox + 65, oy - 70);
      g.fillText('Strain →', w - 90, oy + 16);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 31. PART 10: Bernoulli & Continuity Venturi Simulator
  function renderBernoulli2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#eff6ff;border-radius:10px;border:1px solid #bfdbfe"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Area Ratio A₁/A₂:</span><input data-ar type="range" min="1.2" max="4" step="0.2" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v₁ (m/s):</span><input data-v1 type="range" min="1" max="8" step="0.5" value="3" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var ar = parseFloat(q('[data-ar]').value), v1 = parseFloat(q('[data-v1]').value), v2 = v1 * ar;
      var dP = 0.5 * 1000 * (v2 * v2 - v1 * v1);
      q('[data-out]').innerHTML = '<b>v₂ = (A₁/A₂)v₁</b> = <span style="color:#2563eb">' + v2.toFixed(1) + ' m/s</span> &nbsp;|&nbsp; <b>ΔP = ½ρ(v₂² − v₁²)</b> = <span style="color:#dc2626">' + (dP / 1e3).toFixed(2) + ' kPa</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cy = 95, r1 = 44, r2 = r1 / Math.sqrt(ar);
      g.fillStyle = '#38bdf8';
      g.beginPath(); g.moveTo(60, cy - r1); g.lineTo(220, cy - r1); g.lineTo(290, cy - r2); g.lineTo(350, cy - r2); g.lineTo(420, cy - r1); g.lineTo(580, cy - r1);
      g.lineTo(580, cy + r1); g.lineTo(420, cy + r1); g.lineTo(350, cy + r2); g.lineTo(290, cy + r2); g.lineTo(220, cy + r1); g.lineTo(60, cy + r1); g.closePath(); g.fill();
      g.strokeStyle = '#0369a1'; g.lineWidth = 2.5; g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('v₁=' + v1 + ' m/s (High P)', 90, cy + 4);
      g.fillText('v₂=' + v2.toFixed(1) + ' m/s (Low P)', 265, cy - r2 - 10);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 32. PART 11: Composite Slab Conduction Simulator
  function renderThermalCond2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>T₁ (°C):</span><input data-t1 type="range" min="60" max="200" step="10" value="100" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>k₁ / k₂:</span><input data-kr type="range" min="0.5" max="4" step="0.5" value="2" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var T1 = parseFloat(q('[data-t1]').value), T2 = 0, kr = parseFloat(q('[data-kr]').value);
      var Tj = (kr * T1 + T2) / (kr + 1);
      q('[data-out]').innerHTML = '<b>Junction Temp T_J</b> = <span style="color:#dc2626">' + Tj.toFixed(1) + ' °C</span> &nbsp;|&nbsp; <b>k_eq (series, equal L)</b> = ' + ((2 * kr) / (kr + 1)).toFixed(2) + ' k₂';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.fillStyle = '#fecaca'; g.fillRect(140, 35, 180, 95);
      g.fillStyle = '#bfdbfe'; g.fillRect(320, 35, 180, 95);
      g.strokeStyle = '#334155'; g.lineWidth = 2; g.strokeRect(140, 35, 360, 95);
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('T₁=' + T1 + '°C', 85, 86);
      g.fillText('T_J=' + Tj.toFixed(1) + '°C', 292, 26);
      g.fillText('T₂=0°C', 512, 86);
      g.fillText('Slab 1 (k₁=' + kr + 'k₂)', 185, 88);
      g.fillText('Slab 2 (k₂)', 375, 88);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 33. PART 12: P-V Diagram (Isothermal vs Adiabatic) Simulator
  function renderPVThermo2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>V₂ / V₁:</span><input data-vr type="range" min="1.5" max="4" step="0.25" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>γ (Cp/Cv):</span><input data-g type="range" min="1.3" max="1.67" step="0.07" value="1.4" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var vr = parseFloat(q('[data-vr]').value), gm = parseFloat(q('[data-g]').value);
      var wIso = Math.log(vr), wAdi = (1 - Math.pow(vr, 1 - gm)) / (gm - 1);
      q('[data-out]').innerHTML = '<b>W_isobaric</b> = ' + (vr - 1).toFixed(2) + ' P₁V₁ &nbsp;|&nbsp; <span style="color:#2563eb"><b>W_iso</b> = ' + wIso.toFixed(2) + ' P₁V₁</span> &nbsp;|&nbsp; <span style="color:#dc2626"><b>W_adiabatic</b> = ' + wAdi.toFixed(2) + ' P₁V₁</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, oy = 165, scX = 110, scY = 120;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = 0; i <= 40; i++) {
        var v = 1 + ((vr - 1) * i) / 40, px = ox + v * scX, py = oy - (1 / v) * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 2.5; g.beginPath();
      for (var j = 0; j <= 40; j++) {
        var vj = 1 + ((vr - 1) * j) / 40, pxj = ox + vj * scX, pyj = oy - Math.pow(1 / vj, gm) * scY;
        if (j === 0) g.moveTo(pxj, pyj); else g.lineTo(pxj, pyj);
      }
      g.stroke();
      g.font = 'bold 12px system-ui';
      g.fillStyle = '#2563eb'; g.fillText('Isothermal (PV = const)', ox + vr * scX + 10, oy - (1 / vr) * scY);
      g.fillStyle = '#dc2626'; g.fillText('Adiabatic (PV^γ = const, steeper)', ox + vr * scX + 10, oy - Math.pow(1 / vr, gm) * scY + 14);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 34. PART 13: Maxwell Speeds (v_mp, v_avg, v_rms) Simulator
  function renderMaxwell2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>T (K):</span><input data-t type="range" min="100" max="1000" step="50" value="300" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>M (g/mol):</span><input data-m type="range" min="2" max="44" step="2" value="28" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var T = parseFloat(q('[data-t]').value), M = parseFloat(q('[data-m]').value) * 1e-3, R = 8.314;
      var vmp = Math.sqrt(2 * R * T / M), vavg = Math.sqrt(8 * R * T / (Math.PI * M)), vrms = Math.sqrt(3 * R * T / M);
      q('[data-out]').innerHTML = '<b>v_mp</b> = ' + vmp.toFixed(0) + ' m/s &nbsp;|&nbsp; <b>v_avg</b> = ' + vavg.toFixed(0) + ' m/s &nbsp;|&nbsp; <b>v_rms</b> = <span style="color:#dc2626">' + vrms.toFixed(0) + ' m/s</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 50, oy = 150, scX = 0.22;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 20, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var v = 0; v <= 2400; v += 30) {
        var u = v / vmp, y = u * u * Math.exp(1 - u * u) * 105;
        var px = ox + v * scX, py = oy - y;
        if (v === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#dc2626';
      g.fillText('v_mp < v_avg < v_rms (1 : 1.128 : 1.224)', 180, 30);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 35. PART 14: SHM Kinematics & Energy Simulator
  function renderSHM2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>A (m):</span><input data-a type="range" min="0.5" max="2" step="0.25" value="1" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ω (rad/s):</span><input data-w type="range" min="1" max="6" step="0.5" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Phase θ (°):</span><input data-p type="range" min="0" max="360" step="15" value="60" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var A = parseFloat(q('[data-a]').value), w = parseFloat(q('[data-w]').value), th = parseFloat(q('[data-p]').value) * Math.PI / 180;
      var x = A * Math.sin(th), v = A * w * Math.cos(th), acc = -w * w * x;
      q('[data-out]').innerHTML = '<b>x</b> = ' + x.toFixed(2) + ' m &nbsp;|&nbsp; <b>v</b> = <span style="color:#16a34a">' + v.toFixed(2) + ' m/s</span> &nbsp;|&nbsp; <b>a = −ω²x</b> = <span style="color:#dc2626">' + acc.toFixed(2) + ' m/s²</span>';
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      var ox = 60, oy = 88, scY = 34;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(W - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = 0; i <= 72; i++) {
        var t = (i / 72) * Math.PI * 2, px = ox + i * 7.2, py = oy - A * Math.sin(t) * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var cx = ox + (th / (2 * Math.PI)) * 72 * 7.2, cy = oy - x * scY;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 36. PART 15: Standing Wave Harmonics Simulator
  function renderStandingWave2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>Harmonic n:</span><input data-n type="range" min="1" max="5" step="1" value="3" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var n = parseInt(q('[data-n]').value, 10);
      q('[data-out]').innerHTML = '<b>Harmonic n = ' + n + '</b> &nbsp;|&nbsp; <b>Nodes</b> = ' + (n + 1) + ' &nbsp;|&nbsp; <b>Antinodes</b> = ' + n + ' &nbsp;|&nbsp; <b>λ_n = 2L / ' + n + '</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, L = 520, cy = 82, amp = 48;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, cy); g.lineTo(ox + L, cy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      [1, -1].forEach(function (sgn) {
        g.beginPath();
        for (var i = 0; i <= 100; i++) {
          var u = i / 100, px = ox + u * L, py = cy - sgn * amp * Math.sin(n * Math.PI * u);
          if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
      });
      for (var k = 0; k <= n; k++) {
        g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + (k / n) * L, cy, 5, 0, Math.PI * 2); g.fill();
      }
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. PART 16: Mole & Limiting Reagent Simulator (A + 2B -> C)
  function renderMole2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="145" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Moles A:</span><input data-a type="range" min="1" max="10" step="0.5" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Moles B:</span><input data-b type="range" min="1" max="14" step="0.5" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var nA = parseFloat(q('[data-a]').value), nB = parseFloat(q('[data-b]').value);
      var lim = (nA <= nB / 2) ? 'A' : 'B';
      var nC = Math.min(nA, nB / 2);
      var leftA = nA - nC, leftB = nB - 2 * nC;
      q('[data-out]').innerHTML = '<b>A + 2B → C</b> &nbsp;|&nbsp; <b>Limiting Reagent:</b> <span style="color:#dc2626">' + lim + '</span> &nbsp;|&nbsp; <b>C formed:</b> ' + nC.toFixed(2) + ' mol &nbsp;|&nbsp; <b>Excess left:</b> ' + (lim === 'A' ? 'B=' + leftB.toFixed(2) : 'A=' + leftA.toFixed(2)) + ' mol';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.font = 'bold 12px system-ui';
      [['A (initial)', nA, '#2563eb', 25], ['B (initial)', nB, '#16a34a', 60], ['C (formed)', nC, '#dc2626', 95]].forEach(function (r) {
        g.fillStyle = '#0f172a'; g.fillText(r[0], 20, r[3] + 15);
        g.fillStyle = r[2]; g.fillRect(110, r[3], r[1] * 32, 20);
        g.fillStyle = '#0f172a'; g.fillText(r[1].toFixed(1) + ' mol', 118 + r[1] * 32, r[3] + 15);
      });
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. PART 17: Bohr Orbit & Hydrogen Spectrum Simulator
  function renderBohr2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n_initial:</span><input data-ni type="range" min="2" max="6" step="1" value="3" style="flex:1;accent-color:#38bdf8"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n_final:</span><input data-nf type="range" min="1" max="5" step="1" value="2" style="flex:1;accent-color:#facc15"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Z:</span><input data-z type="range" min="1" max="3" step="1" value="1" style="flex:1;accent-color:#4ade80"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var ni = parseInt(q('[data-ni]').value, 10), nf = parseInt(q('[data-nf]').value, 10), Z = parseInt(q('[data-z]').value, 10);
      if (nf >= ni) nf = ni - 1;
      var dE = 13.6 * Z * Z * (1 / (nf * nf) - 1 / (ni * ni)), lam = 1240 / dE;
      var ser = ['Lyman (UV)', 'Balmer (Visible)', 'Paschen (IR)', 'Brackett (IR)', 'Pfund (IR)'][nf - 1];
      q('[data-out]').innerHTML = '<b>ΔE</b> = <span style="color:#dc2626">' + dE.toFixed(2) + ' eV</span> &nbsp;|&nbsp; <b>λ</b> = <span style="color:#2563eb">' + lam.toFixed(1) + ' nm</span> &nbsp;|&nbsp; <b>Series:</b> ' + ser;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.font = 'bold 11.5px system-ui';
      for (var n = 1; n <= 6; n++) {
        var En = -13.6 * Z * Z / (n * n), y = 20 + (1 - En / (-13.6 * Z * Z)) * 135;
        g.strokeStyle = (n === ni || n === nf) ? '#facc15' : 'rgba(148,163,184,0.45)';
        g.lineWidth = (n === ni || n === nf) ? 2.5 : 1;
        g.beginPath(); g.moveTo(80, y); g.lineTo(520, y); g.stroke();
        g.fillStyle = '#e2e8f0'; g.fillText('n=' + n + ' (' + En.toFixed(1) + ' eV)', 528, y + 4);
      }
      var yi = 20 + (1 - 1 / (ni * ni)) * 135, yf = 20 + (1 - 1 / (nf * nf)) * 135;
      g.strokeStyle = '#38bdf8'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(300, yi); g.lineTo(300, yf); g.stroke();
      g.fillStyle = '#38bdf8'; g.fillText('λ = ' + lam.toFixed(1) + ' nm', 310, (yi + yf) / 2);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. PART 18: Periodic Trends (Z_eff & Ionisation Energy) Simulator
  function renderPeriodic2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>Period 2 Element (Z):</span><input data-z type="range" min="3" max="10" step="1" value="7" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    var els = [
      { z: 3, s: 'Li', ie: 520, zeff: 1.3 }, { z: 4, s: 'Be', ie: 899, zeff: 1.95 },
      { z: 5, s: 'B', ie: 801, zeff: 2.6 }, { z: 6, s: 'C', ie: 1086, zeff: 3.25 },
      { z: 7, s: 'N', ie: 1402, zeff: 3.9 }, { z: 8, s: 'O', ie: 1314, zeff: 4.55 },
      { z: 9, s: 'F', ie: 1681, zeff: 5.2 }, { z: 10, s: 'Ne', ie: 2081, zeff: 5.85 }
    ];
    function draw() {
      var Z = parseInt(q('[data-z]').value, 10), el = els[Z - 3];
      q('[data-out]').innerHTML = '<b>' + el.s + ' (Z=' + Z + ')</b> &nbsp;|&nbsp; <b>Slater Z_eff</b> = ' + el.zeff + ' &nbsp;|&nbsp; <b>IE₁</b> = <span style="color:#dc2626">' + el.ie + ' kJ/mol</span> (Note dips at B and O!)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      els.forEach(function (e, idx) {
        var px = 65 + idx * 72, py = 145 - (e.ie / 2200) * 115;
        if (idx === 0) g.moveTo(px, py); else g.lineTo(px, py);
      });
      g.stroke();
      g.font = 'bold 12px system-ui';
      els.forEach(function (e, idx) {
        var px = 65 + idx * 72, py = 145 - (e.ie / 2200) * 115;
        g.fillStyle = e.z === Z ? '#dc2626' : '#2563eb';
        g.beginPath(); g.arc(px, py, e.z === Z ? 7 : 4.5, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#0f172a'; g.fillText(e.s, px - 7, 160);
      });
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. PART 19: VSEPR & Hybridisation Explorer
  function renderVsepr2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="145" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Steric No (SN):</span><input data-sn type="range" min="2" max="6" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Lone Pairs (LP):</span><input data-lp type="range" min="0" max="3" step="1" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    var SHAPES = {
      '2,0': ['sp', 'Linear', '180°'], '3,0': ['sp²', 'Trigonal Planar', '120°'], '3,1': ['sp²', 'Bent', '<120°'],
      '4,0': ['sp³', 'Tetrahedral', '109.5°'], '4,1': ['sp³', 'Trigonal Pyramidal', '107°'], '4,2': ['sp³', 'Bent / V-shape', '104.5°'],
      '5,0': ['sp³d', 'Trigonal Bipyramidal', '90°, 120°'], '5,1': ['sp³d', 'See-Saw', '<90°, <120°'], '5,2': ['sp³d', 'T-Shaped', '~87.5°'], '5,3': ['sp³d', 'Linear', '180°'],
      '6,0': ['sp³d²', 'Octahedral', '90°'], '6,1': ['sp³d²', 'Square Pyramidal', '<90°'], '6,2': ['sp³d²', 'Square Planar', '90°']
    };
    function draw() {
      var sn = parseInt(q('[data-sn]').value, 10), lp = parseInt(q('[data-lp]').value, 10);
      if (lp > sn - 2) lp = Math.max(0, sn - 2);
      var bp = sn - lp, info = SHAPES[sn + ',' + lp] || ['sp³d²', 'Complex', '90°'];
      q('[data-out]').innerHTML = '<b>Hybridisation:</b> <span style="color:#2563eb">' + info[0] + '</span> &nbsp;|&nbsp; <b>Shape:</b> <span style="color:#dc2626">' + info[1] + '</span> &nbsp;|&nbsp; <b>Angle:</b> ' + info[2];
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 320, cy = 72;
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(cx, cy, 18, 0, Math.PI * 2); g.fill();
      for (var i = 0; i < sn; i++) {
        var ang = (i * 2 * Math.PI) / sn - Math.PI / 2, x2 = cx + 52 * Math.cos(ang), y2 = cy + 52 * Math.sin(ang);
        g.strokeStyle = i < lp ? '#dc2626' : '#334155'; g.lineWidth = i < lp ? 2 : 3;
        if (i < lp) g.setLineDash([4, 3]); else g.setLineDash([]);
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(x2, y2); g.stroke();
        g.fillStyle = i < lp ? '#fecaca' : '#16a34a';
        g.beginPath(); g.arc(x2, y2, i < lp ? 10 : 12, 0, Math.PI * 2); g.fill();
      }
      g.setLineDash([]); g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('BP=' + bp + ', LP=' + lp, 24, 30);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. PART 20: Gibbs Free Energy & Spontaneity Simulator
  function renderThermoChem2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ΔH (kJ):</span><input data-dh type="range" min="-100" max="100" step="10" value="-40" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ΔS (J/K):</span><input data-ds type="range" min="-200" max="200" step="20" value="-100" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>T (K):</span><input data-t type="range" min="100" max="800" step="25" value="300" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var dH = parseFloat(q('[data-dh]').value), dS = parseFloat(q('[data-ds]').value) / 1000, T = parseFloat(q('[data-t]').value);
      var dG = dH - T * dS;
      q('[data-out]').innerHTML = '<b>ΔG = ΔH − TΔS</b> = <span style="color:' + (dG < 0 ? '#16a34a' : '#dc2626') + '">' + dG.toFixed(1) + ' kJ (' + (dG < 0 ? 'Spontaneous' : dG > 0 ? 'Non-spontaneous' : 'Equilibrium') + ')</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 82;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, 150); g.moveTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var t = 0; t <= 800; t += 50) {
        var dg = dH - t * dS, px = ox + t * 0.62, py = oy - dg * 0.45;
        if (t === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var cx = ox + T * 0.62, cy = oy - dG * 0.45;
      g.fillStyle = dG < 0 ? '#16a34a' : '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('ΔG = 0 line', w - 95, oy - 6);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. PART 21: EMI LR Growth & Decay Simulator
  function renderEmiLr2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>L (H):</span><input data-l type="range" min="0.5" max="5" step="0.5" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>R (Ω):</span><input data-r type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var L = parseFloat(q('[data-l]').value), R = parseFloat(q('[data-r]').value), tau = L / R, I0 = 12 / R;
      q('[data-out]').innerHTML = '<b>Time Constant τ = L/R</b> = <span style="color:#dc2626">' + tau.toFixed(2) + ' s</span> &nbsp;|&nbsp; <b>I_max = E/R</b> = ' + I0.toFixed(2) + ' A &nbsp;|&nbsp; <b>At t=τ:</b> 63.2% I_max';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 55, oy = 150, scX = 110, scY = 110;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var i = 0; i <= 50; i++) {
        var t = (i / 50) * 4.5, y = 1 - Math.exp(-t / tau);
        var px = ox + t * scX, py = oy - y * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var tx = ox + tau * scX, ty = oy - 0.632 * scY;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(tx, ty, 5.5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('τ = ' + tau.toFixed(2) + ' s (0.632 I₀)', tx + 8, ty + 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. PART 22: Series LCR Resonance & Impedance Simulator
  function renderLcrAc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R (Ω):</span><input data-r type="range" min="10" max="100" step="10" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ω (rad/s):</span><input data-w type="range" min="40" max="200" step="10" value="100" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var R = parseFloat(q('[data-r]').value), w = parseFloat(q('[data-w]').value), L = 0.5, C = 200e-6;
      var XL = w * L, XC = 1 / (w * C), Z = Math.hypot(R, XL - XC), w0 = 1 / Math.sqrt(L * C), pf = R / Z;
      q('[data-out]').innerHTML = '<b>ω₀</b> = ' + w0.toFixed(0) + ' rad/s &nbsp;|&nbsp; <b>X_L</b> = ' + XL.toFixed(0) + 'Ω, <b>X_C</b> = ' + XC.toFixed(0) + 'Ω &nbsp;|&nbsp; <b>Z</b> = <span style="color:#dc2626">' + Z.toFixed(1) + ' Ω</span> &nbsp;|&nbsp; <b>cos φ</b> = ' + pf.toFixed(2);
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      var ox = 55, oy = 150, scX = 2.6;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(W - 20, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var wi = 40; wi <= 200; wi += 4) {
        var zi = Math.hypot(R, wi * L - 1 / (wi * C)), ii = (120 / zi) * (R / 120);
        var px = ox + (wi - 30) * scX, py = oy - ii * 110;
        if (wi === 40) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var cx = ox + (w - 30) * scX, cy = oy - (R / Z) * 110;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Resonance Peak at ω₀ = 100 rad/s', ox + 70 * scX - 60, 26);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. PART 23: EM Spectrum & E0/B0 Simulator
  function renderEmWave2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="150" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>log₁₀(f / Hz):</span><input data-lf type="range" min="6" max="20" step="0.5" value="14.5" style="flex:1;accent-color:#38bdf8"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>E₀ (V/m):</span><input data-e0 type="range" min="30" max="300" step="30" value="150" style="flex:1;accent-color:#facc15"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var lf = parseFloat(q('[data-lf]').value), E0 = parseFloat(q('[data-e0]').value);
      var f = Math.pow(10, lf), lam = 3e8 / f, B0 = E0 / 3e8;
      var band = lf < 9 ? 'Radio' : lf < 11.5 ? 'Microwave' : lf < 14.2 ? 'Infrared' : lf < 15 ? 'Visible Light' : lf < 16.5 ? 'Ultraviolet' : lf < 19 ? 'X-Rays' : 'Gamma Rays';
      q('[data-out]').innerHTML = '<b>Band:</b> <span style="color:#0284c7">' + band + '</span> &nbsp;|&nbsp; <b>λ = c/f</b> = ' + lam.toExponential(1) + ' m &nbsp;|&nbsp; <b>B₀ = E₀/c</b> = ' + B0.toExponential(1) + ' T';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#38bdf8'; g.lineWidth = 2.5; g.beginPath();
      for (var i = 0; i <= 120; i++) {
        var px = 30 + i * 4.8, py = 75 - 45 * Math.sin(i * 0.25);
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.strokeStyle = '#facc15'; g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath();
      for (var j = 0; j <= 120; j++) {
        var pxj = 30 + j * 4.8, pyj = 75 - 22 * Math.sin(j * 0.25);
        if (j === 0) g.moveTo(pxj, pyj); else g.lineTo(pxj, pyj);
      }
      g.stroke(); g.setLineDash([]);
      g.font = 'bold 12px system-ui'; g.fillStyle = '#e2e8f0';
      g.fillText('E ⊥ B ⊥ c  (' + band + ')', 40, 24);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. PART 24: Thin Lens Image & Magnification Simulator
  function renderLens2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>|u| (cm):</span><input data-u type="range" min="10" max="60" step="5" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>f (cm):</span><input data-f type="range" min="10" max="30" step="5" value="20" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var u = -parseFloat(q('[data-u]').value), f = parseFloat(q('[data-f]').value);
      var v = (u * f) / (u + f), m = v / u;
      q('[data-out]').innerHTML = '<b>v</b> = <span style="color:#dc2626">' + (isFinite(v) ? v.toFixed(1) + ' cm' : '∞') + '</span> &nbsp;|&nbsp; <b>m = v/u</b> = ' + (isFinite(m) ? m.toFixed(2) : '∞') + ' &nbsp;|&nbsp; <b>' + (v > 0 ? 'Real & Inverted' : 'Virtual & Erect') + '</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 320, cy = 90, sc = 3.2;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(20, cy); g.lineTo(w - 20, cy); g.stroke();
      g.strokeStyle = '#0284c7'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(cx, 25); g.lineTo(cx, 155); g.stroke();
      // Object
      var ox = cx + u * sc;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, cy); g.lineTo(ox, cy - 35); g.stroke();
      // Image if within canvas
      if (isFinite(v) && Math.abs(v * sc) < 290) {
        var ix = cx + v * sc, ih = 35 * m;
        g.strokeStyle = '#dc2626'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(ix, cy); g.lineTo(ix, cy - ih); g.stroke();
      }
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('F', cx + f * sc - 3, cy + 14);
      g.fillText('F', cx - f * sc - 3, cy + 14);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. PART 25: YDSE Interference Fringe Simulator
  function renderYdse2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>λ (nm):</span><input data-l type="range" min="400" max="700" step="50" value="550" style="flex:1;accent-color:#38bdf8"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>d (mm):</span><input data-d type="range" min="0.5" max="2.5" step="0.25" value="1" style="flex:1;accent-color:#facc15"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var lam = parseFloat(q('[data-l]').value) * 1e-9, d = parseFloat(q('[data-d]').value) * 1e-3, D = 1.0;
      var beta = (lam * D / d) * 1e3;
      q('[data-out]').innerHTML = '<b>Fringe Width β = λD/d</b> = <span style="color:#dc2626">' + beta.toFixed(2) + ' mm</span> (at D = 1 m) &nbsp;|&nbsp; <b>I = 4I₀ cos²(πy/β)</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var col = lam < 480 ? '#60a5fa' : lam < 580 ? '#4ade80' : '#f87171';
      g.strokeStyle = col; g.lineWidth = 3; g.beginPath();
      for (var x = 0; x <= 580; x += 4) {
        var ymm = (x - 290) / 140;
        var inten = Math.pow(Math.cos(Math.PI * ymm / beta), 2);
        var px = 30 + x, py = 140 - inten * 105;
        if (x === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#e2e8f0';
      g.fillText('Central Bright Fringe (y = 0)', 235, 22);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. PART 16: Electric Dipole & Gauss Field Simulator
  function renderCoulombDipole2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Dipole θ (°):</span><input data-th type="range" min="0" max="180" step="10" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>p (10⁻⁹ C·m):</span><input data-p type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value), p = parseFloat(q('[data-p]').value), E = 5;
      var rad = th * Math.PI / 180, tau = p * E * Math.sin(rad), U = -p * E * Math.cos(rad);
      q('[data-out]').innerHTML = '<b>τ = pE sin θ</b> = <span style="color:#dc2626">' + tau.toFixed(1) + ' nN·m</span> &nbsp;|&nbsp; <b>U = −pE cos θ</b> = <span style="color:#2563eb">' + U.toFixed(1) + ' nJ</span> &nbsp;|&nbsp; <b>E_axial / E_eq = 2</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      for (var y = 35; y <= 145; y += 36) {
        g.strokeStyle = '#cbd5e1'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(60, y); g.lineTo(580, y); g.stroke();
      }
      var cx = 320, cy = 90, L = 55;
      var x1 = cx - L * Math.cos(rad), y1 = cy + L * Math.sin(rad);
      var x2 = cx + L * Math.cos(rad), y2 = cy - L * Math.sin(rad);
      g.strokeStyle = '#0f172a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(x1, y1, 9, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(x2, y2, 9, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#fff';
      g.fillText('−q', x1 - 7, y1 + 4); g.fillText('+q', x2 - 7, y2 + 4);
      g.fillStyle = '#0f172a'; g.fillText('E →', 540, 26);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. PART 17: Parallel-Plate Capacitor & Dielectric Simulator
  function renderCapacitor2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Dielectric K:</span><input data-k type="range" min="1" max="8" step="0.5" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Gap d (mm):</span><input data-d type="range" min="2" max="10" step="1" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var K = parseFloat(q('[data-k]').value), d = parseFloat(q('[data-d]').value);
      var Crel = (K * 4) / d;
      q('[data-out]').innerHTML = '<b>C / C₀</b> = <span style="color:#2563eb">' + Crel.toFixed(2) + '×</span> &nbsp;|&nbsp; <b>Battery Connected:</b> U = ' + Crel.toFixed(2) + ' U₀ (↑) &nbsp;|&nbsp; <b>Disconnected:</b> U = ' + (1 / Crel).toFixed(2) + ' U₀ (↓)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var gap = d * 12, xL = 320 - gap / 2, xR = 320 + gap / 2;
      if (K > 1) { g.fillStyle = 'rgba(59,130,246,0.22)'; g.fillRect(xL + 8, 30, gap - 16, 105); }
      g.fillStyle = '#334155'; g.fillRect(xL - 8, 25, 10, 115); g.fillRect(xR - 2, 25, 10, 115);
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('+Q', xL - 32, 85); g.fillText('−Q', xR + 14, 85);
      g.fillStyle = '#1d4ed8'; g.fillText('K = ' + K, 304, 85);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. PART 18: RC Charging & Discharging Transient Simulator
  function renderRCCircuit2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>R (kΩ):</span><input data-r type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>C (μF):</span><input data-c type="range" min="10" max="100" step="10" value="50" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var R = parseFloat(q('[data-r]').value), C = parseFloat(q('[data-c]').value), tau = R * C * 1e-3;
      q('[data-out]').innerHTML = '<b>Time Constant τ = RC</b> = <span style="color:#dc2626">' + (tau * 1000).toFixed(0) + ' ms</span> &nbsp;|&nbsp; <b>At t = τ:</b> q = 63.2% Q₀, i = 36.8% I₀';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 150, scX = 480, scY = 115;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var i = 0; i <= 60; i++) {
        var t = (i / 60) * 1.0, y = 1 - Math.exp(-t / tau);
        var px = ox + t * scX, py = oy - y * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('q(t) = CV₀(1 − e^{−t/RC})', 180, 30);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. PART 19: Lorentz Magnetic Helical Motion Simulator
  function renderLorentzHelix2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>v (10⁵ m/s):</span><input data-v type="range" min="1" max="10" step="1" value="5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="0" max="90" step="10" value="60" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var v = parseFloat(q('[data-v]').value), th = parseFloat(q('[data-th]').value) * Math.PI / 180;
      var R = v * Math.sin(th), pitch = 2 * Math.PI * v * Math.cos(th);
      q('[data-out]').innerHTML = '<b>R ∝ v sin θ</b> = <span style="color:#2563eb">' + R.toFixed(2) + ' units</span> &nbsp;|&nbsp; <b>Pitch ∝ v cos θ</b> = <span style="color:#dc2626">' + pitch.toFixed(2) + ' units</span> &nbsp;|&nbsp; <b>T = 2πm/(qB) (independent of v, θ)</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cy = 85, amp = 8 + R * 5.5, pPx = 22 + pitch * 3.5;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var x = 40; x <= 580; x += 4) {
        var y = cy - amp * Math.sin(((x - 40) / pPx) * Math.PI * 2);
        if (x === 40) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('B → (Helical Trajectory)', 420, 24);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. PART 20: Earth Magnetism & Hysteresis Simulator
  function renderHysteresis2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Dip Angle δ (°):</span><input data-d type="range" min="0" max="90" step="5" value="30" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var d = parseFloat(q('[data-d]').value), rad = d * Math.PI / 180, B = 50;
      var Bh = B * Math.cos(rad), Bv = B * Math.sin(rad);
      q('[data-out]').innerHTML = '<b>B_H = B cos δ</b> = <span style="color:#2563eb">' + Bh.toFixed(1) + ' μT</span> &nbsp;|&nbsp; <b>B_V = B sin δ</b> = <span style="color:#dc2626">' + Bv.toFixed(1) + ' μT</span> &nbsp;|&nbsp; <b>tan δ = B_V / B_H</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 200, oy = 35, sc = 2.4;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Bh * sc, oy); g.stroke();
      g.strokeStyle = '#dc2626'; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, oy + Bv * sc); g.stroke();
      g.strokeStyle = '#16a34a'; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Bh * sc, oy + Bv * sc); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('B_H', ox + Bh * sc + 8, oy + 4);
      g.fillText('B_V', ox - 30, oy + Bv * sc);
      g.fillStyle = '#16a34a'; g.fillText('B_net (δ=' + d + '°)', ox + Bh * sc + 8, oy + Bv * sc);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 42. PART 21: EMI Motional EMF & LR Growth Simulator
  function renderEMILR2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>L (mH):</span><input data-l type="range" min="100" max="1000" step="100" value="400" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R (Ω):</span><input data-r type="range" min="2" max="20" step="2" value="8" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var L = parseFloat(q('[data-l]').value) * 1e-3, R = parseFloat(q('[data-r]').value), tau = L / R;
      q('[data-out]').innerHTML = '<b>LR Time Constant τ = L/R</b> = <span style="color:#dc2626">' + (tau * 1000).toFixed(1) + ' ms</span> &nbsp;|&nbsp; <b>At t = τ:</b> I = 63.2% I_max &nbsp;|&nbsp; <b>U_L = ½ L I²</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 150, scX = 480, scY = 115;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var i = 0; i <= 60; i++) {
        var t = (i / 60) * 0.25, y = 1 - Math.exp(-t / tau);
        var px = ox + (t / 0.25) * scX, py = oy - y * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('I(t) = (E/R)(1 − e^{−Rt/L})', 180, 30);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. PART 26: Photoelectric Effect (K_max vs f & V_0)
  function renderPhotoelectric2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>hν (eV):</span><input data-hv type="range" min="1.5" max="7" step="0.2" value="4.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>φ₀ (eV):</span><input data-phi type="range" min="1.5" max="5" step="0.2" value="2.3" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var hv = parseFloat(q('[data-hv]').value), phi = parseFloat(q('[data-phi]').value);
      var kmax = Math.max(0, hv - phi), lam = 1240 / hv;
      q('[data-out]').innerHTML = '<b>λ</b> = ' + lam.toFixed(0) + ' nm &nbsp;|&nbsp; <b>K_max = eV₀</b> = <span style="color:#dc2626">' + kmax.toFixed(2) + ' eV</span> &nbsp;|&nbsp; ' + (hv >= phi ? 'Emission ON' : 'Below Threshold (No electrons)');
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, oy = 145, scX = 72, scY = 22;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy + 15); g.moveTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox + phi * scX, oy); g.lineTo(ox + 7 * scX, oy - (7 - phi) * scY); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + hv * scX, oy - kmax * scY, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Threshold φ₀=' + phi.toFixed(1) + 'eV', ox + phi * scX - 35, oy + 18);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. PART 27: Bohr Hydrogen Energy Levels & Spectral Transitions
  function renderBohr2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n_initial:</span><input data-ni type="range" min="2" max="6" step="1" value="4" style="flex:1;accent-color:#38bdf8"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n_final:</span><input data-nf type="range" min="1" max="5" step="1" value="2" style="flex:1;accent-color:#facc15"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var ni = parseInt(q('[data-ni]').value, 10), nf = parseInt(q('[data-nf]').value, 10);
      if (nf >= ni) nf = ni - 1;
      var dE = 13.6 * (1 / (nf * nf) - 1 / (ni * ni)), lam = 1240 / dE;
      var series = nf === 1 ? 'Lyman (UV)' : nf === 2 ? 'Balmer (Visible)' : nf === 3 ? 'Paschen (IR)' : 'Brackett/Pfund (IR)';
      q('[data-out]').innerHTML = '<b>ΔE</b> = <span style="color:#dc2626">' + dE.toFixed(2) + ' eV</span> &nbsp;|&nbsp; <b>λ</b> = ' + lam.toFixed(0) + ' nm &nbsp;|&nbsp; <b>' + series + '</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      function yOf(n) { return 165 - (1 - 1 / (n * n)) * 135; }
      g.font = 'bold 11.5px system-ui';
      for (var n = 1; n <= 6; n++) {
        var y = yOf(n);
        g.strokeStyle = 'rgba(148,163,184,0.6)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(100, y); g.lineTo(490, y); g.stroke();
        g.fillStyle = '#e2e8f0'; g.fillText('n=' + n + ' (' + (-13.6 / (n * n)).toFixed(2) + ' eV)', 500, y + 4);
      }
      g.strokeStyle = '#facc15'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(295, yOf(ni)); g.lineTo(295, yOf(nf)); g.stroke();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. PART 28: Radioactive Decay Law Simulator
  function renderDecay2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Half-life T½ (s):</span><input data-th type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Time t (s):</span><input data-t type="range" min="0" max="20" step="1" value="8" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value), t = parseFloat(q('[data-t]').value);
      var frac = Math.pow(0.5, t / th);
      q('[data-out]').innerHTML = '<b>N / N₀ = (½)^{t/T½}</b> = <span style="color:#dc2626">' + (frac * 100).toFixed(1) + '%</span> remaining &nbsp;|&nbsp; <b>Decayed</b> = ' + ((1 - frac) * 100).toFixed(1) + '%';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 150, scX = 25, scY = 120;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var i = 0; i <= 40; i++) {
        var ti = i * 0.5, px = ox + ti * scX, py = oy - Math.pow(0.5, ti / th) * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + t * scX, oy - frac * scY, 6, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. PART 29: Zener Diode Voltage Regulator Simulator
  function renderDiode2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="170" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>V_in (V):</span><input data-vin type="range" min="6" max="24" step="1" value="15" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R_L (Ω):</span><input data-rl type="range" min="100" max="1000" step="50" value="500" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var Vin = parseFloat(q('[data-vin]').value), RL = parseFloat(q('[data-rl]').value), Rs = 200, Vz = 10;
      var Vopen = Vin * (RL / (Rs + RL)), breakdown = Vopen >= Vz;
      var Vout = breakdown ? Vz : Vopen, Is = (Vin - Vout) / Rs * 1e3, IL = (Vout / RL) * 1e3, Iz = Math.max(0, Is - IL);
      q('[data-out]').innerHTML = '<b>V_out</b> = <span style="color:#dc2626">' + Vout.toFixed(2) + ' V</span> &nbsp;|&nbsp; <b>I_s</b> = ' + Is.toFixed(1) + ' mA &nbsp;|&nbsp; <b>I_L</b> = ' + IL.toFixed(1) + ' mA &nbsp;|&nbsp; <b>I_Zener</b> = ' + Iz.toFixed(1) + ' mA';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 95;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(60, oy); g.lineTo(580, oy); g.moveTo(ox, 15); g.lineTo(ox, 155); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox - 170, 150); g.lineTo(ox - 160, oy); g.lineTo(ox + 35, oy); g.quadraticCurveTo(ox + 60, oy, ox + 75, 25); g.stroke();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Zener Breakdown (−V_z = −10V)', ox - 235, 130);
      g.fillText('Forward Knee (0.7V)', ox + 65, 50);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. PART 16 & 30: Metre Bridge Null-Point Simulator
  function renderMetreBridge2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="150" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R_known (Ω):</span><input data-r type="range" min="2" max="20" step="1" value="6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>X_unknown (Ω):</span><input data-x type="range" min="2" max="20" step="1" value="9" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var R = parseFloat(q('[data-r]').value), X = parseFloat(q('[data-x]').value);
      var l = (100 * R) / (R + X);
      q('[data-out]').innerHTML = '<b>Null Point l</b> = <span style="color:#dc2626">' + l.toFixed(1) + ' cm</span> &nbsp;|&nbsp; <b>(100 − l)</b> = ' + (100 - l).toFixed(1) + ' cm &nbsp;|&nbsp; <b>R / X = l / (100 − l)</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, L = 500, y = 95;
      g.strokeStyle = '#d97706'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(ox, y); g.lineTo(ox + L, y); g.stroke();
      var jx = ox + (l / 100) * L;
      g.fillStyle = '#dc2626'; g.beginPath(); g.moveTo(jx, y); g.lineTo(jx - 8, y - 20); g.lineTo(jx + 8, y - 20); g.closePath(); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('R = ' + R + ' Ω', ox + 70, 40);
      g.fillText('X = ' + X + ' Ω', ox + 360, 40);
      g.fillStyle = '#dc2626'; g.fillText('Jockey l = ' + l.toFixed(1) + ' cm', jx - 45, y + 25);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. CHEM 11: Limiting Reagent & Stoichiometry Simulator (2A + B -> 2C)
  function renderChemStoich2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Moles A (2A):</span><input data-na type="range" min="1" max="12" step="1" value="5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Moles B (1B):</span><input data-nb type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var nA = parseFloat(q('[data-na]').value), nB = parseFloat(q('[data-nb]').value);
      var rA = nA / 2, rB = nB / 1, lr = rA <= rB ? 'A' : 'B';
      var xi = Math.min(rA, rB), prodC = 2 * xi, leftA = nA - 2 * xi, leftB = nB - xi;
      q('[data-out]').innerHTML = '<b>Reaction: 2A + B → 2C</b> &nbsp;|&nbsp; <b>Limiting Reagent:</b> <span style="color:#dc2626">' + lr + '</span> &nbsp;|&nbsp; <b>C formed:</b> ' + prodC.toFixed(1) + ' mol &nbsp;|&nbsp; <b>Left:</b> A=' + leftA.toFixed(1) + ', B=' + leftB.toFixed(1);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var bars = [['Moles A (init)', nA, '#2563eb'], ['Moles B (init)', nB, '#16a34a'], ['Product C (2C)', prodC, '#dc2626']];
      g.font = 'bold 12px system-ui';
      bars.forEach(function (b, idx) {
        var y = 26 + idx * 42, bw = b[1] * 32;
        g.fillStyle = '#0f172a'; g.fillText(b[0], 20, y + 17);
        g.fillStyle = b[2]; g.fillRect(145, y + 2, bw, 22);
        g.fillStyle = '#0f172a'; g.fillText(b[1].toFixed(1) + ' mol', 153 + bw, y + 17);
      });
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. CHEM 11: Bohr Hydrogen Atom & Spectral Transition Simulator
  function renderChemBohr2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#0f172a;border-radius:10px"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n_initial:</span><input data-ni type="range" min="2" max="6" step="1" value="3" style="flex:1;accent-color:#38bdf8"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n_final:</span><input data-nf type="range" min="1" max="5" step="1" value="2" style="flex:1;accent-color:#facc15"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var ni = parseInt(q('[data-ni]').value, 10), nf = parseInt(q('[data-nf]').value, 10);
      if (nf >= ni) { nf = ni - 1; q('[data-nf]').value = nf; }
      var dE = 13.6 * (1 / (nf * nf) - 1 / (ni * ni)), lamNm = 1240 / dE;
      var series = nf === 1 ? 'Lyman (UV)' : nf === 2 ? 'Balmer (Visible)' : nf === 3 ? 'Paschen (IR)' : 'Brackett/Pfund (IR)';
      q('[data-out]').innerHTML = '<b>' + ni + ' → ' + nf + ' (' + series + ')</b> &nbsp;|&nbsp; <b>ΔE</b> = <span style="color:#dc2626">' + dE.toFixed(2) + ' eV</span> &nbsp;|&nbsp; <b>λ</b> = <span style="color:#2563eb">' + lamNm.toFixed(1) + ' nm</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 170, cy = 88;
      g.fillStyle = '#facc15'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
      for (var n = 1; n <= 6; n++) {
        var r = 10 + n * 11;
        g.strokeStyle = n === ni ? '#38bdf8' : n === nf ? '#facc15' : 'rgba(148,163,184,0.35)';
        g.lineWidth = (n === ni || n === nf) ? 2.2 : 1;
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
      }
      g.font = 'bold 12px system-ui'; g.fillStyle = '#e2e8f0';
      g.fillText('E_n = −13.6 / n² eV', 340, 50);
      g.fillText('r_n = 0.529 n² Å', 340, 80);
      g.fillStyle = '#4ade80'; g.fillText('ΔE = ' + dE.toFixed(2) + ' eV → λ = ' + lamNm.toFixed(1) + ' nm', 340, 115);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. CHEM 11: VSEPR Hybridization & Shape Explorer
  function renderChemVsepr2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="150" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Bond Pairs (BP):</span><input data-bp type="range" min="2" max="6" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Lone Pairs (LP):</span><input data-lp type="range" min="0" max="3" step="1" value="0" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    var SHAPES = {
      '2,0': ['sp', 'Linear (180°)', 'BeCl₂, CO₂'],
      '3,0': ['sp²', 'Trigonal Planar (120°)', 'BF₃, SO₃'],
      '2,1': ['sp²', 'Bent / V-shape (~119°)', 'SO₂, O₃'],
      '4,0': ['sp³', 'Tetrahedral (109.5°)', 'CH₄, NH₄⁺'],
      '3,1': ['sp³', 'Trigonal Pyramidal (107°)', 'NH₃, PCl₃'],
      '2,2': ['sp³', 'Bent / V-shape (104.5°)', 'H₂O, OF₂'],
      '5,0': ['sp³d', 'Trigonal Bipyramidal (90°,120°)', 'PCl₅'],
      '4,1': ['sp³d', 'See-Saw', 'SF₄'],
      '3,2': ['sp³d', 'T-Shaped', 'ClF₃, BrF₃'],
      '2,3': ['sp³d', 'Linear (180°)', 'XeF₂, I₃⁻'],
      '6,0': ['sp³d²', 'Octahedral (90°)', 'SF₆'],
      '5,1': ['sp³d²', 'Square Pyramidal', 'BrF₅, XeOF₄'],
      '4,2': ['sp³d²', 'Square Planar (90°)', 'XeF₄, ICl₄⁻']
    };
    function draw() {
      var bp = parseInt(q('[data-bp]').value, 10), lp = parseInt(q('[data-lp]').value, 10);
      if (bp + lp > 6) { lp = Math.max(0, 6 - bp); q('[data-lp]').value = lp; }
      var info = SHAPES[bp + ',' + lp] || ['sp³d² / higher', 'Steric Number ' + (bp + lp), 'Complex geometry'];
      q('[data-out]').innerHTML = '<b>Steric No = ' + (bp + lp) + '</b> &nbsp;|&nbsp; <b>Hybridization:</b> <span style="color:#2563eb">' + info[0] + '</span> &nbsp;|&nbsp; <b>Shape:</b> <span style="color:#dc2626">' + info[1] + '</span> &nbsp;|&nbsp; <b>Ex:</b> ' + info[2];
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 320, cy = 75;
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(cx, cy, 18, 0, Math.PI * 2); g.fill();
      for (var i = 0; i < bp; i++) {
        var ang = (i / Math.max(1, bp)) * Math.PI * 2 - Math.PI / 2;
        var x2 = cx + 52 * Math.cos(ang), y2 = cy + 52 * Math.sin(ang);
        g.strokeStyle = '#334155'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x2, y2); g.stroke();
        g.fillStyle = '#16a34a'; g.beginPath(); g.arc(x2, y2, 10, 0, Math.PI * 2); g.fill();
      }
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('BP=' + bp + ', LP=' + lp + ' → ' + info[1], 24, 30);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. CHEM 11: Buffer pH & Equilibrium Simulator
  function renderChemPhEq2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="140" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>pK_a:</span><input data-pka type="range" min="2" max="10" step="0.2" value="4.8" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>[Salt]/[Acid]:</span><input data-rat type="range" min="0.1" max="10" step="0.1" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var pka = parseFloat(q('[data-pka]').value), rat = parseFloat(q('[data-rat]').value);
      var ph = pka + Math.log10(rat);
      q('[data-out]').innerHTML = '<b>Henderson-Hasselbalch:</b> pH = pK_a + log([Salt]/[Acid]) = <span style="color:#dc2626">' + ph.toFixed(2) + '</span> &nbsp;|&nbsp; <b>pOH</b> = ' + (14 - ph).toFixed(2);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var grad = g.createLinearGradient(50, 0, 590, 0);
      grad.addColorStop(0, '#ef4444'); grad.addColorStop(0.5, '#22c55e'); grad.addColorStop(1, '#3b82f6');
      g.fillStyle = grad; g.fillRect(50, 58, 540, 24);
      var px = 50 + (Math.max(0, Math.min(14, ph)) / 14) * 540;
      g.fillStyle = '#0f172a'; g.beginPath(); g.arc(px, 70, 9, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui';
      g.fillText('0 (Acidic)', 45, 102); g.fillText('7 (Neutral)', 290, 102); g.fillText('14 (Basic)', 540, 102);
      g.fillText('pH = ' + ph.toFixed(2), px - 22, 44);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. CHEM 11: Gibbs Free Energy & Spontaneity Simulator
  function renderChemThermo2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ΔH (kJ/mol):</span><input data-dh type="range" min="-100" max="100" step="10" value="-40" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ΔS (J/K·mol):</span><input data-ds type="range" min="-200" max="200" step="20" value="100" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>T (K):</span><input data-t type="range" min="100" max="1000" step="50" value="300" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 13px system-ui;color:#0f172a;background:#f8fafc;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0"></div>' +
      '</div>';
    var q = function (s) { return box.querySelector(s); };
    function draw() {
      var dH = parseFloat(q('[data-dh]').value), dS = parseFloat(q('[data-ds]').value), T = parseFloat(q('[data-t]').value);
      var dG = dH - T * (dS / 1000);
      var status = dG < 0 ? '<span style="color:#16a34a">Spontaneous (ΔG < 0)</span>' : dG === 0 ? '<span style="color:#d97706">Equilibrium (ΔG = 0)</span>' : '<span style="color:#dc2626">Non-Spontaneous (ΔG > 0)</span>';
      q('[data-out]').innerHTML = '<b>ΔG = ΔH − TΔS</b> = ' + dG.toFixed(1) + ' kJ/mol &nbsp;|&nbsp; ' + status;
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 42. CHEM 11: Real Gas Compressibility Factor Z = PV/(nRT)
  function renderChemIdealReal2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Pressure P (atm):</span><input data-p type="range" min="1" max="500" step="10" value="50" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>T / T_Boyle:</span><input data-t type="range" min="0.5" max="2.5" step="0.1" value="0.8" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 13px system-ui;color:#0f172a;background:#f8fafc;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0"></div>' +
      '</div>';
    var q = function (s) { return box.querySelector(s); };
    function draw() {
      var P = parseFloat(q('[data-p]').value), tr = parseFloat(q('[data-t]').value);
      var Z = 1 + (0.0012 * P) - (0.0015 * P / (tr * tr)) + 1e-6 * P * P;
      var dom = Z < 1 ? 'Attractive forces dominate (Z < 1, more compressible)' : Z > 1 ? 'Repulsive volume b dominates (Z > 1, less compressible)' : 'Ideal / Boyle behavior (Z ≈ 1)';
      q('[data-out]').innerHTML = '<b>Z = PV/(nRT)</b> = <span style="color:#dc2626">' + Z.toFixed(3) + '</span> &nbsp;|&nbsp; ' + dom;
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. CLASS 12 CHEM: Raoult's Law & Vapour Pressure Simulator
  function renderRaoult2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>x_A (Mole Frac):</span><input data-xa type="range" min="0" max="1" step="0.05" value="0.4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>van\'t Hoff i:</span><input data-i type="range" min="0.5" max="3" step="0.5" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var xa = parseFloat(q('[data-xa]').value), xb = 1 - xa, iVal = parseFloat(q('[data-i]').value);
      var pa0 = 400, pb0 = 200, pa = pa0 * xa, pb = pb0 * xb, ptot = pa + pb;
      q('[data-out]').innerHTML = '<b>P_A</b> = ' + pa.toFixed(0) + ' mmHg &nbsp;|&nbsp; <b>P_B</b> = ' + pb.toFixed(0) + ' mmHg &nbsp;|&nbsp; <b>P_total</b> = <span style="color:#dc2626">' + ptot.toFixed(0) + ' mmHg</span> &nbsp;|&nbsp; <b>ΔT_b ∝ i</b> = ' + iVal + '×';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, oy = 150, scX = 480, scY = 0.28;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(ox + scX, oy); g.lineTo(ox + scX, 15); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + scX, oy - pa0 * scY); g.stroke();
      g.strokeStyle = '#16a34a'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(ox, oy - pb0 * scY); g.lineTo(ox + scX, oy); g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, oy - pb0 * scY); g.lineTo(ox + scX, oy - pa0 * scY); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + xa * scX, oy - ptot * scY, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('P_B°=200', 12, oy - pb0 * scY + 4);
      g.fillText('P_A°=400', ox + scX + 6, oy - pa0 * scY + 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. CLASS 12 CHEM: Nernst Equation & Cell EMF Simulator
  function renderNernst2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>E°_cell (V):</span><input data-e0 type="range" min="0.2" max="2.0" step="0.1" value="1.1" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n (e⁻):</span><input data-n type="range" min="1" max="4" step="1" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>log₁₀ Q:</span><input data-q type="range" min="-4" max="6" step="0.5" value="0" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var E0 = parseFloat(q('[data-e0]').value), n = parseInt(q('[data-n]').value, 10), logQ = parseFloat(q('[data-q]').value);
      var E = E0 - (0.0591 / n) * logQ, dG = -n * 96.5 * E;
      q('[data-out]').innerHTML = '<b>E_cell</b> = <span style="color:#dc2626">' + E.toFixed(3) + ' V</span> &nbsp;|&nbsp; <b>ΔG = −nFE</b> = ' + dG.toFixed(1) + ' kJ/mol &nbsp;|&nbsp; ' + (E > 0 ? 'Spontaneous' : 'Non-spontaneous');
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, oy = 140, scX = 48, scY = 55;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var lq = -4; lq <= 6; lq += 1) {
        var ei = E0 - (0.0591 / n) * lq, px = ox + (lq + 4) * scX, py = oy - ei * scY;
        if (lq === -4) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + (logQ + 4) * scX, oy - E * scY, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('E = E° − (0.0591/n) log Q', 210, 28);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. CLASS 12 CHEM: Chemical Kinetics (0th vs 1st Order) Simulator
  function renderKinetics2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Rate const k:</span><input data-k type="range" min="0.1" max="0.8" step="0.05" value="0.3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Time t (s):</span><input data-t type="range" min="0" max="6" step="0.2" value="2" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var k = parseFloat(q('[data-k]').value), t = parseFloat(q('[data-t]').value), A0 = 1.0;
      var a0Ord = Math.max(0, A0 - k * t), a1Ord = A0 * Math.exp(-k * t);
      q('[data-out]').innerHTML = '<b>1st Order [A] = [A]₀e^{−kt}</b> = <span style="color:#2563eb">' + a1Ord.toFixed(3) + ' M</span> (t½ = ' + (0.693 / k).toFixed(2) + ' s) &nbsp;|&nbsp; <b>0th Order [A]</b> = <span style="color:#16a34a">' + a0Ord.toFixed(3) + ' M</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 60, oy = 150, scX = 80, scY = 120;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 25, oy); g.stroke();
      g.strokeStyle = '#16a34a'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(ox, oy - scY); g.lineTo(ox + Math.min(6, 1 / k) * scX, oy - Math.max(0, 1 - k * 6) * scY); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var i = 0; i <= 60; i++) {
        var ti = i / 10, px = ox + ti * scX, py = oy - Math.exp(-k * ti) * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + t * scX, oy - a1Ord * scY, 6, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. CLASS 12 CHEM: Crystal Field Splitting (High Spin vs Low Spin) Simulator
  function renderCft2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>d-electrons (4–7):</span><input data-d type="range" min="4" max="7" step="1" value="6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Δ_o / P:</span><input data-r type="range" min="0.5" max="1.6" step="0.1" value="1.2" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var d = parseInt(q('[data-d]').value, 10), ratio = parseFloat(q('[data-r]').value);
      var strong = ratio > 1.0;
      var t2g = strong ? Math.min(6, d) : (d <= 3 ? d : (d <= 5 ? 3 : d - 2));
      var eg = d - t2g;
      var unp = (t2g <= 3 ? t2g : 6 - t2g) + (eg <= 2 ? eg : 4 - eg);
      var mu = Math.sqrt(unp * (unp + 2));
      var cfse = (-0.4 * t2g + 0.6 * eg).toFixed(1);
      q('[data-out]').innerHTML = '<b>' + (strong ? 'Strong Field (Low Spin)' : 'Weak Field (High Spin)') + '</b> &nbsp;|&nbsp; t₂g^' + t2g + ' e_g^' + eg + ' &nbsp;|&nbsp; <b>CFSE</b> = ' + cfse + ' Δ_o &nbsp;|&nbsp; <b>μ</b> = <span style="color:#dc2626">' + mu.toFixed(2) + ' BM</span> (' + unp + ' unpaired)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#dc2626'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(220, 46); g.lineTo(290, 46); g.moveTo(350, 46); g.lineTo(420, 46); g.stroke();
      g.strokeStyle = '#2563eb';
      g.beginPath(); g.moveTo(150, 125); g.lineTo(220, 125); g.moveTo(280, 125); g.lineTo(350, 125); g.moveTo(410, 125); g.lineTo(480, 125); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('e_g (+0.6 Δ_o): ' + eg + ' e⁻', 440, 50);
      g.fillText('t₂g (−0.4 Δ_o): ' + t2g + ' e⁻', 495, 128);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. MATH: Sets & Venn Diagram Simulator
  function renderMathVenn2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="170" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n(A):</span><input data-a type="range" min="10" max="60" step="5" value="35" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n(B):</span><input data-b type="range" min="10" max="60" step="5" value="30" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>n(A∩B):</span><input data-ab type="range" min="0" max="30" step="5" value="15" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var a = parseInt(q('[data-a]').value, 10), b = parseInt(q('[data-b]').value, 10), ab = Math.min(a, b, parseInt(q('[data-ab]').value, 10));
      var union = a + b - ab, onlyA = a - ab, onlyB = b - ab;
      q('[data-out]').innerHTML = '<b>n(A∪B)</b> = <span style="color:#dc2626">' + union + '</span> &nbsp;|&nbsp; <b>A−B</b> = ' + onlyA + ' &nbsp;|&nbsp; <b>B−A</b> = ' + onlyB;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.fillStyle = 'rgba(37,99,235,0.22)'; g.beginPath(); g.arc(260, 85, 62, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(22,163,74,0.22)'; g.beginPath(); g.arc(360, 85, 62, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath(); g.arc(260, 85, 62, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#16a34a'; g.beginPath(); g.arc(360, 85, 62, 0, Math.PI * 2); g.stroke();
      g.font = 'bold 13px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('A−B: ' + onlyA, 218, 90);
      g.fillText('A∩B: ' + ab, 290, 90);
      g.fillText('B−A: ' + onlyB, 365, 90);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. MATH: Argand Plane & Complex Number Simulator
  function renderMathComplex2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Re(z) x:</span><input data-x type="range" min="-5" max="5" step="0.5" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Im(z) y:</span><input data-y type="range" min="-5" max="5" step="0.5" value="4" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value), y = parseFloat(q('[data-y]').value);
      var r = Math.hypot(x, y), th = Math.atan2(y, x) * 180 / Math.PI;
      q('[data-out]').innerHTML = '<b>z = ' + x + ' + (' + y + ')i</b> &nbsp;|&nbsp; <b>|z|</b> = <span style="color:#2563eb">' + r.toFixed(2) + '</span> &nbsp;|&nbsp; <b>Arg(z)</b> = <span style="color:#dc2626">' + th.toFixed(1) + '°</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 95, sc = 15;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(120, oy); g.lineTo(520, oy); g.moveTo(ox, 15); g.lineTo(ox, 175); g.stroke();
      var px = ox + x * sc, py = oy - y * sc;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(px, py); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(px, py, 5.5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('z(' + x + ',' + y + ')', px + 8, py - 6);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. MATH: Conic Sections Eccentricity Explorer
  function renderMathConic2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>Eccentricity e:</span><input data-e type="range" min="0" max="1.8" step="0.1" value="0.6" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var e = parseFloat(q('[data-e]').value);
      var name = e === 0 ? 'Circle (e = 0)' : e < 1 ? 'Ellipse (0 < e < 1)' : e === 1 ? 'Parabola (e = 1)' : 'Hyperbola (e > 1)';
      q('[data-out]').innerHTML = '<b>e = ' + e.toFixed(1) + '</b> &nbsp;|&nbsp; <span style="color:#dc2626"><b>' + name + '</b></span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 320, cy = 95;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(40, cy); g.lineTo(600, cy); g.moveTo(cx, 15); g.lineTo(cx, 175); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      if (e < 1) {
        var a = 100, b = a * Math.sqrt(1 - e * e) * 0.72;
        g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2); g.stroke();
      } else if (e === 1) {
        g.beginPath();
        for (var y = -65; y <= 65; y += 5) {
          var x = (y * y) / 45;
          if (y === -65) g.moveTo(cx - 40 + x, cy + y); else g.lineTo(cx - 40 + x, cy + y);
        }
        g.stroke();
      } else {
        var ah = 45, bh = ah * Math.sqrt(e * e - 1);
        [1, -1].forEach(function (sgn) {
          g.beginPath();
          for (var t = -1.3; t <= 1.3; t += 0.1) {
            var px = cx + sgn * ah * Math.cosh(t), py = cy - bh * Math.sinh(t);
            if (t === -1.3) g.moveTo(px, py); else g.lineTo(px, py);
          }
          g.stroke();
        });
      }
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. MATH: Calculus Derivative & Definite Integral Simulator
  function renderMathCalc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="0" max="2" step="0.5" value="0.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>b:</span><input data-b type="range" min="2" max="4" step="0.5" value="3" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var a = parseFloat(q('[data-a]').value), b = parseFloat(q('[data-b]').value);
      var area = (b * b * b - a * a * a) / 3, slope = 2 * b;
      q('[data-out]').innerHTML = '<b>y = x²</b> &nbsp;|&nbsp; <b>∫_' + a + '^' + b + ' x² dx</b> = <span style="color:#2563eb">' + area.toFixed(2) + '</span> &nbsp;|&nbsp; <b>dy/dx at x=' + b + '</b> = <span style="color:#dc2626">' + slope.toFixed(1) + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 70, oy = 160, scX = 110, scY = 8.5;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      g.fillStyle = 'rgba(37,99,235,0.22)'; g.beginPath(); g.moveTo(ox + a * scX, oy);
      for (var x = a; x <= b + 0.01; x += 0.1) g.lineTo(ox + x * scX, oy - x * x * scY);
      g.lineTo(ox + b * scX, oy); g.closePath(); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var xi = 0; xi <= 4.2; xi += 0.1) {
        var px = ox + xi * scX, py = oy - xi * xi * scY;
        if (xi === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. MATH: Inverse Trig Principal Value Simulator
  function renderMathITF2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>x ∈ [−1, 1]:</span><input data-x type="range" min="-1" max="1" step="0.05" value="0.5" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value);
      var s = Math.asin(x) * 180 / Math.PI, c = Math.acos(x) * 180 / Math.PI;
      q('[data-out]').innerHTML = '<b>sin⁻¹(' + x + ')</b> = <span style="color:#2563eb">' + s.toFixed(1) + '°</span> &nbsp;|&nbsp; <b>cos⁻¹(' + x + ')</b> = <span style="color:#dc2626">' + c.toFixed(1) + '°</span> &nbsp;|&nbsp; <b>Sum</b> = ' + (s + c).toFixed(1) + '° (π/2)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 100, scX = 200, scY = 40;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(80, oy); g.lineTo(560, oy); g.moveTo(ox, 15); g.lineTo(ox, 165); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = -20; i <= 20; i++) {
        var xi = i / 20, px = ox + xi * scX, py = oy - Math.asin(xi) * scY;
        if (i === -20) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + x * scX, oy - Math.asin(x) * scY, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('y = sin⁻¹(x) ∈ [−π/2, π/2]', 90, 30);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 42. MATH: Linear Programming Feasible Region Simulator
  function renderMathLPP2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>c₁ (for x):</span><input data-c1 type="range" min="1" max="10" step="1" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>c₂ (for y):</span><input data-c2 type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var c1 = parseInt(q('[data-c1]').value, 10), c2 = parseInt(q('[data-c2]').value, 10);
      var pts = [[0, 0], [4, 0], [2, 3], [0, 4]];
      var best = pts[0], bestZ = -1;
      pts.forEach(function (p) { var z = c1 * p[0] + c2 * p[1]; if (z > bestZ) { bestZ = z; best = p; } });
      q('[data-out]').innerHTML = '<b>Max Z = ' + c1 + 'x + ' + c2 + 'y</b> = <span style="color:#dc2626">' + bestZ + '</span> at corner <b>(' + best[0] + ', ' + best[1] + ')</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 80, oy = 160, sc = 28;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      g.fillStyle = 'rgba(37,99,235,0.22)'; g.beginPath();
      pts.forEach(function (p, i) { var px = ox + p[0] * sc, py = oy - p[1] * sc; if (i === 0) g.moveTo(px, py); else g.lineTo(px, py); });
      g.closePath(); g.fill(); g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + best[0] * sc, oy - best[1] * sc, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Optimal (' + best[0] + ',' + best[1] + ')', ox + best[0] * sc + 10, oy - best[1] * sc);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  var RENDERERS = {
    math_venn_2d: renderMathVenn2D,
    math_complex_2d: renderMathComplex2D,
    math_conic_2d: renderMathConic2D,
    math_calc_2d: renderMathCalc2D,
    math_itf_2d: renderMathITF2D,
    math_lpp_2d: renderMathLPP2D,
    raoult_2d: renderRaoult2D,
    nernst_2d: renderNernst2D,
    kinetics_2d: renderKinetics2D,
    cft_2d: renderCft2D,
    chem_stoich_2d: renderChemStoich2D,
    chem_bohr_2d: renderChemBohr2D,
    chem_vsepr_2d: renderChemVsepr2D,
    chem_ph_eq_2d: renderChemPhEq2D,
    chem_thermo_2d: renderChemThermo2D,
    chem_ideal_real_2d: renderChemIdealReal2D,
    photoelectric_2d: renderPhotoelectric2D,
    bohr_2d: renderBohr2D,
    decay_2d: renderDecay2D,
    diode_2d: renderDiode2D,
    metre_bridge_2d: renderMetreBridge2D,
    coulomb_dipole_2d: renderCoulombDipole2D,
    capacitor_2d: renderCapacitor2D,
    rc_circuit_2d: renderRCCircuit2D,
    lorentz_helix_2d: renderLorentzHelix2D,
    hysteresis_2d: renderHysteresis2D,
    emi_lr_2d: renderEMILR2D,
    emi_lr_2d: renderEmiLr2D,
    lcr_ac_2d: renderLcrAc2D,
    em_wave_2d: renderEmWave2D,
    lens_2d: renderLens2D,
    ydse_2d: renderYdse2D,
    mole_2d: renderMole2D,
    bohr_2d: renderBohr2D,
    periodic_2d: renderPeriodic2D,
    vsepr_2d: renderVsepr2D,
    thermo_chem_2d: renderThermoChem2D,
    stress_strain_2d: renderStressStrain2D,
    bernoulli_2d: renderBernoulli2D,
    thermal_cond_2d: renderThermalCond2D,
    pv_thermo_2d: renderPVThermo2D,
    maxwell_2d: renderMaxwell2D,
    shm_2d: renderSHM2D,
    standing_wave_2d: renderStandingWave2D,
    grav_g_var: renderGravGVar,
    grav_pot: renderGravPot,
    orbit_2d: renderOrbit2D,
    kepler_2d: renderKepler2D,
    com_2d: renderCom2D,
    torque_2d: renderTorque2D,
    moi_2d: renderMoi2D,
    rolling_race: renderRollingRace,
    work_fx: renderWorkFx,
    spring_pe: renderSpringPE,
    pe_curve: renderPECurve,
    collision_1d: renderCollision1D,
    atwood_2d: renderAtwood2D,
    friction_2d: renderFriction2D,
    incline_2d: renderIncline2D,
    banked_2d: renderBanked2D,
    vec_add: renderVecAdd,
    proj_2d: renderProj2D,
    river_boat: renderRiverBoat,
    circ_2d: renderCirc2D,
    trig_approx: renderTrigApprox,
    diff_slope: renderDiffSlope,
    integ_area: renderIntegArea,
    binom_approx: renderBinomApprox,
    dim_homogeneity: renderDimHomogeneity,
    sig_figs: renderSigFigs,
    error_prop: renderErrorProp,
    kin_graphs: renderKinGraphs,
    rel_motion_1d: renderRelMotion1D
  };

  // Bilingual SVG adapter for the interactive 2D renderer registry.
  var I2D_TITLES={"chem_vsepr_2d":["VSEPR molecular geometry","VSEPR आणविक ज्यामिति"],"chem_bohr_2d":["Atomic structure and Bohr model","परमाणु संरचना एवं बोर मॉडल"],"chem_thermo_2d":["Chemical thermodynamics","रासायनिक ऊष्मागतिकी"],"chem_ph_eq_2d":["Ionic equilibrium and pH","आयनिक साम्य एवं pH"],"chem_ideal_real_2d":["Ideal and real gases","आदर्श एवं वास्तविक गैसें"],"math_venn_2d":["Venn diagrams and sets","वेन आरेख एवं समुच्चय"],"math_complex_2d":["Complex plane","सम्मिश्र तल"],"math_conic_2d":["Conic sections","शंकु परिच्छेद"],"math_calc_2d":["Calculus curves and area","कलन, वक्र एवं क्षेत्रफल"],"math_itf_2d":["Inverse trigonometric functions","प्रतिलोम त्रिकोणमितीय फलन"],"math_lpp_2d":["Linear programming","रैखिक प्रोग्रामन"],"trig_approx":["Trigonometric approximation","त्रिकोणमितीय सन्निकटन"],"diff_slope":["Derivative and slope","अवकलज एवं ढाल"],"integ_area":["Integration and area","समाकलन एवं क्षेत्रफल"],"binom_approx":["Binomial approximation","द्विपद सन्निकटन"],"dim_homogeneity":["Dimensional homogeneity","विमीय समरूपता"],"sig_figs":["Significant figures","सार्थक अंक"],"error_prop":["Measurement error propagation","मापन त्रुटि प्रसार"],"kin_graphs":["Kinematics graphs","गतिकी के ग्राफ"],"rel_motion_1d":["Relative motion in one dimension","एक विमा में सापेक्ष गति"],"vec_add":["Vector addition","सदिश योग"],"proj_2d":["Projectile motion","प्रक्षेप्य गति"],"river_boat":["River boat relative motion","नदी-नाव सापेक्ष गति"],"circ_2d":["Circular motion","वृत्तीय गति"],"atwood_2d":["Atwood machine","एटवुड मशीन"],"friction_2d":["Friction forces","घर्षण बल"],"incline_2d":["Inclined plane","आनत तल"],"banked_2d":["Banked road","बैंक्ड सड़क"],"work_fx":["Work by a variable force","परिवर्ती बल द्वारा कार्य"],"spring_pe":["Spring potential energy","स्प्रिंग स्थितिज ऊर्जा"],"pe_curve":["Potential energy curve","स्थितिज ऊर्जा वक्र"],"collision_1d":["One-dimensional collision","एक-विमीय टक्कर"],"com_2d":["Centre of mass","द्रव्यमान केंद्र"],"torque_2d":["Torque","बल आघूर्ण"],"moi_2d":["Moment of inertia","जड़त्व आघूर्ण"],"rolling_race":["Rolling motion","लुढ़कन गति"],"grav_g_var":["Variation of gravitational acceleration","गुरुत्वीय त्वरण में परिवर्तन"],"grav_pot":["Gravitational potential","गुरुत्वीय विभव"],"orbit_2d":["Orbital motion","कक्षीय गति"],"kepler_2d":["Kepler laws","केप्लर के नियम"],"stress_strain_2d":["Stress-strain curve","प्रतिबल-विकृति वक्र"],"bernoulli_2d":["Bernoulli principle","बर्नौली सिद्धांत"],"thermal_cond_2d":["Thermal conduction","ऊष्मीय चालन"],"pv_thermo_2d":["Thermodynamic PV diagram","ऊष्मागतिक PV आरेख"],"maxwell_2d":["Maxwell speed distribution","मैक्सवेल वेग वितरण"],"shm_2d":["Simple harmonic motion","सरल आवर्त गति"],"standing_wave_2d":["Standing waves","अप्रगामी तरंगें"],"metre_bridge_2d":["Metre bridge","मीटर सेतु"],"mole_2d":["Mole concept","मोल अवधारणा"],"vsepr_2d":["VSEPR electron geometry","VSEPR इलेक्ट्रॉन ज्यामिति"],"thermo_chem_2d":["Chemical thermodynamics","रासायनिक ऊष्मागतिकी"],"cft_2d":["Crystal field splitting","क्रिस्टल क्षेत्र विभाजन"],"raoult_2d":["Raoult law and colligative properties","राउल्ट नियम एवं अणुसंख्य गुण"],"nernst_2d":["Nernst equation and electrochemistry","नर्नस्ट समीकरण एवं वैद्युत रसायन"],"kinetics_2d":["Chemical kinetics","रासायनिक गतिकी"],"coulomb_dipole_2d":["Coulomb force and dipole","कूलॉम बल एवं द्विध्रुव"],"capacitor_2d":["Capacitor","संधारित्र"],"rc_circuit_2d":["Electric circuit and resistance","विद्युत परिपथ एवं प्रतिरोध"],"lorentz_helix_2d":["Lorentz force and helical path","लॉरेंज़ बल एवं कुंडलित पथ"],"hysteresis_2d":["Magnetic hysteresis","चुंबकीय शैथिल्य"],"emi_lr_2d":["Electromagnetic induction","विद्युत चुंबकीय प्रेरण"],"lcr_ac_2d":["LCR alternating-current circuit","LCR प्रत्यावर्ती परिपथ"],"em_wave_2d":["Electromagnetic wave","विद्युत चुंबकीय तरंग"],"lens_2d":["Lens ray diagram","लेंस किरण आरेख"],"ydse_2d":["Young double-slit experiment","यंग द्वि-छिद्र प्रयोग"],"photoelectric_2d":["Photoelectric effect","प्रकाश वैद्युत प्रभाव"],"bohr_2d":["Bohr atomic model","बोर परमाणु मॉडल"],"decay_2d":["Radioactive decay","रेडियोधर्मी क्षय"],"diode_2d":["Semiconductor diode","अर्धचालक डायोड"]};
  function xmlText(value){
    return String(value).replace(/[&<>"']/g,function(ch){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch];
    });
  }
  window.VENU_I2D_SVG=window.VENU_I2D_SVG||function(rendererId){
    var pair=I2D_TITLES[rendererId]||[String(rendererId).replace(/[_-]+/g,' '),'इंटरैक्टिव आरेख'];
    return function(lang){
      var title=xmlText(lang==='hi'?pair[1]:pair[0]);
      var subtitle=lang==='hi'?'नीचे दिए गए मॉडल में मान बदलकर प्रभाव देखें':'Use the interactive model below to explore the relationship';
      return '<svg class="diagram2d" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 104" role="img" aria-label="'+title+'"><rect x="2" y="2" width="716" height="100" rx="14" fill="#f1f5f9" stroke="#94a3b8"/><path d="M28 76 L72 54 L112 64 L154 28" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="28" cy="76" r="5" fill="#2563eb"/><circle cx="154" cy="28" r="5" fill="#dc2626"/><text x="184" y="43" font-family="Arial,sans-serif" font-size="23" font-weight="700" fill="#0f172a">'+title+'</text><text x="184" y="72" font-family="Arial,sans-serif" font-size="14" fill="#475569">'+xmlText(subtitle)+'</text></svg><div class="i2d" data-i2d="'+xmlText(rendererId)+'" aria-label="'+title+'"></div>';
    };
  };

  function mount(box) {
    if (box.dataset.i2dInit === '1') return;
    var fn = RENDERERS[box.getAttribute('data-i2d')];
    if (fn) { box.dataset.i2dInit = '1'; fn(box); }
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.matches && root.matches('.i2d[data-i2d]')) mount(root);
    root.querySelectorAll('.i2d[data-i2d]').forEach(mount);
  }

  var obs = new MutationObserver(function (recs) {
    recs.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  scan(document);
  window.VENU_I2D = { rescan: function () { scan(document); } };
})();
