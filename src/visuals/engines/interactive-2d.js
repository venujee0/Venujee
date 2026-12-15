// Interactive 2D SVG/Canvas Diagrams with topic-specific sliders for Venu JEE.
(function () {
  'use strict';

  function isHi() {
    return !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
  }

  // --- Global HiDPI Clarity Engine + Crisp Vector Helpers + Frame-by-Frame Player ---
  function prepCanvas(cv) {
    if (!cv || cv.dataset.venuHidpi === '1') return cv;
    var lw = parseInt(cv.getAttribute('width'), 10) || cv.width || 640;
    var lh = parseInt(cv.getAttribute('height'), 10) || cv.height || 270;
    var dpr = Math.max(2, Math.min(window.devicePixelRatio || 2, 3));
    cv.width = lw * dpr;
    cv.height = lh * dpr;
    cv.dataset.venuHidpi = '1';
    var origGetContext = cv.getContext.bind(cv);
    cv.getContext = function (type, opts) {
      var ctx = origGetContext(type, opts);
      if (type === '2d' && ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.imageSmoothingEnabled = true;
        if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
      }
      return ctx;
    };
    try {
      Object.defineProperty(cv, 'width', { get: function () { return lw; }, configurable: true });
      Object.defineProperty(cv, 'height', { get: function () { return lh; }, configurable: true });
    } catch (e) {}
    return cv;
  }

  function drawGrid(g, x, y, w, h, step) {
    step = step || 25;
    g.save();
    g.strokeStyle = '#e2e8f0';
    g.lineWidth = 0.8;
    g.beginPath();
    for (var gx = x; gx <= x + w; gx += step) {
      g.moveTo(gx, y); g.lineTo(gx, y + h);
    }
    for (var gy = y; gy <= y + h; gy += step) {
      g.moveTo(x, gy); g.lineTo(x + w, gy);
    }
    g.stroke();
    g.restore();
  }

  function drawArrow(g, x1, y1, x2, y2, color, lw, headLen) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 1.5) return;
    var ang = Math.atan2(dy, dx), hl = headLen || 8;
    g.save();
    g.strokeStyle = color;
    g.fillStyle = color;
    g.lineWidth = lw || 2.5;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2 - Math.cos(ang) * (hl * 0.65), y2 - Math.sin(ang) * (hl * 0.65));
    g.stroke();
    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(x2 - hl * Math.cos(ang - Math.PI / 6), y2 - hl * Math.sin(ang - Math.PI / 6));
    g.lineTo(x2 - hl * Math.cos(ang + Math.PI / 6), y2 - hl * Math.sin(ang + Math.PI / 6));
    g.closePath();
    g.fill();
    g.restore();
  }

  function drawPill(g, txt, x, y, bg, fg) {
    g.save();
    g.font = 'bold 11.5px system-ui';
    var tw = g.measureText(txt).width;
    var pw = tw + 14, ph = 20;
    g.fillStyle = bg || '#0f172a';
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, pw, ph, 999);
    else g.rect(x, y, pw, ph);
    g.fill();
    g.fillStyle = fg || '#fff';
    g.fillText(txt, x + 7, y + 14);
    g.restore();
  }

  function createFramePlayer(opts) {
    var hi = isHi();
    var host = opts.container;
    var dt = opts.dt || 0.1;
    var loop = !!opts.loop;
    var getMaxFrames = opts.getMaxFrames || function () { return 60; };
    var onRender = opts.onRender;

    var frame = typeof opts.initialFrame === 'number' ? opts.initialFrame : 0;
    var playing = false;
    var speed = 1;
    var rafId = 0;
    var lastTs = 0;
    var acc = 0;

    var bar = document.createElement('div');
    bar.setAttribute('data-frame-bar', '1');
    bar.style.cssText = 'display:grid;gap:7px;padding:9px 11px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;font:600 12px system-ui';
    bar.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">' +
        '<button type="button" data-play style="padding:5px 11px;border-radius:8px;border:none;background:#1d4ed8;color:#fff;font:700 12px system-ui;cursor:pointer;display:inline-flex;align-items:center;gap:4px">▶ ' + (hi ? 'चलाएं' : 'Play') + '</button>' +
        '<button type="button" data-prev title="' + (hi ? 'पिछला फ्रेम' : 'Previous Frame') + '" style="padding:5px 9px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:700 12px system-ui;cursor:pointer">◀ ' + (hi ? 'फ्रेम' : 'Frame') + '</button>' +
        '<button type="button" data-next title="' + (hi ? 'अगला फ्रेम' : 'Next Frame') + '" style="padding:5px 9px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:700 12px system-ui;cursor:pointer">' + (hi ? 'फ्रेम' : 'Frame') + ' ▶</button>' +
        '<button type="button" data-reset style="padding:5px 9px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#475569;font:700 12px system-ui;cursor:pointer">↺ ' + (hi ? 'रीसेट' : 'Reset') + '</button>' +
        '<span style="display:inline-flex;align-items:center;gap:3px;margin-left:auto">' +
          '<button type="button" data-spd="0.25" style="padding:3px 7px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:700 11px system-ui;cursor:pointer">0.25x</button>' +
          '<button type="button" data-spd="0.5" style="padding:3px 7px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:700 11px system-ui;cursor:pointer">0.5x</button>' +
          '<button type="button" data-spd="1" style="padding:3px 7px;border-radius:6px;border:1px solid #1d4ed8;background:#1d4ed8;color:#fff;font:700 11px system-ui;cursor:pointer">1x</button>' +
          '<button type="button" data-spd="2" style="padding:3px 7px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:700 11px system-ui;cursor:pointer">2x</button>' +
        '</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px">' +
        '<input type="range" data-scrub min="0" max="60" step="1" value="0" style="flex:1;accent-color:#1d4ed8;cursor:pointer">' +
        '<span data-badge style="padding:3px 9px;border-radius:999px;background:#0f172a;color:#fff;font:700 11.5px ui-monospace,monospace;font-variant-numeric:tabular-nums;white-space:nowrap"></span>' +
      '</div>';

    host.appendChild(bar);

    var btnPlay = bar.querySelector('[data-play]');
    var btnPrev = bar.querySelector('[data-prev]');
    var btnNext = bar.querySelector('[data-next]');
    var btnReset = bar.querySelector('[data-reset]');
    var scrub = bar.querySelector('[data-scrub]');
    var badge = bar.querySelector('[data-badge]');
    var spdBtns = bar.querySelectorAll('[data-spd]');

    function updatePlayBtn() {
      btnPlay.innerHTML = playing ? ('⏸ ' + (hi ? 'रोकें' : 'Pause')) : ('▶ ' + (hi ? 'चलाएं' : 'Play'));
      btnPlay.style.background = playing ? '#dc2626' : '#1d4ed8';
    }

    function clampFrame() {
      var maxF = Math.max(1, Math.round(getMaxFrames()));
      scrub.max = String(maxF);
      if (frame > maxF) frame = loop ? 0 : maxF;
      if (frame < 0) frame = 0;
      scrub.value = String(frame);
      badge.textContent = (hi ? 'फ्रेम ' : 'Frame ') + frame + '/' + maxF + ' · t=' + (frame * dt).toFixed(2) + 's';
      return maxF;
    }

    function renderNow() {
      var maxF = clampFrame();
      onRender(frame, frame * dt, maxF);
    }

    function stop() {
      playing = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      updatePlayBtn();
    }

    function tick(ts) {
      if (!playing) return;
      if (!document.body.contains(bar)) { stop(); return; }
      if (!lastTs) lastTs = ts;
      var elapsed = Math.min(0.1, (ts - lastTs) / 1000) * speed;
      lastTs = ts;
      acc += elapsed;
      while (acc >= dt) {
        acc -= dt;
        var maxF = Math.max(1, Math.round(getMaxFrames()));
        if (frame < maxF) {
          frame++;
        } else if (loop) {
          frame = 0;
        } else {
          stop();
          break;
        }
      }
      renderNow();
      if (playing) rafId = requestAnimationFrame(tick);
    }

    btnPlay.addEventListener('click', function () {
      if (playing) {
        stop();
      } else {
        var maxF = Math.max(1, Math.round(getMaxFrames()));
        if (!loop && frame >= maxF) frame = 0;
        playing = true;
        lastTs = 0;
        acc = 0;
        updatePlayBtn();
        rafId = requestAnimationFrame(tick);
      }
    });

    btnPrev.addEventListener('click', function () {
      stop();
      var maxF = Math.max(1, Math.round(getMaxFrames()));
      frame = frame > 0 ? frame - 1 : (loop ? maxF : 0);
      renderNow();
    });

    btnNext.addEventListener('click', function () {
      stop();
      var maxF = Math.max(1, Math.round(getMaxFrames()));
      frame = frame < maxF ? frame + 1 : (loop ? 0 : maxF);
      renderNow();
    });

    btnReset.addEventListener('click', function () {
      stop();
      frame = 0;
      renderNow();
    });

    scrub.addEventListener('input', function () {
      stop();
      frame = parseInt(scrub.value, 10) || 0;
      renderNow();
    });

    spdBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        speed = parseFloat(b.getAttribute('data-spd')) || 1;
        spdBtns.forEach(function (x) {
          x.style.background = '#fff'; x.style.color = '#334155'; x.style.borderColor = '#cbd5e1';
        });
        b.style.background = '#1d4ed8'; b.style.color = '#fff'; b.style.borderColor = '#1d4ed8';
      });
    });

    return {
      render: renderNow,
      reset: function () { stop(); frame = 0; renderNow(); },
      setFrame: function (f) { stop(); frame = f; renderNow(); }
    };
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
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="295" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>u (m/s):</span><input data-u type="range" min="-10" max="15" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>a (m/s²):</span><input data-a type="range" min="-6" max="6" step="0.5" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>T_max (s):</span><input data-t type="range" min="2" max="8" step="0.5" value="5" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';

    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.1;

    function drawFrame(frame, curT) {
      var u = parseFloat(q('[data-u]').value), a = parseFloat(q('[data-a]').value), Tmax = parseFloat(q('[data-t]').value);
      var tNow = Math.min(curT, Tmax);
      var vNow = u + a * tNow, sNow = u * tNow + 0.5 * a * tNow * tNow;
      q('[data-out]').innerHTML =
        '<b>t</b> = ' + tNow.toFixed(2) + ' s &nbsp;|&nbsp; ' +
        '<b style="color:#2563eb">v(t) = ' + vNow.toFixed(1) + ' m/s</b> &nbsp;|&nbsp; ' +
        '<b style="color:#16a34a">x(t) = ' + sNow.toFixed(1) + ' m</b> &nbsp;|&nbsp; ' +
        '<b>a</b> = ' + a + ' m/s²';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);

      // Top 1D Track (0 to 80 m)
      drawGrid(g, 20, 10, 600, 68, 25);
      g.strokeStyle = '#475569'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(40, 56); g.lineTo(600, 56); g.stroke();
      var minX = -30, maxX = 110;
      var map1D = function (xm) { return 40 + ((xm - minX) / (maxX - minX)) * 560; };
      g.fillStyle = '#64748b'; g.font = '600 10.5px system-ui';
      for (var m = -20; m <= 100; m += 20) {
        var tx = map1D(m);
        g.beginPath(); g.moveTo(tx, 52); g.lineTo(tx, 60); g.stroke();
        g.fillText(m + 'm', tx - 10, 72);
      }
      // Strobe trail every 0.4s
      for (var st = 0; st < tNow; st += 0.4) {
        var sxPos = u * st + 0.5 * a * st * st;
        var spx = Math.max(30, Math.min(610, map1D(sxPos)));
        g.fillStyle = 'rgba(37, 99, 235, 0.28)';
        g.beginPath(); g.arc(spx, 44, 4, 0, Math.PI * 2); g.fill();
      }
      var curPx = Math.max(30, Math.min(610, map1D(sNow)));
      g.fillStyle = '#1d4ed8';
      g.beginPath(); g.arc(curPx, 44, 7.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
      drawArrow(g, curPx, 44, Math.max(20, Math.min(620, curPx + vNow * 3.2)), 44, '#dc2626', 2.5, 7);
      drawPill(g, (hi ? '1D कण: x=' : '1D Particle: x=') + sNow.toFixed(1) + 'm', 24, 14, '#0f172a', '#fff');

      // Bottom Left: v-t graph (Area = displacement)
      var lx = 55, ly = 195, lw = 235, lh = 175;
      drawGrid(g, lx, 95, lw, lh, 28);
      g.strokeStyle = '#475569'; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + lw, ly); g.moveTo(lx, 95); g.lineTo(lx, 270); g.stroke();
      var sx1 = function (t) { return lx + (t / 8) * 220; };
      var sy1 = function (vel) { return Math.max(98, Math.min(266, ly - vel * 2.2)); };
      // Shaded area up to tNow
      g.fillStyle = 'rgba(22, 163, 74, 0.24)';
      g.beginPath(); g.moveTo(sx1(0), ly); g.lineTo(sx1(0), sy1(u)); g.lineTo(sx1(tNow), sy1(vNow)); g.lineTo(sx1(tNow), ly); g.closePath(); g.fill();
      // Full ghost line up to Tmax
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(sx1(0), sy1(u)); g.lineTo(sx1(Tmax), sy1(u + a * Tmax)); g.stroke(); g.setLineDash([]);
      // Active v-t line up to tNow
      g.strokeStyle = '#16a34a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(sx1(0), sy1(u)); g.lineTo(sx1(tNow), sy1(vNow)); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(sx1(tNow), sy1(vNow), 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('v–t (' + (hi ? 'क्षेत्रफल = s' : 'Area = s') + ')', lx + 42, 108);

      // Bottom Right: x-t parabola
      var rx = 365, ry = 225, rw = 240, rh = 175;
      drawGrid(g, rx, 95, rw, rh, 28);
      g.strokeStyle = '#475569'; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + rw, ry); g.moveTo(rx, 95); g.lineTo(rx, 270); g.stroke();
      var sx2 = function (t) { return rx + (t / 8) * 220; };
      var sy2 = function (pos) { return Math.max(98, Math.min(266, ry - pos * 0.9)); };
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.setLineDash([4, 4]);
      g.beginPath();
      for (var tt = 0; tt <= Tmax; tt += 0.1) {
        var gx2 = sx2(tt), gy2 = sy2(u * tt + 0.5 * a * tt * tt);
        if (tt === 0) g.moveTo(gx2, gy2); else g.lineTo(gx2, gy2);
      }
      g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var t = 0; t <= tNow + 0.001; t += 0.05) {
        var px = sx2(t), py = sy2(u * t + 0.5 * a * t * t);
        if (t === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(sx2(tNow), sy2(sNow), 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('x–t (' + (hi ? 'ढाल = v' : 'Slope = v') + ')', rx + 42, 108);
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      initialFrame: 25,
      getMaxFrames: function () { return Math.round(parseFloat(q('[data-t]').value) / dt); },
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-u],input[data-a],input[data-t]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
  }

  function renderRelMotion1D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>v_A (m/s):</span><input data-va type="range" min="-10" max="30" step="2" value="20" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>v_B (m/s):</span><input data-vb type="range" min="-10" max="30" step="2" value="10" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';

    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.2;

    function drawFrame(frame, curT) {
      var va = parseFloat(q('[data-va]').value), vb = parseFloat(q('[data-vb]').value), vab = va - vb;
      var tMeetVal = vab > 0 ? (100 / vab) : null;
      var tMeetStr = tMeetVal !== null ? tMeetVal.toFixed(2) + ' s' : (hi ? 'कभी नहीं पकड़ेगा' : 'Never catches up');

      var xA = va * curT, xB = 100 + vb * curT;
      var gap = xB - xA;

      q('[data-out]').innerHTML =
        '<b>v_AB = v_A − v_B</b> = <span style="color:#1d4ed8">' + vab + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>x_A</b> = ' + xA.toFixed(1) + ' m &nbsp;|&nbsp; <b>x_B</b> = ' + xB.toFixed(1) + ' m &nbsp;|&nbsp; ' +
        '<b>Δx</b> = <span style="color:' + (Math.abs(gap) < 3 ? '#16a34a' : '#dc2626') + '">' + gap.toFixed(1) + ' m</span> &nbsp;|&nbsp; ' +
        (hi ? 'मिलने का समय: ' : 'Meet time: ') + '<span style="color:#16a34a">' + tMeetStr + '</span>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 15, 10, w - 30, h - 20, 25);

      // 1D Road (-40 m to 320 m)
      var minM = -40, maxM = 320;
      var mapX = function (m) { return 30 + ((m - minM) / (maxM - minM)) * (w - 60); };
      g.strokeStyle = '#334155'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(25, 128); g.lineTo(w - 25, 128); g.stroke();
      g.fillStyle = '#64748b'; g.font = '600 10.5px system-ui';
      for (var mk = 0; mk <= 300; mk += 50) {
        var tx = mapX(mk);
        g.beginPath(); g.moveTo(tx, 123); g.lineTo(tx, 133); g.stroke();
        g.fillText(mk + 'm', tx - 10, 147);
      }

      // Frame-by-frame strobe dots
      for (var f = 0; f < frame; f += 2) {
        var ft = f * dt;
        var axDot = mapX(va * ft), bxDot = mapX(100 + vb * ft);
        if (axDot >= 25 && axDot <= w - 25) {
          g.fillStyle = 'rgba(37, 99, 235, 0.32)';
          g.beginPath(); g.arc(axDot, 84, 3.2, 0, Math.PI * 2); g.fill();
        }
        if (bxDot >= 25 && bxDot <= w - 25) {
          g.fillStyle = 'rgba(217, 119, 6, 0.35)';
          g.beginPath(); g.arc(bxDot, 112, 3.2, 0, Math.PI * 2); g.fill();
        }
      }

      // Car A (upper lane) & Car B (lower lane)
      var pxA = Math.max(25, Math.min(w - 90, mapX(xA) - 32));
      var pxB = Math.max(25, Math.min(w - 90, mapX(xB) - 32));

      // Car A
      g.fillStyle = '#2563eb';
      g.beginPath(); if (g.roundRect) g.roundRect(pxA, 68, 64, 24, 6); else g.rect(pxA, 68, 64, 24); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 11.5px system-ui'; g.fillText('A: ' + va + 'm/s', pxA + 6, 84);
      drawArrow(g, pxA + 64, 80, Math.max(20, Math.min(w - 20, pxA + 64 + va * 1.3)), 80, '#2563eb', 2.2, 6);

      // Car B
      g.fillStyle = '#d97706';
      g.beginPath(); if (g.roundRect) g.roundRect(pxB, 98, 64, 24, 6); else g.rect(pxB, 98, 64, 24); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 11.5px system-ui'; g.fillText('B: ' + vb + 'm/s', pxB + 6, 114);
      drawArrow(g, pxB + 64, 110, Math.max(20, Math.min(w - 20, pxB + 64 + vb * 1.3)), 110, '#d97706', 2.2, 6);

      // Separation indicator / Overtake flash
      var cxA = mapX(xA), cxB = mapX(xB);
      if (Math.abs(gap) < 4) {
        drawPill(g, hi ? '★ ओवरटेक! (x_A = x_B)' : '★ OVERTAKE! (x_A = x_B)', Math.max(25, Math.min(w - 190, cxA - 65)), 18, '#16a34a', '#fff');
      } else {
        g.strokeStyle = '#0f172a'; g.lineWidth = 1.5; g.setLineDash([4, 3]);
        g.beginPath(); g.moveTo(cxA, 42); g.lineTo(cxB, 42); g.stroke(); g.setLineDash([]);
        drawPill(g, 'Δx = ' + gap.toFixed(1) + ' m', Math.max(25, Math.min(w - 130, (cxA + cxB) / 2 - 40)), 18, '#0f172a', '#fff');
      }
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      initialFrame: 0,
      getMaxFrames: function () { return 60; }, // 12.0 s
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-va],input[data-vb]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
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

  // 11. PART 4: Oblique Projectile Motion Simulator (Frame-by-Frame)
  function renderProj2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="240" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>u (m/s):</span><input data-u type="range" min="10" max="50" step="2" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="15" max="85" step="1" value="45" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.1;

    function drawFrame(frame, curT) {
      var u = parseFloat(q('[data-u]').value), th = parseFloat(q('[data-th]').value), gAcc = 10;
      var rad = th * Math.PI / 180;
      var T = 2 * u * Math.sin(rad) / gAcc;
      var H = (u * u * Math.sin(rad) * Math.sin(rad)) / (2 * gAcc);
      var R = (u * u * Math.sin(2 * rad)) / gAcc;
      var t = Math.min(curT, T);
      var ux = u * Math.cos(rad), uy = u * Math.sin(rad);
      var xt = ux * t, yt = Math.max(0, uy * t - 0.5 * gAcc * t * t);
      var vy = uy - gAcc * t, spd = Math.hypot(ux, vy);

      q('[data-out]').innerHTML =
        '<b>t</b> = ' + t.toFixed(2) + ' s / ' + T.toFixed(2) + ' s &nbsp;|&nbsp; ' +
        '<b>(x, y)</b> = (' + xt.toFixed(1) + ' m, ' + yt.toFixed(1) + ' m) &nbsp;|&nbsp; ' +
        '<b>v_y</b> = <span style="color:#d97706">' + vy.toFixed(1) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>H</b> = <span style="color:#dc2626">' + H.toFixed(1) + ' m</span> &nbsp;|&nbsp; ' +
        '<b>R</b> = <span style="color:#2563eb">' + R.toFixed(1) + ' m</span>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 48, oy = 205, maxX = 260, maxY = 135;
      var scX = (w - 85) / maxX, scY = (oy - 25) / maxY;
      drawGrid(g, ox, 20, w - ox - 25, oy - 20, 28);
      g.strokeStyle = '#475569'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 20, oy); g.stroke();

      // Ghost full parabola
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.setLineDash([5, 4]);
      g.beginPath();
      for (var i = 0; i <= 80; i++) {
        var xi = (R * i) / 80;
        var yi = xi * Math.tan(rad) - (gAcc * xi * xi) / (2 * u * u * Math.cos(rad) * Math.cos(rad));
        var px = ox + xi * scX, py = oy - yi * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke(); g.setLineDash([]);

      // Active traced trajectory + strobe dots every 0.3s
      g.strokeStyle = '#2563eb'; g.lineWidth = 3;
      g.beginPath();
      for (var tt = 0; tt <= t + 0.001; tt += 0.05) {
        var tx = ox + ux * tt * scX, ty = oy - Math.max(0, uy * tt - 0.5 * gAcc * tt * tt) * scY;
        if (tt === 0) g.moveTo(tx, ty); else g.lineTo(tx, ty);
      }
      g.stroke();
      for (var st = 0; st <= t; st += 0.3) {
        var sx = ox + ux * st * scX, sy = oy - Math.max(0, uy * st - 0.5 * gAcc * st * st) * scY;
        g.fillStyle = 'rgba(37, 99, 235, 0.35)';
        g.beginPath(); g.arc(sx, sy, 3.5, 0, Math.PI * 2); g.fill();
      }

      // Current ball + velocity vectors
      var bx = ox + xt * scX, by = oy - yt * scY;
      drawArrow(g, bx, by, bx + ux * 1.2, by, '#16a34a', 2.2, 6);
      drawArrow(g, bx, by, bx, by - vy * 1.2, '#d97706', 2.2, 6);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(bx, by, 6.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
      drawPill(g, '|v|=' + spd.toFixed(1) + ' m/s', Math.min(w - 115, bx + 10), Math.max(18, by - 26), '#0f172a', '#fff');

      g.fillStyle = '#0f172a'; g.font = 'bold 11.5px system-ui';
      g.fillText('R = ' + R.toFixed(1) + ' m', Math.min(w - 90, ox + R * scX - 30), oy + 18);
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      initialFrame: 15,
      getMaxFrames: function () {
        var u = parseFloat(q('[data-u]').value), th = parseFloat(q('[data-th]').value);
        var T = 2 * u * Math.sin(th * Math.PI / 180) / 10;
        return Math.max(10, Math.ceil(T / dt));
      },
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-u],input[data-th]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
  }

  // 12. PART 4: River-Boat 2D Relative Velocity Simulator (Frame-by-Frame)
  function renderRiverBoat(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="215" style="width:100%;height:auto;display:block;background:#eff6ff;border-radius:10px;border:1px solid #bfdbfe"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v_boat (m/s):</span><input data-vb type="range" min="2" max="12" step="0.5" value="5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v_river (m/s):</span><input data-vr type="range" min="0" max="10" step="0.5" value="3" style="flex:1;accent-color:#0891b2"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>θ_up (°):</span><input data-th type="range" min="20" max="150" step="5" value="90" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.5;

    function drawFrame(frame, curT) {
      var vb = parseFloat(q('[data-vb]').value), vr = parseFloat(q('[data-vr]').value), th = parseFloat(q('[data-th]').value);
      var rad = th * Math.PI / 180, d = 100;
      var vy = vb * Math.sin(rad), vx = vr - vb * Math.cos(rad);
      var tCross = d / vy, drift = vx * tCross;
      var t = Math.min(curT, tCross);
      var curY = vy * t, curX = vx * t;

      q('[data-out]').innerHTML =
        '<b>t</b> = ' + t.toFixed(1) + ' s / ' + tCross.toFixed(1) + ' s &nbsp;|&nbsp; ' +
        '<b>y</b> = <span style="color:#16a34a">' + curY.toFixed(1) + ' / 100 m</span> &nbsp;|&nbsp; ' +
        '<b>Drift x</b> = <span style="color:#dc2626">' + curX.toFixed(1) + ' m</span> (Final: ' + drift.toFixed(1) + ' m)';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      // Banks
      g.fillStyle = '#cbd5e1'; g.fillRect(0, 0, w, 24); g.fillRect(0, h - 24, w, 24);
      // River current chevrons
      for (var ry = 55; ry <= 165; ry += 55) {
        for (var rx = 50; rx <= w - 50; rx += 120) {
          drawArrow(g, rx, ry, rx + vr * 4.5, ry, 'rgba(8, 145, 178, 0.35)', 2, 6);
        }
      }
      var sx = 240, sy = h - 24, endY = 24;
      var scY = (sy - endY) / d, scX = 0.9;
      var endX = Math.max(40, Math.min(w - 40, sx + drift * scX));

      // Planned path
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(endX, endY); g.stroke(); g.setLineDash([]);

      // Boat position
      var bx = Math.max(30, Math.min(w - 30, sx + curX * scX)), by = sy - curY * scY;
      g.strokeStyle = '#dc2626'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(bx, by); g.stroke();

      // Boat velocity & river velocity vectors at boat
      drawArrow(g, bx, by, bx - vb * Math.cos(rad) * 8, by - vb * Math.sin(rad) * 8, '#2563eb', 2.5, 7);
      drawArrow(g, bx, by, bx + vr * 8, by, '#0891b2', 2.2, 6);

      // Boat dot
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(bx, by, 7, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      initialFrame: 12,
      getMaxFrames: function () {
        var vb = parseFloat(q('[data-vb]').value), th = parseFloat(q('[data-th]').value);
        var vy = vb * Math.sin(th * Math.PI / 180);
        return Math.max(8, Math.ceil((100 / vy) / dt));
      },
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-vb],input[data-vr],input[data-th]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
  }

  // 13. PART 4: Circular Motion (a_c and a_t) Simulator (Frame-by-Frame)
  function renderCirc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="225" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v₀ (m/s):</span><input data-v type="range" min="2" max="20" step="1" value="10" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>r (m):</span><input data-r type="range" min="1" max="10" step="0.5" value="5" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>a_t (m/s²):</span><input data-at type="range" min="0" max="15" step="1" value="6" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.05;

    function drawFrame(frame, curT) {
      var v0 = parseFloat(q('[data-v]').value), r = parseFloat(q('[data-r]').value), at = parseFloat(q('[data-at]').value);
      var v = v0 + at * (curT % 4);
      var ac = (v * v) / r, anet = Math.hypot(ac, at), omega = v / r;
      var theta = (v0 * curT + 0.5 * at * (curT % 4) * (curT % 4)) / r;

      q('[data-out]').innerHTML =
        '<b>v(t)</b> = ' + v.toFixed(1) + ' m/s &nbsp;|&nbsp; <b>ω</b> = ' + omega.toFixed(2) + ' rad/s &nbsp;|&nbsp; ' +
        '<b>a_c</b> = <span style="color:#2563eb">' + ac.toFixed(1) + ' m/s²</span> &nbsp;|&nbsp; ' +
        '<b>a_net</b> = <span style="color:#dc2626">' + anet.toFixed(1) + ' m/s²</span>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 28);
      var cx = 290, cy = 112, radPx = 46 + r * 3.8;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(cx, cy, radPx, 0, Math.PI * 2); g.stroke();

      var px = cx + radPx * Math.cos(-theta), py = cy + radPx * Math.sin(-theta);
      // Unit inward (-cos, -sin) and tangent (sin, -cos) in screen coords
      var inX = -Math.cos(-theta), inY = -Math.sin(-theta);
      var tanX = Math.sin(-theta), tanY = -Math.cos(-theta);

      var acLen = Math.min(82, 18 + ac * 1.1), atLen = Math.min(68, at * 3.2);
      drawArrow(g, px, py, px + acLen * inX, py + acLen * inY, '#2563eb', 2.6, 7);
      if (at > 0) drawArrow(g, px, py, px + atLen * tanX, py + atLen * tanY, '#d97706', 2.6, 7);
      drawArrow(g, px, py, px + acLen * inX + atLen * tanX, py + acLen * inY + atLen * tanY, '#dc2626', 2.8, 8);

      g.fillStyle = '#0f172a'; g.beginPath(); g.arc(px, py, 6.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();

      drawPill(g, 'a_c (inward)', 470, 28, '#2563eb', '#fff');
      drawPill(g, 'a_t (tangent)', 470, 56, '#d97706', '#fff');
      drawPill(g, 'a_net (total)', 470, 84, '#dc2626', '#fff');
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      loop: true,
      initialFrame: 0,
      getMaxFrames: function () { return 80; },
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-v],input[data-r],input[data-at]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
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

  // 21. PART 6: 1D Collision (Elastic / Inelastic) Simulator (Frame-by-Frame)
  function renderCollision1D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>m₁ (kg):</span><input data-m1 type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>m₂ (kg):</span><input data-m2 type="range" min="1" max="10" step="1" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>u₁ (m/s):</span><input data-u1 type="range" min="4" max="20" step="2" value="12" style="flex:1;accent-color:#d97706"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>e:</span><input data-e type="range" min="0" max="1" step="0.1" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.05;

    function drawFrame(frame, curT) {
      var m1 = parseFloat(q('[data-m1]').value), m2 = parseFloat(q('[data-m2]').value), u1 = parseFloat(q('[data-u1]').value), e = parseFloat(q('[data-e]').value);
      var v1 = ((m1 - e * m2) * u1) / (m1 + m2);
      var v2 = ((1 + e) * m1 * u1) / (m1 + m2);
      var dK = 0.5 * ((m1 * m2) / (m1 + m2)) * u1 * u1 * (1 - e * e);

      // Collision at x = 0 (starts m1 at -24m, m2 at 0m, block width = 4m equiv)
      var gap0 = 24;
      var tCol = gap0 / u1;
      var x1, x2, curV1, curV2, collided = curT >= tCol;
      if (!collided) {
        x1 = -gap0 + u1 * curT;
        x2 = 0;
        curV1 = u1; curV2 = 0;
      } else {
        var tau = curT - tCol;
        x1 = v1 * tau;
        x2 = v2 * tau;
        curV1 = v1; curV2 = v2;
      }

      q('[data-out]').innerHTML =
        '<b>' + (collided ? (hi ? 'टक्कर के बाद' : 'After Collision') : (hi ? 'टक्कर से पहले' : 'Before Collision')) + '</b> &nbsp;|&nbsp; ' +
        '<b>v₁</b> = <span style="color:#2563eb">' + curV1.toFixed(2) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>v₂</b> = <span style="color:#16a34a">' + curV2.toFixed(2) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>ΔKE_loss</b> = <span style="color:#dc2626">' + (collided ? dK.toFixed(1) : '0.0') + ' J</span>';

      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 25);

      g.strokeStyle = '#475569'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(25, 132); g.lineTo(w - 25, 132); g.stroke();

      var mapX = function (xm) { return 280 + xm * 8; };
      var px1 = Math.max(25, Math.min(w - 75, mapX(x1) - 48));
      var px2 = Math.max(25, Math.min(w - 75, mapX(x2)));

      // Block 1
      g.fillStyle = '#2563eb';
      g.beginPath(); if (g.roundRect) g.roundRect(px1, 92, 48, 38, 6); else g.rect(px1, 92, 48, 38); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 12px system-ui'; g.fillText('m₁=' + m1, px1 + 6, 115);

      // Block 2
      g.fillStyle = '#16a34a';
      g.beginPath(); if (g.roundRect) g.roundRect(px2, 92, 48, 38, 6); else g.rect(px2, 92, 48, 38); g.fill();
      g.fillStyle = '#fff'; g.fillText('m₂=' + m2, px2 + 6, 115);

      // Velocity arrows
      if (Math.abs(curV1) > 0.2) drawArrow(g, px1 + 24, 78, px1 + 24 + curV1 * 3.5, 78, '#2563eb', 2.5, 7);
      if (Math.abs(curV2) > 0.2) drawArrow(g, px2 + 24, 78, px2 + 24 + curV2 * 3.5, 78, '#16a34a', 2.5, 7);

      if (Math.abs(curT - tCol) < 0.15) {
        drawPill(g, '★ COLLISION (e=' + e + ')', 235, 18, '#dc2626', '#fff');
      } else {
        drawPill(g, collided ? (hi ? 'टक्कर हो चुकी (t > t_c)' : 'Post-Collision') : (hi ? 'टक्कर की ओर (t < t_c)' : 'Approaching'), 24, 18, '#0f172a', '#fff');
      }
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      initialFrame: 0,
      getMaxFrames: function () { return 90; }, // 4.5 s
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-m1],input[data-m2],input[data-u1],input[data-e]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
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

  // 25. PART 7: Rolling Race on Inclined Plane Simulator (Frame-by-Frame)
  function renderRollingRace(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="10" max="45" step="1" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>μ_s:</span><input data-ms type="range" min="0.05" max="0.6" step="0.05" value="0.25" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.05;

    function drawFrame(frame, curT) {
      var th = parseFloat(q('[data-th]').value), ms = parseFloat(q('[data-ms]').value), gAcc = 10;
      var rad = th * Math.PI / 180, tanTh = Math.tan(rad);
      var racers = [
        ['1. Solid Sphere (2/5)', 0.4, '#16a34a'],
        ['2. Disc / Cyl (1/2)', 0.5, '#2563eb'],
        ['3. Hollow Sphere (2/3)', 0.667, '#d97706'],
        ['4. Ring (1)', 1.0, '#dc2626']
      ];
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 15, 10, w - 30, h - 20, 25);
      g.font = 'bold 11.5px system-ui';
      var trackLen = 28; // meters
      var trackPx = 330;
      racers.forEach(function (r, idx) {
        var a = (gAcc * Math.sin(rad)) / (1 + r[1]);
        var muReq = tanTh / (1 + 1 / r[1]);
        var pure = muReq <= ms;
        var s = Math.min(trackLen, 0.5 * a * curT * curT);
        var x0 = 215, y = 26 + idx * 44;
        var cx = x0 + (s / trackLen) * trackPx, cy = y + 14, R = 13;
        g.fillStyle = '#0f172a'; g.fillText(r[0], 18, y + 18);
        // Track line
        g.strokeStyle = '#cbd5e1'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(x0, cy + R); g.lineTo(x0 + trackPx + 15, cy + R); g.stroke();
        // Rolling body + rotating spoke
        g.strokeStyle = r[2]; g.lineWidth = 2.8;
        g.fillStyle = r[1] === 1.0 ? '#fff' : r[2];
        g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2);
        if (r[1] !== 1.0) { g.globalAlpha = 0.22; g.fill(); g.globalAlpha = 1; }
        g.stroke();
        var ang = s * 0.45;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + R * Math.cos(ang), cy + R * Math.sin(ang)); g.stroke();
        g.fillStyle = pure ? '#15803d' : '#b91c1c';
        g.fillText((s >= trackLen ? '★ FINISHED! ' : '') + 'a=' + a.toFixed(2), x0 + trackPx + 22, y + 18);
      });
      q('[data-out]').innerHTML = '<b>a = g sin θ / (1 + K²/R²)</b> &nbsp;|&nbsp; <b>t = ' + curT.toFixed(2) + ' s</b> &nbsp;|&nbsp; <b>Winner:</b> Solid Sphere (smallest K²/R² = 2/5)';
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      initialFrame: 20,
      getMaxFrames: function () { return 80; },
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-th],input[data-ms]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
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

  // 35. PART 14: SHM Kinematics & Energy Simulator (Frame-by-Frame)
  function renderSHM2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="215" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>A (m):</span><input data-a type="range" min="0.5" max="2" step="0.25" value="1" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>ω (rad/s):</span><input data-w type="range" min="1" max="6" step="0.5" value="2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>φ₀ (°):</span><input data-p type="range" min="0" max="360" step="15" value="0" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.05;

    function drawFrame(frame, curT) {
      var A = parseFloat(q('[data-a]').value), w = parseFloat(q('[data-w]').value), phi = parseFloat(q('[data-p]').value) * Math.PI / 180;
      var th = w * curT + phi;
      var x = A * Math.sin(th), v = A * w * Math.cos(th), acc = -w * w * x;
      q('[data-out]').innerHTML =
        '<b>t</b> = ' + curT.toFixed(2) + ' s &nbsp;|&nbsp; ' +
        '<b>x</b> = ' + x.toFixed(2) + ' m &nbsp;|&nbsp; ' +
        '<b>v</b> = <span style="color:#16a34a">' + v.toFixed(2) + ' m/s</span> &nbsp;|&nbsp; ' +
        '<b>a = −ω²x</b> = <span style="color:#dc2626">' + acc.toFixed(2) + ' m/s²</span>';

      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      drawGrid(g, 15, 10, W - 30, H - 20, 25);

      // Top 1D Spring-Mass Track
      var midX = 320, trackY = 46, scale1D = 95;
      g.strokeStyle = '#64748b'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(80, trackY); g.lineTo(560, trackY); g.stroke();
      g.beginPath(); g.moveTo(midX, trackY - 14); g.lineTo(midX, trackY + 14); g.stroke();
      var mx = midX + x * scale1D;
      // Spring zig-zag from left wall (90) to block
      g.strokeStyle = '#475569'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(90, trackY);
      var coils = 12, spLen = mx - 18 - 90;
      for (var c = 1; c < coils; c++) {
        g.lineTo(90 + (c / coils) * spLen, trackY + (c % 2 === 0 ? -8 : 8));
      }
      g.lineTo(mx - 18, trackY); g.stroke();
      g.fillStyle = '#2563eb';
      g.beginPath(); if (g.roundRect) g.roundRect(mx - 18, trackY - 15, 36, 30, 6); else g.rect(mx - 18, trackY - 15, 36, 30); g.fill();
      drawArrow(g, mx, trackY - 22, mx + v * 7, trackY - 22, '#16a34a', 2.2, 6);

      // Bottom x-t Wave
      var ox = 60, oy = 148, scY = 26;
      g.strokeStyle = '#64748b'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(W - 25, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = 0; i <= 100; i++) {
        var tt = (i / 100) * 6, px = ox + (i / 100) * 540, py = oy - A * Math.sin(w * tt + phi) * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var cx = ox + ((curT % 6) / 6) * 540, cy = oy - A * Math.sin(w * (curT % 6) + phi) * scY;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      loop: true,
      initialFrame: 0,
      getMaxFrames: function () { return 120; },
      onRender: drawFrame
    });
    box.querySelectorAll('input[data-a],input[data-w],input[data-p]').forEach(function (i) {
      i.addEventListener('input', function () { player.render(); });
    });
    player.render();
  }

  // 36. PART 15: Standing Wave Harmonics Simulator (Frame-by-Frame)
  function renderStandingWave2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div data-player></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>Harmonic n:</span><input data-n type="range" min="1" max="5" step="1" value="3" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var dt = 0.05;

    function drawFrame(frame, curT) {
      var n = parseInt(q('[data-n]').value, 10);
      var cosPhase = Math.cos(2 * Math.PI * curT / 2.0);
      q('[data-out]').innerHTML = '<b>Harmonic n = ' + n + '</b> &nbsp;|&nbsp; <b>Nodes</b> = ' + (n + 1) + ' &nbsp;|&nbsp; <b>Antinodes</b> = ' + n + ' &nbsp;|&nbsp; <b>λ_n = 2L / ' + n + '</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 25);
      var ox = 60, L = 520, cy = 88, amp = 52;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, cy); g.lineTo(ox + L, cy); g.stroke();
      // Dashed envelope
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.8; g.setLineDash([4, 4]);
      [1, -1].forEach(function (sgn) {
        g.beginPath();
        for (var i = 0; i <= 100; i++) {
          var u = i / 100, px = ox + u * L, py = cy - sgn * amp * Math.sin(n * Math.PI * u);
          if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
      });
      g.setLineDash([]);
      // Active oscillating string
      g.strokeStyle = '#2563eb'; g.lineWidth = 3.2;
      g.beginPath();
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, px = ox + u * L, py = cy - amp * cosPhase * Math.sin(n * Math.PI * u);
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      // Nodes
      for (var k = 0; k <= n; k++) {
        g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + (k / n) * L, cy, 5, 0, Math.PI * 2); g.fill();
      }
    }

    var player = createFramePlayer({
      container: q('[data-player]'),
      dt: dt,
      loop: true,
      initialFrame: 0,
      getMaxFrames: function () { return 40; },
      onRender: drawFrame
    });
    box.querySelector('input[data-n]').addEventListener('input', function () { player.render(); });
    player.render();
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

  function renderDblock2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:160px;display:flex;align-items:center;gap:6px"><span>3d Element Z (21–30):</span><input data-z type="range" min="21" max="30" step="1" value="25" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:160px;display:flex;align-items:center;gap:6px"><span>Oxidation State (+q):</span><input data-q type="range" min="0" max="7" step="1" value="2" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), qEl = function (s) { return box.querySelector(s); };
    var EL = {
      21: ['Sc', 1, 2, 3], 22: ['Ti', 2, 2, 4], 23: ['V', 3, 2, 5], 24: ['Cr', 5, 1, 6], 25: ['Mn', 5, 2, 7],
      26: ['Fe', 6, 2, 6], 27: ['Co', 7, 2, 4], 28: ['Ni', 8, 2, 4], 29: ['Cu', 10, 1, 2], 30: ['Zn', 10, 2, 2]
    };
    function draw() {
      var z = parseInt(qEl('[data-z]').value, 10);
      var ox = parseInt(qEl('[data-q]').value, 10);
      var info = EL[z];
      var sym = info[0], d0 = info[1], s0 = info[2], maxOx = info[3];
      if (ox > maxOx) ox = maxOx;
      var sRem = Math.max(0, s0 - ox);
      var dRem = Math.max(0, d0 - Math.max(0, ox - s0));
      var unp = dRem <= 5 ? dRem : 10 - dRem;
      var mu = Math.sqrt(unp * (unp + 2));
      var ionStr = sym + (ox === 0 ? '' : (ox === 1 ? '⁺' : ox + '⁺'));
      var cfgStr = '[Ar] 3d^' + dRem + (sRem > 0 ? ' 4s^' + sRem : '');
      var colorNote = (dRem === 0 || dRem === 10) ? (ox >= 6 ? 'Coloured (LMCT)' : 'Colourless (d⁰/d¹⁰)') : 'Coloured (d–d)';
      qEl('[data-out]').innerHTML =
        '<b>' + ionStr + ' (Z=' + z + ', max +' + maxOx + ')</b> &nbsp;|&nbsp; ' + cfgStr +
        ' &nbsp;|&nbsp; <b>n</b> = ' + unp + ' &nbsp;|&nbsp; <b>μ</b> = <span style="color:#dc2626">' + mu.toFixed(2) + ' BM</span> &nbsp;|&nbsp; ' + colorNote;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.fillStyle = '#0f172a'; g.font = 'bold 13px system-ui'; g.textAlign = 'left';
      g.fillText('3d Orbitals (' + dRem + ' e⁻):', 30, 34);
      for (var i = 0; i < 5; i++) {
        var bx = 30 + i * 68, by = 48;
        g.fillStyle = '#ffffff'; g.fillRect(bx, by, 58, 58);
        g.strokeStyle = '#2563eb'; g.lineWidth = 2; g.strokeRect(bx, by, 58, 58);
        var hasUp = dRem > i, hasDn = dRem > i + 5;
        g.font = 'bold 24px system-ui'; g.textAlign = 'center';
        if (hasUp) { g.fillStyle = '#dc2626'; g.fillText('↑', bx + (hasDn ? 19 : 29), by + 38); }
        if (hasDn) { g.fillStyle = '#2563eb'; g.fillText('↓', bx + 39, by + 38); }
      }
      g.textAlign = 'left'; g.fillStyle = '#334155'; g.font = 'bold 12px system-ui';
      g.fillText('4s (' + sRem + ' e⁻):', 390, 34);
      g.fillStyle = '#ffffff'; g.fillRect(390, 48, 58, 58);
      g.strokeStyle = '#059669'; g.lineWidth = 2; g.strokeRect(390, 48, 58, 58);
      g.font = 'bold 24px system-ui'; g.textAlign = 'center';
      if (sRem >= 1) { g.fillStyle = '#059669'; g.fillText('↑', 390 + (sRem === 2 ? 19 : 29), 86); }
      if (sRem === 2) { g.fillStyle = '#059669'; g.fillText('↓', 429, 86); }
      // Magnetic moment bar
      g.textAlign = 'left'; g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('μ = √[n(n+2)] = ' + mu.toFixed(2) + ' BM', 30, 134);
      g.fillStyle = '#e2e8f0'; g.fillRect(30, 144, 570, 14);
      g.fillStyle = '#dc2626'; g.fillRect(30, 144, Math.min(570, (mu / 6.0) * 570), 14);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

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


  // 37. PART 16 (Chem Ch 1): Mole-Mass-Volume-Particles Simulator
  function renderMoleCalc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="155" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Moles n:</span><input data-n type="range" min="0.5" max="10" step="0.5" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Molar Mass M₀ (g/mol):</span><input data-m type="range" min="2" max="100" step="2" value="44" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var n = parseFloat(q('[data-n]').value), M0 = parseFloat(q('[data-m]').value);
      var mass = n * M0, vol = n * 22.4, parts = (n * 6.022).toFixed(2);
      q('[data-out]').innerHTML = '<b>Mass</b> = <span style="color:#16a34a">' + mass.toFixed(1) + ' g</span> &nbsp;|&nbsp; <b>Particles</b> = ' + parts + '×10²³ &nbsp;|&nbsp; <b>STP Vol (1 atm)</b> = <span style="color:#2563eb">' + vol.toFixed(1) + ' L</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var boxes = [
        ['Mass (w)', mass.toFixed(1) + ' g', '#16a34a', 40],
        ['Moles (n)', n + ' mol', '#2563eb', 235],
        ['STP Vol / N', vol.toFixed(1) + ' L', '#dc2626', 430]
      ];
      g.font = 'bold 13px system-ui';
      boxes.forEach(function (b) {
        g.fillStyle = '#fff'; g.strokeStyle = b[2]; g.lineWidth = 2.5;
        g.fillRect(b[3], 35, 165, 82); g.strokeRect(b[3], 35, 165, 82);
        g.fillStyle = b[2]; g.fillText(b[0], b[3] + 18, 64);
        g.fillStyle = '#0f172a'; g.fillText(b[1], b[3] + 18, 94);
      });
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. PART 16 (Chem Ch 1): Limiting Reagent & % Yield Simulator (N2 + 3H2 -> 2NH3)
  function renderLimitReagent2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="165" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>n(N₂):</span><input data-a type="range" min="1" max="10" step="1" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>n(H₂):</span><input data-b type="range" min="1" max="24" step="1" value="6" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>Yield %:</span><input data-y type="range" min="20" max="100" step="10" value="100" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var na = parseFloat(q('[data-a]').value), nb = parseFloat(q('[data-b]').value), yld = parseFloat(q('[data-y]').value) / 100;
      var extA = na / 1, extB = nb / 3, xi = Math.min(extA, extB);
      var lr = extA < extB ? 'N₂' : (extB < extA ? 'H₂' : 'None (Stoichiometric)');
      var prod = 2 * xi * yld, leftA = na - xi, leftB = nb - 3 * xi;
      q('[data-out]').innerHTML = '<b>N₂ + 3H₂ → 2NH₃</b> &nbsp;|&nbsp; <b>LR:</b> <span style="color:#dc2626">' + lr + '</span> &nbsp;|&nbsp; <b>NH₃ Formed:</b> <span style="color:#2563eb">' + prod.toFixed(2) + ' mol</span> &nbsp;|&nbsp; <b>Excess left:</b> N₂=' + leftA.toFixed(1) + ', H₂=' + leftB.toFixed(1);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var bars = [['N₂ Init (' + na + ')', na, '#2563eb'], ['H₂ Init (' + nb + ')', nb, '#16a34a'], ['NH₃ Out (' + prod.toFixed(1) + ')', prod, '#dc2626']];
      g.font = 'bold 12px system-ui';
      bars.forEach(function (b, idx) {
        var y = 25 + idx * 42, bw = Math.min(350, b[1] * 14);
        g.fillStyle = '#0f172a'; g.fillText(b[0], 20, y + 18);
        g.fillStyle = b[2]; g.fillRect(160, y + 4, bw, 22);
      });
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. PART 16 (Chem Ch 1): Molarity, Molality & Density Simulator
  function renderConc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="145" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Molarity M:</span><input data-m type="range" min="0.5" max="6" step="0.5" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Density d (g/mL):</span><input data-d type="range" min="1.0" max="1.6" step="0.05" value="1.2" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>M_solute (g/mol):</span><input data-ms type="range" min="20" max="100" step="10" value="40" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var M = parseFloat(q('[data-m]').value), d = parseFloat(q('[data-d]').value), Ms = parseFloat(q('[data-ms]').value);
      var m = (1000 * M) / (1000 * d - M * Ms);
      var X = m / (m + 1000 / 18);
      q('[data-out]').innerHTML = '<b>Molarity M</b> = ' + M.toFixed(2) + ' M &nbsp;|&nbsp; <b>Molality m</b> = <span style="color:#dc2626">' + m.toFixed(2) + ' m</span> &nbsp;|&nbsp; <b>Mole Fraction X_solute</b> = ' + X.toFixed(4);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.font = 'bold 13px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('m = (1000 M) / (1000 d − M · M_solute)', 150, 48);
      g.fillStyle = '#2563eb'; g.fillText('1 L Solution Mass = ' + (1000 * d).toFixed(0) + ' g  |  Solute Mass = ' + (M * Ms).toFixed(0) + ' g  |  Solvent Mass = ' + (1000 * d - M * Ms).toFixed(0) + ' g', 65, 95);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. MATHS 11: Unit Circle & Trig Functions Simulator
  function renderTrigCircle2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>Angle θ (°):</span><input data-th type="range" min="0" max="360" step="5" value="60" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value), rad = th * Math.PI / 180;
      var s = Math.sin(rad), c = Math.cos(rad), t = Math.abs(c) < 1e-4 ? '∞' : Math.tan(rad).toFixed(2);
      q('[data-out]').innerHTML = '<b>θ = ' + th + '°</b> &nbsp;|&nbsp; <span style="color:#dc2626"><b>sin θ</b> = ' + s.toFixed(3) + '</span> &nbsp;|&nbsp; <span style="color:#2563eb"><b>cos θ</b> = ' + c.toFixed(3) + '</span> &nbsp;|&nbsp; <b>tan θ</b> = ' + t;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var cx = 150, cy = 95, R = 68;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(cx - 85, cy); g.lineTo(cx + 85, cy); g.moveTo(cx, cy - 85); g.lineTo(cx, cy + 85); g.stroke();
      g.strokeStyle = '#334155'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
      var px = cx + R * c, py = cy - R * s;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, cy); g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 3; g.beginPath(); g.moveTo(px, cy); g.lineTo(px, py); g.stroke();
      g.strokeStyle = '#0f172a'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
      // Sine wave on right
      var wx = 290, wy = 95;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(wx, wy); g.lineTo(610, wy); g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 2.5; g.beginPath();
      for (var i = 0; i <= 72; i++) {
        var a = (i / 72) * Math.PI * 2, x = wx + i * 4.2, y = wy - Math.sin(a) * 60;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(wx + (th / 360) * 72 * 4.2, wy - s * 60, 5.5, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. MATHS 11: Argand Plane Complex Number Simulator
  function renderComplexArgand2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Re(z) = x:</span><input data-x type="range" min="-5" max="5" step="0.5" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Im(z) = y:</span><input data-y type="range" min="-5" max="5" step="0.5" value="4" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value), y = parseFloat(q('[data-y]').value);
      var r = Math.hypot(x, y), arg = Math.atan2(y, x) * 180 / Math.PI;
      q('[data-out]').innerHTML = '<b>z</b> = ' + x + ' + (' + y + ')i &nbsp;|&nbsp; <b>|z|</b> = <span style="color:#dc2626">' + r.toFixed(2) + '</span> &nbsp;|&nbsp; <b>arg(z)</b> = ' + arg.toFixed(1) + '° &nbsp;|&nbsp; <b>z̄</b> = ' + x + ' − (' + y + ')i';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 92, sc = 15;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(120, oy); g.lineTo(520, oy); g.moveTo(ox, 12); g.lineTo(ox, 172); g.stroke();
      var px = ox + x * sc, py = oy - y * sc, cy = oy + y * sc;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox, oy); g.lineTo(px, py); g.stroke();
      g.strokeStyle = '#16a34a'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(ox, oy); g.lineTo(px, cy); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(px, py, 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(px, cy, 5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui';
      g.fillStyle = '#2563eb'; g.fillText('z', px + 8, py - 4);
      g.fillStyle = '#16a34a'; g.fillText('z̄', px + 8, cy + 10);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. MATHS 11: Conic Sections Eccentricity Simulator
  function renderConic2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>Eccentricity e:</span><input data-e type="range" min="0" max="1.6" step="0.1" value="0.6" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var e = parseFloat(q('[data-e]').value);
      var kind = e === 0 ? 'Circle (e = 0)' : (e < 1 ? 'Ellipse (0 < e < 1)' : (e === 1 ? 'Parabola (e = 1)' : 'Hyperbola (e > 1)'));
      q('[data-out]').innerHTML = '<b>e = ' + e.toFixed(1) + '</b> &nbsp;|&nbsp; <span style="color:#dc2626"><b>' + kind + '</b></span> &nbsp;|&nbsp; <b>SP / PM = e</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var fx = 320, fy = 95, l = 48;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(60, fy); g.lineTo(580, fy); g.moveTo(fx, 10); g.lineTo(fx, 180); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(fx, fy, 5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      var started = false;
      for (var i = 0; i <= 180; i++) {
        var th = (i / 180) * Math.PI * 2, den = 1 + e * Math.cos(th);
        if (Math.abs(den) < 0.08 || den < 0) { started = false; continue; }
        var r = l / den; if (r > 240) { started = false; continue; }
        var px = fx + r * Math.cos(th), py = fy - r * Math.sin(th);
        if (!started) { g.moveTo(px, py); started = true; } else g.lineTo(px, py);
      }
      g.stroke();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. MATHS 11: Limits & Secant-to-Tangent Derivative Simulator
  function renderLimitDeriv2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>x₀:</span><input data-x type="range" min="0.5" max="2.5" step="0.25" value="1" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Δx (h → 0):</span><input data-h type="range" min="0.05" max="1.5" step="0.05" value="0.8" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x0 = parseFloat(q('[data-x]').value), h = parseFloat(q('[data-h]').value);
      var f = function (x) { return 0.35 * x * x; };
      var sec = (f(x0 + h) - f(x0)) / h, tan = 0.7 * x0;
      q('[data-out]').innerHTML = '<b>f(x) = 0.35x²</b> &nbsp;|&nbsp; <b>Secant Slope</b> = <span style="color:#dc2626">' + sec.toFixed(3) + '</span> &nbsp;|&nbsp; <b>Tangent f\'(x₀)</b> = <span style="color:#16a34a">' + tan.toFixed(3) + '</span>';
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      var ox = 80, oy = 160, scX = 110, scY = 26;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(W - 30, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = 0; i <= 40; i++) {
        var xi = (i / 40) * 4.2, px = ox + xi * scX, py = oy - f(xi) * scY;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var p1x = ox + x0 * scX, p1y = oy - f(x0) * scY;
      var p2x = ox + (x0 + h) * scX, p2y = oy - f(x0 + h) * scY;
      g.strokeStyle = '#dc2626'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(p1x - 40, p1y + 40 * (sec * scY / scX)); g.lineTo(p2x + 40, p2y - 40 * (sec * scY / scX)); g.stroke();
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(p1x, p1y, 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(p2x, p2y, 5.5, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 37. CLASS 12 MATH: Inverse Trig sin^-1(sin x) Sawtooth Simulator
  function renderItfGraph2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>x (rad):</span><input data-x type="range" min="-4.7" max="6.28" step="0.1" value="2.5" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value), y = Math.asin(Math.sin(x));
      q('[data-out]').innerHTML = '<b>x</b> = ' + x.toFixed(2) + ' rad &nbsp;|&nbsp; <b>sin⁻¹(sin x)</b> = <span style="color:#dc2626">' + y.toFixed(2) + ' rad</span> &nbsp;|&nbsp; Range: [−π/2, π/2]';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 280, oy = 88, scX = 42, scY = 38;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(30, oy); g.lineTo(w - 20, oy); g.moveTo(ox, 15); g.lineTo(ox, h - 15); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = -50; i <= 65; i++) {
        var xi = i / 10, yi = Math.asin(Math.sin(xi));
        var px = ox + xi * scX, py = oy - yi * scY;
        if (i === -50) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + x * scX, oy - y * scY, 6, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. CLASS 12 MATH: 2x2 Matrix Area Scaling & Determinant
  function renderMatrixDet2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="0.5" max="2.5" step="0.25" value="1.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>b (shear):</span><input data-b type="range" min="-1" max="1.5" step="0.25" value="0.5" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>d:</span><input data-d type="range" min="0.5" max="2.5" step="0.25" value="1" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var a = parseFloat(q('[data-a]').value), b = parseFloat(q('[data-b]').value), d = parseFloat(q('[data-d]').value);
      var det = a * d;
      q('[data-out]').innerHTML = '<b>Matrix [[a,b],[0,d]]</b> &nbsp;|&nbsp; <b>det(A) = ad</b> = <span style="color:#dc2626">' + det.toFixed(2) + '</span> &nbsp;|&nbsp; (Area scale factor)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 220, oy = 145, sc = 48;
      g.strokeStyle = '#94a3b8'; g.setLineDash([4, 4]); g.strokeRect(ox, oy - sc, sc, sc); g.setLineDash([]);
      g.fillStyle = 'rgba(37,99,235,0.22)'; g.strokeStyle = '#2563eb'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + a * sc, oy); g.lineTo(ox + (a + b) * sc, oy - d * sc); g.lineTo(ox + b * sc, oy - d * sc); g.closePath(); g.fill(); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Unit Square (Area = 1)', 40, 80);
      g.fillStyle = '#2563eb'; g.fillText('Transformed Area = ' + det.toFixed(2), 40, 102);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. CLASS 12 MATH: Tangent, Extrema & Concavity (f(x) = x^3 - 3x)
  function renderDiffAod2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="180" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>x₀:</span><input data-x type="range" min="-2" max="2" step="0.1" value="1" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x0 = parseFloat(q('[data-x]').value), y0 = x0 * x0 * x0 - 3 * x0, m = 3 * x0 * x0 - 3, y2 = 6 * x0;
      q('[data-out]').innerHTML = '<b>f(x₀)</b> = ' + y0.toFixed(2) + ' &nbsp;|&nbsp; <b>f\'(x₀)</b> = <span style="color:#16a34a">' + m.toFixed(2) + '</span> &nbsp;|&nbsp; <b>f\'\'(x₀)</b> = ' + y2.toFixed(1) + (Math.abs(m) < 0.05 ? ' <span style="color:#dc2626">(Critical Pt!)</span>' : '');
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 90, scX = 110, scY = 26;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(40, oy); g.lineTo(w - 40, oy); g.moveTo(ox, 15); g.lineTo(ox, h - 15); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = -21; i <= 21; i++) {
        var xi = i / 10, yi = xi * xi * xi - 3 * xi;
        var px = ox + xi * scX, py = oy - yi * scY;
        if (i === -21) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var tx1 = x0 - 0.7, ty1 = y0 - m * 0.7, tx2 = x0 + 0.7, ty2 = y0 + m * 0.7;
      g.strokeStyle = '#16a34a'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(ox + tx1 * scX, oy - ty1 * scY); g.lineTo(ox + tx2 * scX, oy - ty2 * scY); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + x0 * scX, oy - y0 * scY, 6, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. CLASS 12 MATH: Definite Integral & Area Under Curve
  function renderIntegralArea2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Lower a:</span><input data-a type="range" min="0" max="1.5" step="0.1" value="0" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Upper b:</span><input data-b type="range" min="1.6" max="3.14" step="0.1" value="3.14" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var a = parseFloat(q('[data-a]').value), b = parseFloat(q('[data-b]').value);
      var area = -Math.cos(b) + Math.cos(a);
      q('[data-out]').innerHTML = '<b>∫_' + a.toFixed(1) + '^' + b.toFixed(2) + ' sin x dx</b> = <span style="color:#2563eb">' + area.toFixed(3) + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 80, oy = 148, scX = 140, scY = 110;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(ox, 15); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      g.fillStyle = 'rgba(37,99,235,0.22)'; g.beginPath(); g.moveTo(ox + a * scX, oy);
      for (var i = 0; i <= 40; i++) {
        var xi = a + ((b - a) * i) / 40;
        g.lineTo(ox + xi * scX, oy - Math.sin(xi) * scY);
      }
      g.lineTo(ox + b * scX, oy); g.closePath(); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var j = 0; j <= 60; j++) {
        var xj = (Math.PI * j) / 60;
        if (j === 0) g.moveTo(ox + xj * scX, oy - Math.sin(xj) * scY); else g.lineTo(ox + xj * scX, oy - Math.sin(xj) * scY);
      }
      g.stroke();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. CLASS 12 MATH: LPP Corner-Point Optimizer
  function renderLpp2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="175" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>c₁ (in Z=c₁x+c₂y):</span><input data-c1 type="range" min="1" max="10" step="1" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>c₂:</span><input data-c2 type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var c1 = parseFloat(q('[data-c1]').value), c2 = parseFloat(q('[data-c2]').value);
      var pts = [[0, 0], [4, 0], [2, 3], [0, 4]], best = pts[0], maxZ = -1;
      pts.forEach(function (p) { var z = c1 * p[0] + c2 * p[1]; if (z > maxZ) { maxZ = z; best = p; } });
      q('[data-out]').innerHTML = '<b>Z = ' + c1 + 'x + ' + c2 + 'y</b> &nbsp;|&nbsp; <b>Max Z</b> = <span style="color:#dc2626">' + maxZ + '</span> at corner <b>(' + best[0] + ', ' + best[1] + ')</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 160, oy = 150, sc = 28;
      g.fillStyle = 'rgba(37,99,235,0.22)'; g.strokeStyle = '#2563eb'; g.lineWidth = 2;
      g.beginPath(); pts.forEach(function (p, i) { var px = ox + p[0] * sc, py = oy - p[1] * sc; if (i === 0) g.moveTo(px, py); else g.lineTo(px, py); }); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + best[0] * sc, oy - best[1] * sc, 6.5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Optimal (' + best[0] + ',' + best[1] + ')', ox + best[0] * sc + 10, oy - best[1] * sc);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 42. CLASS 12 MATH: Bayes' Theorem Posterior Probability Simulator
  function renderBayes2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="145" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Prior P(D):</span><input data-p type="range" min="0.01" max="0.5" step="0.01" value="0.05" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>P(+|D):</span><input data-tp type="range" min="0.5" max="0.99" step="0.01" value="0.95" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>False + P(+|D\'):</span><input data-fp type="range" min="0.01" max="0.3" step="0.01" value="0.05" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var p = parseFloat(q('[data-p]').value), tp = parseFloat(q('[data-tp]').value), fp = parseFloat(q('[data-fp]').value);
      var num = p * tp, den = num + (1 - p) * fp, post = num / den;
      q('[data-out]').innerHTML = '<b>Posterior P(D | +)</b> = <span style="color:#dc2626">' + (post * 100).toFixed(1) + '%</span> &nbsp;|&nbsp; Total P(+) = ' + (den * 100).toFixed(1) + '%';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      g.font = 'bold 12px system-ui';
      g.fillStyle = '#2563eb'; g.fillRect(140, 32, p * 420, 26);
      g.fillStyle = '#0f172a'; g.fillText('Prior P(D): ' + (p * 100).toFixed(1) + '%', 20, 50);
      g.fillStyle = '#dc2626'; g.fillRect(140, 82, post * 420, 26);
      g.fillStyle = '#0f172a'; g.fillText('Posterior P(D|+): ' + (post * 100).toFixed(1) + '%', 20, 100);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // 1D Helper: Draws a crisp 1D axis strip with labeled markers/vectors
  function draw1DStrip(g, x0, y0, width, labelLeft, labelRight, valFrac, markerText, color) {
    g.save();
    g.strokeStyle = '#64748b'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + width, y0); g.stroke();
    g.fillStyle = '#0f172a'; g.font = 'bold 11px system-ui';
    g.fillText('1D: ' + labelLeft, x0, y0 - 8);
    g.fillText(labelRight, x0 + width - 55, y0 - 8);
    var mx = x0 + Math.max(0.05, Math.min(0.95, valFrac)) * width;
    g.fillStyle = color || '#dc2626';
    g.beginPath(); g.arc(mx, y0, 5.5, 0, Math.PI * 2); g.fill();
    g.fillText(markerText, mx - 18, y0 + 16);
    g.restore();
  }

  // 37. CLASS 12 CH 1: 1D + 2D Coulomb Force & Electric Field Simulator
  function renderCoulomb2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>q₁ (μC):</span><input data-q1 type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>q₂ (μC):</span><input data-q2 type="range" min="1" max="10" step="1" value="9" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>r (cm):</span><input data-r type="range" min="10" max="60" step="5" value="30" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var q1 = parseFloat(q('[data-q1]').value), q2 = parseFloat(q('[data-q2]').value), rCm = parseFloat(q('[data-r]').value);
      var r = rCm / 100, F = (9e9 * q1 * 1e-6 * q2 * 1e-6) / (r * r);
      var xNull = rCm / (1 + Math.sqrt(q2 / q1));
      q('[data-out]').innerHTML = '<b>F = kq₁q₂/r²</b> = <span style="color:#dc2626">' + F.toFixed(2) + ' N</span> &nbsp;|&nbsp; <b>1D Null Point (E=0)</b> = ' + xNull.toFixed(1) + ' cm from q₁';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 34, 520, 'q₁ (+' + q1 + 'μC)', 'q₂ (+' + q2 + 'μC)', xNull / rCm, 'E=0 @ ' + xNull.toFixed(1) + 'cm', '#16a34a');
      var cx1 = 180, cx2 = 180 + rCm * 4.5, cy = 132;
      g.strokeStyle = '#94a3b8'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(cx1, cy); g.lineTo(cx2, cy); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx1, cy, 14, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2563eb'; g.beginPath(); g.arc(cx2, cy, 14, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 11px system-ui';
      g.fillText('+' + q1, cx1 - 8, cy + 4); g.fillText('+' + q2, cx2 - 8, cy + 4);
      g.fillStyle = '#0f172a'; g.fillText('← F=' + F.toFixed(1) + 'N', cx1 - 72, cy + 4); g.fillText('F=' + F.toFixed(1) + 'N →', cx2 + 18, cy + 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 38. CLASS 12 CH 2: 1D + 2D Capacitor & Dielectric Simulator
  function renderCapacitor2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Dielectric κ:</span><input data-k type="range" min="1" max="6" step="0.5" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Gap d (mm):</span><input data-d type="range" min="1" max="5" step="0.5" value="2" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>V (V):</span><input data-v type="range" min="10" max="100" step="10" value="50" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var k = parseFloat(q('[data-k]').value), d = parseFloat(q('[data-d]').value), V = parseFloat(q('[data-v]').value);
      var C = (k * 8.854 * 0.01) / (d * 1e-3); // nF for A=0.01m^2 (in pF: *1000)
      var U = 0.5 * C * V * V;
      q('[data-out]').innerHTML = '<b>C = κε₀A/d</b> = <span style="color:#2563eb">' + (C * 1e3).toFixed(1) + ' pF</span> &nbsp;|&nbsp; <b>E_field = V/d</b> = ' + (V / (d * 1e-3) / 1e3).toFixed(1) + ' kV/m &nbsp;|&nbsp; <b>U = ½CV²</b> = ' + (U * 1e6).toFixed(2) + ' nJ';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 30, 520, 'Plate +V (' + V + 'V)', 'Plate 0V', 0.5, 'V(x) linear drop', '#2563eb');
      var px1 = 220, px2 = 220 + d * 36;
      g.fillStyle = 'rgba(56,189,248,0.35)'; g.fillRect(px1 + 8, 65, px2 - px1 - 8, 95);
      g.fillStyle = '#dc2626'; g.fillRect(px1, 60, 8, 105);
      g.fillStyle = '#2563eb'; g.fillRect(px2, 60, 8, 105);
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Dielectric κ=' + k, (px1 + px2) / 2 - 38, 118);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 39. CLASS 12 CH 3: 1D + 2D Wheatstone Bridge & RC Circuit Simulator
  function renderCircuit2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>P (Ω):</span><input data-p type="range" min="2" max="20" step="2" value="10" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Q (Ω):</span><input data-q type="range" min="2" max="20" step="2" value="10" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R (Ω):</span><input data-r type="range" min="2" max="20" step="2" value="6" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var P = parseFloat(q('[data-p]').value), Q = parseFloat(q('[data-q]').value), R = parseFloat(q('[data-r]').value);
      var Sbal = (Q * R) / P, lNull = (100 * P) / (P + Q);
      q('[data-out]').innerHTML = '<b>Balanced S = QR/P</b> = <span style="color:#dc2626">' + Sbal.toFixed(1) + ' Ω</span> &nbsp;|&nbsp; <b>1D Meter-Bridge Null l</b> = ' + lNull.toFixed(1) + ' cm';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 32, 520, '0 cm', '100 cm', lNull / 100, 'Null @ ' + lNull.toFixed(1) + 'cm', '#2563eb');
      g.strokeStyle = '#334155'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(180, 120); g.lineTo(320, 70); g.lineTo(460, 120); g.lineTo(320, 170); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(320, 70); g.lineTo(320, 170); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('P=' + P + 'Ω', 215, 86); g.fillText('Q=' + Q + 'Ω', 385, 86);
      g.fillText('R=' + R + 'Ω', 215, 160); g.fillText('S=' + Sbal.toFixed(1) + 'Ω', 385, 160);
      g.fillStyle = '#16a34a'; g.fillText('G (I_g = 0)', 326, 124);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 40. CLASS 12 CH 4 & 5: 1D + 2D Cyclotron / Lorentz Force Simulator
  function renderLorentz2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>v (×10⁶ m/s):</span><input data-v type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>B (T):</span><input data-b type="range" min="0.5" max="3" step="0.25" value="1" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>θ (°):</span><input data-th type="range" min="30" max="90" step="15" value="90" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var v = parseFloat(q('[data-v]').value) * 1e6, B = parseFloat(q('[data-b]').value), th = parseFloat(q('[data-th]').value);
      var qm = 9.58e7, rad = th * Math.PI / 180, R = (v * Math.sin(rad)) / (qm * B) * 100; // cm
      var pitch = (2 * Math.PI * v * Math.cos(rad)) / (qm * B) * 100;
      q('[data-out]').innerHTML = '<b>Radius R = mv sin θ / (qB)</b> = <span style="color:#2563eb">' + R.toFixed(2) + ' cm</span> &nbsp;|&nbsp; <b>Pitch</b> = ' + pitch.toFixed(2) + ' cm &nbsp;|&nbsp; <b>ω = qB/m</b> (const)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 30, 520, 'v_∥ = v cos θ', 'Helix Pitch = ' + pitch.toFixed(1) + ' cm', Math.cos(rad), 'v_∥', '#16a34a');
      var cx = 320, cy = 122, rPx = Math.min(58, 14 + R * 4);
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, rPx, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx + rPx, cy, 5.5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('× B (into plane)', 80, 125);
      g.fillStyle = '#dc2626'; g.fillText('F_B = q(v×B) → center', cx + rPx + 10, cy + 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 41. CLASS 12 CH 6 & 7: 1D + 2D LCR AC Resonance & EMI Simulator
  function renderEmiAc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>R (Ω):</span><input data-r type="range" min="10" max="100" step="10" value="30" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>X_L (Ω):</span><input data-xl type="range" min="10" max="120" step="10" value="70" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>X_C (Ω):</span><input data-xc type="range" min="10" max="120" step="10" value="30" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var R = parseFloat(q('[data-r]').value), XL = parseFloat(q('[data-xl]').value), XC = parseFloat(q('[data-xc]').value);
      var X = XL - XC, Z = Math.hypot(R, X), pf = R / Z, phi = Math.atan2(X, R) * 180 / Math.PI;
      q('[data-out]').innerHTML = '<b>Z = √(R² + (X_L−X_C)²)</b> = <span style="color:#dc2626">' + Z.toFixed(1) + ' Ω</span> &nbsp;|&nbsp; <b>cos φ</b> = ' + pf.toFixed(2) + ' &nbsp;|&nbsp; <b>Phase φ</b> = ' + phi.toFixed(1) + '°';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 30, 520, 'Inductive', 'Resonance (X_L=X_C)', (XL - XC + 110) / 220, 'φ=' + phi.toFixed(0) + '°', '#dc2626');
      var ox = 220, oy = 130;
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + R * 1.4, oy); g.stroke();
      g.strokeStyle = '#16a34a'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox + R * 1.4, oy); g.lineTo(ox + R * 1.4, oy - X * 0.7); g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + R * 1.4, oy - X * 0.7); g.stroke();
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('R=' + R + 'Ω', ox + R * 0.6, oy + 16);
      g.fillText('Z=' + Z.toFixed(1) + 'Ω', ox + R * 0.5, oy - X * 0.35 - 10);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 42. CLASS 12 CH 8, 9 & 10: 1D + 2D Optics (Thin Lens & YDSE Fringes)
  function renderOptics2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Focal f (cm):</span><input data-f type="range" min="10" max="30" step="5" value="20" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Object |u| (cm):</span><input data-u type="range" min="15" max="80" step="5" value="40" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var f = parseFloat(q('[data-f]').value), u = -parseFloat(q('[data-u]').value);
      var v = (u * f) / (u + f), m = v / u;
      q('[data-out]').innerHTML = '<b>v = uf/(u+f)</b> = <span style="color:#dc2626">' + (isFinite(v) ? v.toFixed(1) + ' cm' : '∞') + '</span> &nbsp;|&nbsp; <b>m = v/u</b> = ' + (isFinite(m) ? m.toFixed(2) : '∞') + ' &nbsp;|&nbsp; ' + (v > 0 ? 'Real & Inverted' : 'Virtual & Erect');
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 28, 520, '2F', 'F → Optical Center', Math.min(0.9, Math.abs(u) / 80), 'u=' + u + 'cm', '#2563eb');
      var cx = 320, cy = 122;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(40, cy); g.lineTo(600, cy); g.stroke();
      g.strokeStyle = '#0284c7'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy, 8, 52, 0, 0, Math.PI * 2); g.stroke();
      var ox = cx + u * 2.5;
      g.strokeStyle = '#dc2626'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox, cy); g.lineTo(ox, cy - 34); g.stroke();
      if (isFinite(v) && Math.abs(v) < 110) {
        var ix = cx + v * 2.5, ih = m * 34;
        g.strokeStyle = '#16a34a'; g.lineWidth = 3; g.beginPath(); g.moveTo(ix, cy); g.lineTo(ix, cy - ih); g.stroke();
      }
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Object', ox - 18, cy + 16);
      g.fillText('Convex Lens (f=' + f + 'cm)', cx - 55, cy + 62);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // 43. CLASS 12 CH 11–14: 1D + 2D Modern Physics (Photoelectric & Nuclear Decay)
  function renderModern2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Photon hν (eV):</span><input data-hv type="range" min="1" max="8" step="0.5" value="5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Work Fn φ₀ (eV):</span><input data-phi type="range" min="1.5" max="5" step="0.5" value="2.5" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var hv = parseFloat(q('[data-hv]').value), phi = parseFloat(q('[data-phi]').value);
      var kmax = Math.max(0, hv - phi), emit = hv >= phi;
      q('[data-out]').innerHTML = '<b>K_max = hν − φ₀</b> = <span style="color:#dc2626">' + kmax.toFixed(1) + ' eV</span> &nbsp;|&nbsp; <b>V_stop</b> = ' + kmax.toFixed(1) + ' V &nbsp;|&nbsp; <b>' + (emit ? 'Photoemission ON' : 'Below Threshold!') + '</b>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      draw1DStrip(g, 60, 28, 520, '0 eV', '8 eV', hv / 8, 'hν=' + hv + 'eV', emit ? '#16a34a' : '#dc2626');
      var ox = 80, oy = 165, scX = 55, scY = 20;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ox, 45); g.lineTo(ox, oy); g.lineTo(w - 30, oy); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      g.moveTo(ox + phi * scX, oy); g.lineTo(ox + 8 * scX, oy - (8 - phi) * scY); g.stroke();
      g.fillStyle = emit ? '#16a34a' : '#dc2626';
      g.beginPath(); g.arc(ox + hv * scX, oy - kmax * scY, 6, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('Threshold hν₀ = φ₀ = ' + phi + ' eV', ox + phi * scX - 30, oy + 16);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  function renderOrganicRxn2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? 'कार्बनिक अभिक्रिया एवं ऊर्जा आरेख सिमुलेटर (Organic Reaction 2D)' : 'Interactive Organic Reaction &amp; Energy Profile Simulator') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>' + (hi ? 'अभिक्रिया प्रकार' : 'Reaction') + ': <select data-k="mode"><option value="sn2">SN2 (1-Step Concerted)</option><option value="sn1">SN1 (Carbocation Intermediate)</option><option value="e2">E2 (Elimination vs T)</option><option value="aldol">Nucleophilic Addition / Aldol</option></select></label>' +
      '<label>T (K): <input type="range" data-k="T" min="250" max="450" step="5" value="300"> <span data-v="T">300</span></label>' +
      '<label>' + (hi ? 'इलेक्ट्रॉन दाता (+I/+M) प्रभाव' : 'Substituent (+I/+M)') + ': <input type="range" data-k="sub" min="-3" max="3" step="1" value="1"> <span data-v="sub">1</span></label>' +
      '<label>' + (hi ? 'विलायक ध्रुवीयता' : 'Solvent Polarity') + ': <input type="range" data-k="sol" min="1" max="10" step="1" value="6"> <span data-v="sol">6</span></label>' +
      '</div><div class="i2d-readout" data-out></div>' +
      '<canvas width="640" height="230"></canvas>';
    var q = function (s) { return box.querySelector(s); };
    var cv = prepCanvas(q('canvas'));
    function draw() {
      var mode = q('[data-k="mode"]').value;
      var T = +q('[data-k="T"]').value;
      var sub = +q('[data-k="sub"]').value;
      var sol = +q('[data-k="sol"]').value;
      q('[data-v="T"]').textContent = T;
      q('[data-v="sub"]').textContent = (sub > 0 ? '+' : '') + sub;
      q('[data-v="sol"]').textContent = sol + '/10';
      var ea = 68 - sub * 5 - (mode === 'sn1' ? sol * 2.4 : mode === 'sn2' ? (10 - sol) * 1.4 : (T - 250) * 0.08);
      ea = Math.max(18, Math.min(95, ea));
      var dH = (mode === 'e2' ? 12 - (T - 300) * 0.14 : -18 - sub * 3);
      var kRel = Math.exp((70 - ea) / (0.008314 * T * 4)) * (T / 300);
      var elimPct = mode === 'e2' ? Math.min(96, Math.max(15, Math.round(35 + (T - 250) * 0.3))) : Math.min(92, Math.max(8, Math.round(12 + (T - 250) * 0.2)));
      var majPct = mode === 'e2' ? elimPct : (100 - Math.round(elimPct * 0.25));
      q('[data-out]').innerHTML = '<b>E<sub>a</sub></b> = <span style="color:#dc2626">' + ea.toFixed(1) + ' kJ/mol</span> &nbsp;|&nbsp; <b>ΔH</b> = <span style="color:#2563eb">' + dH.toFixed(1) + ' kJ/mol</span> &nbsp;|&nbsp; <b>' + (hi ? 'सापेक्ष दर' : 'Rel. Rate') + '</b> = ' + kRel.toFixed(2) + '× &nbsp;|&nbsp; <b>' + (hi ? 'मुख्य उत्पाद' : 'Major Product') + '</b> = <span style="color:#059669">' + majPct + '%</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 55, 20, w - 80, h - 55, 32);
      g.strokeStyle = '#334155'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(55, 20); g.lineTo(55, h - 35); g.lineTo(w - 25, h - 35); g.stroke();
      var baseY = 145, prodY = Math.max(45, Math.min(180, baseY + dH * 1.1));
      var peak1Y = Math.max(28, baseY - ea * 1.15);
      g.strokeStyle = '#2563eb'; g.lineWidth = 3.2; g.beginPath();
      g.moveTo(75, baseY);
      if (mode === 'sn1' || mode === 'aldol') {
        var midY = baseY - ea * 0.48 + 18;
        var peak2Y = Math.max(36, midY - 26);
        g.bezierCurveTo(150, baseY, 175, peak1Y, 240, peak1Y);
        g.bezierCurveTo(285, peak1Y, 305, midY, 345, midY);
        g.bezierCurveTo(385, midY, 405, peak2Y, 445, peak2Y);
        g.bezierCurveTo(490, peak2Y, 515, prodY, 585, prodY);
      } else {
        g.bezierCurveTo(190, baseY, 240, peak1Y, 330, peak1Y);
        g.bezierCurveTo(420, peak1Y, 470, prodY, 585, prodY);
      }
      g.stroke();
      drawArrow(g, 130, baseY, 130, peak1Y, '#dc2626', 2, 7);
      drawPill(g, 'Ea=' + ea.toFixed(0) + ' kJ', 136, (baseY + peak1Y) / 2 - 10, '#dc2626', '#fff');
      drawPill(g, hi ? 'अभिकारक (R)' : 'Reactant (R)', 65, baseY + 8, '#0f172a', '#fff');
      drawPill(g, hi ? 'उत्पाद (P)' : 'Product (P)', 510, prodY + 8, '#059669', '#fff');
      g.font = 'bold 11.5px system-ui'; g.fillStyle = '#334155';
      g.fillText(hi ? 'अभिक्रिया निर्देशांक (Reaction Coordinate) →' : 'Reaction Coordinate →', 240, h - 14);
    }
    box.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', draw); i.addEventListener('change', draw); });
    draw();
  }

  function renderInorganicTrend2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? 'अकार्बनिक आवर्त प्रवृत्ति व धातुकर्म सिमुलेटर (2D)' : 'Interactive Inorganic Trends &amp; Ellingham Simulator') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>' + (hi ? 'मोड' : 'Mode') + ': <select data-k="mode"><option value="periodic">Periodic Trends (Z = 1..30)</option><option value="ellingham">Ellingham ΔG° vs T (Metallurgy)</option></select></label>' +
      '<label>Z / T: <input type="range" data-k="x" min="1" max="30" step="1" value="11"> <span data-v="x">11</span></label>' +
      '</div><div class="i2d-readout" data-out></div>' +
      '<canvas width="640" height="230"></canvas>';
    var q = function (s) { return box.querySelector(s); };
    var cv = prepCanvas(q('canvas'));
    var SYM = ['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn'];
    var IE = [13.6,24.6,5.4,9.3,8.3,11.3,14.5,13.6,17.4,21.6,5.1,7.6,6.0,8.2,10.5,10.4,13.0,15.8,4.3,6.1,6.6,6.8,6.7,6.8,7.4,7.9,7.9,7.6,7.7,9.4];
    var RAD = [53,31,167,112,87,67,56,48,42,38,190,145,118,111,98,88,79,71,243,194,184,176,171,166,161,156,152,149,145,142];
    function draw() {
      var mode = q('[data-k="mode"]').value;
      var val = +q('[data-k="x"]').value;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 50, 20, w - 75, h - 55, 30);
      g.strokeStyle = '#334155'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(50, 20); g.lineTo(50, h - 35); g.lineTo(w - 25, h - 35); g.stroke();
      if (mode === 'periodic') {
        var Z = val;
        q('[data-v="x"]').textContent = 'Z=' + Z + ' (' + SYM[Z - 1] + ')';
        q('[data-out]').innerHTML = '<b>Element</b> = <span style="color:#2563eb">' + SYM[Z - 1] + ' (Z=' + Z + ')</span> &nbsp;|&nbsp; <b>IE₁</b> = <span style="color:#dc2626">' + IE[Z - 1].toFixed(1) + ' eV</span> &nbsp;|&nbsp; <b>Radius</b> = <span style="color:#059669">' + RAD[Z - 1] + ' pm</span>';
        g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
        for (var i = 0; i < 30; i++) {
          var px = 65 + i * 18.5, py = h - 40 - IE[i] * 6.2;
          if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
        g.strokeStyle = '#059669'; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath();
        for (var j = 0; j < 30; j++) {
          var rx = 65 + j * 18.5, ry = h - 40 - RAD[j] * 0.62;
          if (j === 0) g.moveTo(rx, ry); else g.lineTo(rx, ry);
        }
        g.stroke(); g.setLineDash([]);
        var cx = 65 + (Z - 1) * 18.5;
        g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, h - 40 - IE[Z - 1] * 6.2, 5.5, 0, Math.PI * 2); g.fill();
        drawPill(g, 'IE₁ (Blue) & Radius (Green)', 390, 26, '#0f172a', '#fff');
      } else {
        var T = 300 + (val - 1) * 70;
        q('[data-v="x"]').textContent = T + ' K';
        var dgFe = -530 + 0.16 * T;
        var dgC = -220 - 0.175 * T;
        var canReduce = dgC < dgFe;
        q('[data-out]').innerHTML = '<b>T</b> = ' + T + ' K &nbsp;|&nbsp; <b>ΔG°(Fe→FeO)</b> = ' + dgFe.toFixed(0) + ' kJ &nbsp;|&nbsp; <b>ΔG°(C→CO)</b> = <span style="color:#dc2626">' + dgC.toFixed(0) + ' kJ</span> &nbsp;|&nbsp; <b>' + (canReduce ? (hi ? 'C अपचयन संभव ✓' : 'C reduces FeO ✓') : (hi ? 'C अपचयन नहीं ✗' : 'C cannot reduce ✗')) + '</b>';
        g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
        g.moveTo(65, h - 40 - (-530 + 0.16 * 300 + 700) * 0.2);
        g.lineTo(590, h - 40 - (-530 + 0.16 * 2330 + 700) * 0.2);
        g.stroke();
        g.strokeStyle = '#dc2626'; g.lineWidth = 3; g.beginPath();
        g.moveTo(65, h - 40 - (-220 - 0.175 * 300 + 700) * 0.2);
        g.lineTo(590, h - 40 - (-220 - 0.175 * 2330 + 700) * 0.2);
        g.stroke();
        var tx = 65 + (T - 300) / 2030 * 525;
        g.strokeStyle = '#059669'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(tx, 25); g.lineTo(tx, h - 35); g.stroke(); g.setLineDash([]);
        drawPill(g, 'Fe→FeO (Blue) | C→CO (Red)', 380, 26, '#0f172a', '#fff');
      }
    }
    box.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', draw); i.addEventListener('change', draw); });
    draw();
  }

  function renderLine2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? 'सरल रेखा व बिंदु-दूरी सिमुलेटर (Straight Line 2D)' : 'Interactive Straight Line &amp; Distance Simulator') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>m: <input type="range" data-k="m" min="-3" max="3" step="0.25" value="1"> <span data-v="m">1</span></label>' +
      '<label>c: <input type="range" data-k="c" min="-4" max="4" step="0.5" value="1"> <span data-v="c">1</span></label>' +
      '<label>x₀: <input type="range" data-k="x0" min="-4" max="4" step="0.5" value="2"> <span data-v="x0">2</span></label>' +
      '<label>y₀: <input type="range" data-k="y0" min="-4" max="4" step="0.5" value="-1"> <span data-v="y0">-1</span></label>' +
      '</div><div class="i2d-readout" data-out></div>' +
      '<canvas width="640" height="235"></canvas>';
    var q = function (s) { return box.querySelector(s); };
    var cv = prepCanvas(q('canvas'));
    function draw() {
      var m = +q('[data-k="m"]').value, c = +q('[data-k="c"]').value;
      var x0 = +q('[data-k="x0"]').value, y0 = +q('[data-k="y0"]').value;
      q('[data-v="m"]').textContent = m; q('[data-v="c"]').textContent = c;
      q('[data-v="x0"]').textContent = x0; q('[data-v="y0"]').textContent = y0;
      var theta = Math.atan(m) * 180 / Math.PI;
      var dist = Math.abs(m * x0 - y0 + c) / Math.hypot(m, 1);
      q('[data-out]').innerHTML = '<b>y = ' + m + 'x ' + (c >= 0 ? '+ ' : '− ') + Math.abs(c) + '</b> &nbsp;|&nbsp; <b>θ</b> = ' + theta.toFixed(1) + '° &nbsp;|&nbsp; <b>d<sub>⊥</sub> from (' + x0 + ',' + y0 + ')</b> = <span style="color:#dc2626">' + dist.toFixed(2) + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h / 2, sc = 24;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 24);
      g.strokeStyle = '#475569'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(20, cy); g.lineTo(w - 20, cy); g.moveTo(cx, 10); g.lineTo(cx, h - 10); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      g.moveTo(cx - 8 * sc, cy - (m * -8 + c) * sc);
      g.lineTo(cx + 8 * sc, cy - (m * 8 + c) * sc);
      g.stroke();
      var k = -(m * x0 - y0 + c) / (m * m + 1);
      var xf = x0 + m * k, yf = y0 - k;
      g.strokeStyle = '#dc2626'; g.lineWidth = 2; g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(cx + x0 * sc, cy - y0 * sc); g.lineTo(cx + xf * sc, cy - yf * sc); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx + x0 * sc, cy - y0 * sc, 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#059669'; g.beginPath(); g.arc(cx + xf * sc, cy - yf * sc, 4.5, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  function renderGeom3dProj2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? '3D सदिश व दिक्-कोज्या प्रक्षेपण सिमुलेटर (2D)' : 'Interactive 3D Direction Cosines &amp; Projection Simulator') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>a (x): <input type="range" data-k="a" min="-5" max="5" step="1" value="3"> <span data-v="a">3</span></label>' +
      '<label>b (y): <input type="range" data-k="b" min="-5" max="5" step="1" value="4"> <span data-v="b">4</span></label>' +
      '<label>c (z): <input type="range" data-k="c" min="-5" max="5" step="1" value="2"> <span data-v="c">2</span></label>' +
      '</div><div class="i2d-readout" data-out></div>' +
      '<canvas width="640" height="230"></canvas>';
    var q = function (s) { return box.querySelector(s); };
    var cv = prepCanvas(q('canvas'));
    function draw() {
      var a = +q('[data-k="a"]').value, b = +q('[data-k="b"]').value, c = +q('[data-k="c"]').value;
      q('[data-v="a"]').textContent = a; q('[data-v="b"]').textContent = b; q('[data-v="c"]').textContent = c;
      var mag = Math.hypot(a, b, c) || 1;
      var l = a / mag, m = b / mag, n = c / mag;
      q('[data-out]').innerHTML = '<b>|r|</b> = ' + mag.toFixed(2) + ' &nbsp;|&nbsp; <b>(l, m, n)</b> = (' + l.toFixed(2) + ', ' + m.toFixed(2) + ', ' + n.toFixed(2) + ') &nbsp;|&nbsp; <b>l²+m²+n²</b> = <span style="color:#059669">' + (l*l + m*m + n*n).toFixed(2) + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height, ox = w / 2, oy = h / 2 + 20;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 28);
      drawArrow(g, ox, oy, ox + 150, oy, '#64748b', 1.6, 6);
      drawArrow(g, ox, oy, ox, oy - 105, '#64748b', 1.6, 6);
      drawArrow(g, ox, oy, ox - 95, oy + 65, '#64748b', 1.6, 6);
      var px = ox + a * 22 - c * 13, py = oy - b * 18 + c * 9;
      drawArrow(g, ox, oy, px, py, '#2563eb', 3, 9);
      g.font = 'bold 12px system-ui'; g.fillStyle = '#0f172a';
      g.fillText('P(' + a + ',' + b + ',' + c + ')', px + 6, py - 4);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  function renderNumberGeo2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? 'ज्यामिति व संख्या सिद्धांत सिमुलेटर (2D)' : 'Interactive Euclidean Circle &amp; Number Theory Simulator') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>θ (°): <input type="range" data-k="th" min="20" max="170" step="5" value="80"> <span data-v="th">80</span></label>' +
      '<label>R: <input type="range" data-k="r" min="40" max="90" step="5" value="75"> <span data-v="r">75</span></label>' +
      '</div><div class="i2d-readout" data-out></div>' +
      '<canvas width="640" height="230"></canvas>';
    var q = function (s) { return box.querySelector(s); };
    var cv = prepCanvas(q('canvas'));
    function draw() {
      var th = +q('[data-k="th"]').value, r = +q('[data-k="r"]').value;
      q('[data-v="th"]').textContent = th + '°'; q('[data-v="r"]').textContent = r;
      var chord = 2 * r * Math.sin((th * Math.PI / 180) / 2);
      q('[data-out]').innerHTML = '<b>Central ∠</b> = ' + th + '° &nbsp;|&nbsp; <b>Inscribed ∠</b> = <span style="color:#dc2626">' + (th / 2).toFixed(1) + '°</span> &nbsp;|&nbsp; <b>Chord</b> = <span style="color:#2563eb">' + chord.toFixed(1) + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h / 2 + 5;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
      var a1 = Math.PI / 2 - (th * Math.PI / 360), a2 = Math.PI / 2 + (th * Math.PI / 360);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      var xp = cx, yp = cy - r;
      g.strokeStyle = '#059669'; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(xp, yp); g.lineTo(x2, y2); g.stroke();
      g.strokeStyle = '#64748b'; g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(cx, cy); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  function renderWavyCurve2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.06)">' +
        '<canvas width="640" height="270" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">' +
            '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'शून्यक a:' : 'Root a:') + '</span>' +
              '<input type="range" data-ra min="-4" max="-1" step="0.5" value="-2" style="flex:1;accent-color:#2563eb">' +
            '</label>' +
            '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'सम घात b (bounce):' : 'Even root b:') + '</span>' +
              '<input type="range" data-rb min="0" max="2" step="0.5" value="1" style="flex:1;accent-color:#d97706">' +
            '</label>' +
            '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'हर c (hole):' : 'Denom c:') + '</span>' +
              '<input type="range" data-rc min="2.5" max="4.5" step="0.5" value="3" style="flex:1;accent-color:#dc2626">' +
            '</label>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#334155"></div>' +
        '</div>' +
      '</div>';
    var cv = box.querySelector('canvas'), ra = box.querySelector('[data-ra]'), rb = box.querySelector('[data-rb]'), rc = box.querySelector('[data-rc]'), info = box.querySelector('[data-info]');
    function draw() {
      var a = parseFloat(ra.value), b = parseFloat(rb.value), c = parseFloat(rc.value);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 15, w - 40, h - 45, 32);
      var ox = w / 2, oy = h / 2 + 5, sx = 46;
      // Axis
      g.strokeStyle = '#475569'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(30, oy); g.lineTo(w - 30, oy); g.stroke();
      // Shade positive regions: (-inf, a] and (c, +inf) since (x-b)^2 >= 0 doesn't flip sign!
      g.fillStyle = 'rgba(22,163,74,0.14)';
      g.fillRect(30, 22, ox + a * sx - 30, oy - 22);
      g.fillRect(ox + c * sx, 22, w - 30 - (ox + c * sx), oy - 22);
      g.fillStyle = 'rgba(220,38,38,0.10)';
      g.fillRect(ox + a * sx, oy, (c - a) * sx, h - 35 - oy);
      // Smooth wavy curve
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var px = 34; px <= w - 34; px += 2) {
        var x = (px - ox) / sx;
        var val = ((x - a) * (x - b) * (x - b)) / (x - c);
        if (Math.abs(x - c) < 0.08) { g.stroke(); g.beginPath(); continue; }
        var py = oy - Math.max(-95, Math.min(95, val * 7));
        if (px === 34 || Math.abs(x - c - 0.08) < 0.05) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      // Vertical asymptote at x = c
      g.strokeStyle = '#dc2626'; g.lineWidth = 1.5; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(ox + c * sx, 20); g.lineTo(ox + c * sx, h - 30); g.stroke(); g.setLineDash([]);
      // Critical points
      [[a, true, '#16a34a', 'a=' + a], [b, true, '#d97706', 'b=' + b + ' (even)'], [c, false, '#dc2626', 'c=' + c + ' (≠0)']].forEach(function (pt) {
        var xpx = ox + pt[0] * sx;
        g.beginPath(); g.arc(xpx, oy, 6, 0, Math.PI * 2);
        g.fillStyle = pt[1] ? pt[2] : '#fff'; g.fill();
        g.strokeStyle = pt[2]; g.lineWidth = 2.5; g.stroke();
        g.fillStyle = '#0f172a'; g.font = '700 11.5px system-ui'; g.textAlign = 'center';
        g.fillText(pt[3], xpx, oy + 20);
      });
      // Sign labels
      g.font = '800 15px system-ui';
      g.fillStyle = '#16a34a'; g.fillText('+', (30 + ox + a * sx) / 2, oy - 38);
      g.fillStyle = '#dc2626'; g.fillText('−', (ox + a * sx + ox + b * sx) / 2, oy + 42);
      g.fillStyle = '#dc2626'; g.fillText('− (bounce!)', (ox + b * sx + ox + c * sx) / 2, oy + 42);
      g.fillStyle = '#16a34a'; g.fillText('+', (ox + c * sx + w - 30) / 2, oy - 38);
      info.innerHTML = '<b>f(x) = (x − ' + a + ')(x − ' + b + ')² / (x − ' + c + ') ≥ 0</b> &nbsp;⇒&nbsp; <span style="color:#16a34a;font-weight:700">x ∈ (−∞, ' + a + '] ∪ {' + b + '} ∪ (' + c + ', ∞)</span>';
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  function renderModLog2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.06)">' +
        '<canvas width="640" height="270" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">' +
            '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'मोडुलस अंतर |x+a|+|x−a| (a):' : 'Tub half-width a:') + '</span>' +
              '<input type="range" data-a min="0.5" max="3" step="0.5" value="2" style="flex:1;accent-color:#2563eb">' +
            '</label>' +
            '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'लघुगणक आधार b:' : 'Log base b:') + '</span>' +
              '<input type="range" data-b min="0.3" max="3" step="0.1" value="2" style="flex:1;accent-color:#dc2626">' +
            '</label>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#334155"></div>' +
        '</div>' +
      '</div>';
    var cv = box.querySelector('canvas'), sa = box.querySelector('[data-a]'), sb = box.querySelector('[data-b]'), info = box.querySelector('[data-info]');
    function draw() {
      var a = parseFloat(sa.value), b = parseFloat(sb.value);
      if (Math.abs(b - 1) < 0.08) b = 1.2;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      // Left panel: y = |x+a| + |x-a|
      var lx = 165, ly = 215, sc = 24;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(25, ly); g.lineTo(305, ly); g.moveTo(lx, 20); g.lineTo(lx, 245); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.8; g.beginPath();
      for (var x = -5; x <= 5; x += 0.1) {
        var y = Math.abs(x + a) + Math.abs(x - a);
        var px = lx + x * sc, py = ly - y * 14;
        if (x === -5) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.fillStyle = '#1d4ed8'; g.font = '700 12px system-ui'; g.textAlign = 'center';
      g.fillText('y = |x+' + a + '| + |x−' + a + '|  (min = ' + (2 * a).toFixed(1) + ')', lx, 22);
      // Right panel: y = log_b(x)
      var rx = 385, ry = 140, rsc = 32;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(340, ry); g.lineTo(615, ry); g.moveTo(rx, 20); g.lineTo(rx, 245); g.stroke();
      g.strokeStyle = b > 1 ? '#16a34a' : '#dc2626'; g.lineWidth = 2.8; g.beginPath();
      var started = false;
      for (var x2 = 0.08; x2 <= 6.5; x2 += 0.08) {
        var y2 = Math.log(x2) / Math.log(b);
        var px2 = rx + x2 * rsc, py2 = ry - y2 * 26;
        if (py2 < 22 || py2 > 245) continue;
        if (!started) { g.moveTo(px2, py2); started = true; } else g.lineTo(px2, py2);
      }
      g.stroke();
      g.fillStyle = b > 1 ? '#15803d' : '#b91c1c';
      g.fillText('y = log_' + b.toFixed(1) + '(x)  [' + (b > 1 ? 'Increasing (b>1)' : 'Decreasing (0<b<1)') + ']', 485, 22);
      info.innerHTML = (hi
        ? '<b>बायें:</b> |x+a|+|x−a| का न्यूनतम मान <b>2a = ' + (2 * a).toFixed(1) + '</b> (समतल तली)। &nbsp;|&nbsp; <b>दायें:</b> आधार b = ' + b.toFixed(1) + ' → ' + (b > 1 ? 'असमिका चिन्ह समान रहता है' : 'असमिका चिन्ह पलटता है!')
        : '<b>Left:</b> |x+a|+|x−a| has flat minimum <b>2a = ' + (2 * a).toFixed(1) + '</b> on [−a, a]. &nbsp;|&nbsp; <b>Right:</b> base b = ' + b.toFixed(1) + ' → ' + (b > 1 ? 'inequality sign preserved' : 'inequality sign FLIPS!'));
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  function renderFluxGauss2D(box) {
    var hi = isHi();
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.06)">' +
        '<canvas width="640" height="270" style="width:100%;height:auto;display:block;background:#f8fafc"></canvas>' +
        '<div style="display:grid;gap:8px;padding:10px 14px;background:#f1f5f9;border-top:1px solid #cbd5e1;font:600 12.5px system-ui">' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">' +
            '<label style="flex:1;min-width:160px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'अक्षीय दूरी x:' : 'Axial distance x:') + '</span>' +
              '<input type="range" data-x min="0.2" max="3.0" step="0.1" value="1.0" style="flex:1;accent-color:#2563eb">' +
            '</label>' +
            '<label style="flex:1;min-width:160px;display:flex;align-items:center;gap:6px">' +
              '<span>' + (hi ? 'चकती त्रिज्या R:' : 'Disc radius R:') + '</span>' +
              '<input type="range" data-r min="0.5" max="2.5" step="0.1" value="1.0" style="flex:1;accent-color:#d97706">' +
            '</label>' +
          '</div>' +
          '<div data-info style="font-size:12px;color:#334155"></div>' +
        '</div>' +
      '</div>';
    var cv = box.querySelector('canvas'), sx = box.querySelector('[data-x]'), sr = box.querySelector('[data-r]'), info = box.querySelector('[data-info]');
    function draw() {
      var x = parseFloat(sx.value), R = parseFloat(sr.value);
      var cosT = x / Math.sqrt(x * x + R * R);
      var theta = Math.acos(cosT) * 180 / Math.PI;
      var frac = 0.5 * (1 - cosT);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var qx = 130, qy = h / 2, scale = 95;
      var dx = qx + x * scale, rpx = R * scale * 0.65;
      // Axis
      g.strokeStyle = '#94a3b8'; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(40, qy); g.lineTo(w - 40, qy); g.stroke(); g.setLineDash([]);
      // Cone rays
      g.fillStyle = 'rgba(37,99,235,0.10)';
      g.beginPath(); g.moveTo(qx, qy); g.lineTo(dx, qy - rpx); g.lineTo(dx, qy + rpx); g.closePath(); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(qx, qy); g.lineTo(dx, qy - rpx); g.moveTo(qx, qy); g.lineTo(dx, qy + rpx); g.stroke();
      // Field arrows inside cone
      [-0.6, -0.3, 0, 0.3, 0.6].forEach(function (f) {
        drawArrow(g, qx + 25, qy + f * 12, dx - 10, qy + f * rpx, '#3b82f6', 1.6);
      });
      // Disc
      g.strokeStyle = '#d97706'; g.lineWidth = 5;
      g.beginPath(); g.ellipse(dx, qy, 14, rpx, 0, 0, Math.PI * 2); g.stroke();
      // Charge +q
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(qx, qy, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.font = '700 12px system-ui'; g.textAlign = 'center';
      g.fillText('+q', qx, qy + 4);
      g.fillStyle = '#0f172a'; g.font = '700 12.5px system-ui';
      g.fillText('θ = ' + theta.toFixed(1) + '°', qx + 65, qy - 16);
      g.fillText('R = ' + R.toFixed(1), dx + 38, qy - rpx + 14);
      info.innerHTML = '<b>Ω = 2π(1 − cos θ) = ' + (2 * Math.PI * (1 - cosT)).toFixed(3) + ' sr</b> &nbsp;|&nbsp; <b style="color:#16a34a">Φ = (q/2ε₀)(1 − cos θ) = ' + (frac * 100).toFixed(1) + '% of q/ε₀</b>';
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // Chemistry Batch 1: Quantum Orbitals & Radial Probability Nodes Simulator
  function renderQuantumOrb2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="230" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>Principal (n): <b data-nv>3</b></span><input data-n type="range" min="1" max="4" step="1" value="3" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>Azimuthal (l): <b data-lv>0 (s)</b></span><input data-l type="range" min="0" max="3" step="1" value="0" style="flex:1;accent-color:#0d9488"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var subNames = ['s', 'p', 'd', 'f'];
    function radialPdf(n, l, r) {
      // Hydrogenic radial probability density 4*pi*r^2*|R_nl(r)|^2 (a0 = 1)
      var rho = (2 * r) / n;
      var R = 0;
      if (n === 1 && l === 0) R = 2 * Math.exp(-r);
      else if (n === 2 && l === 0) R = (1 / Math.SQRT2) * (1 - r / 2) * Math.exp(-r / 2);
      else if (n === 2 && l === 1) R = (1 / (2 * Math.sqrt(6))) * r * Math.exp(-r / 2);
      else if (n === 3 && l === 0) R = (2 / (3 * Math.sqrt(3))) * (1 - (2 * r) / 3 + (2 * r * r) / 27) * Math.exp(-r / 3);
      else if (n === 3 && l === 1) R = (8 / (27 * Math.sqrt(6))) * (1 - r / 6) * r * Math.exp(-r / 3);
      else if (n === 3 && l === 2) R = (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3);
      else if (n === 4 && l === 0) R = 0.25 * (1 - 0.75 * r + 0.125 * r * r - (r * r * r) / 192) * Math.exp(-r / 4);
      else if (n === 4 && l === 1) R = (Math.sqrt(5 / 3) / 16) * (1 - 0.25 * r + (r * r) / 80) * r * Math.exp(-r / 4);
      else if (n === 4 && l === 2) R = (1 / (64 * Math.sqrt(5))) * (1 - r / 12) * r * r * Math.exp(-r / 4);
      else R = (1 / (768 * Math.sqrt(35))) * r * r * r * Math.exp(-r / 4);
      return r * r * R * R;
    }
    function draw() {
      var n = parseInt(q('[data-n]').value, 10);
      var lInput = q('[data-l]');
      var l = Math.min(parseInt(lInput.value, 10), n - 1);
      lInput.value = l;
      q('[data-nv]').textContent = n;
      q('[data-lv]').textContent = l + ' (' + subNames[l] + ')';
      var radNodes = n - l - 1, angNodes = l, totNodes = n - 1;
      var orbs = 2 * l + 1, maxE = 2 * orbs;
      q('[data-out]').innerHTML =
        '<b>Orbital: ' + n + subNames[l] + '</b> &nbsp;|&nbsp; <b>Radial Nodes (n−l−1):</b> <span style="color:#dc2626">' + radNodes +
        '</span> &nbsp;|&nbsp; <b>Angular Nodes (l):</b> <span style="color:#2563eb">' + angNodes +
        '</span> &nbsp;|&nbsp; <b>Total Nodes:</b> ' + totNodes +
        ' &nbsp;|&nbsp; <b>Orbitals:</b> ' + orbs + ' (' + maxE + ' e⁻)';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 52, 18, w - 76, h - 54, 32);
      var padL = 52, padT = 18, pw = w - 76, ph = h - 54;
      var rMax = n === 1 ? 8 : (n === 2 ? 14 : (n === 3 ? 24 : 36));
      var pts = [], maxP = 1e-9;
      for (var i = 0; i <= 240; i++) {
        var r = (i / 240) * rMax;
        var p = radialPdf(n, l, r);
        if (p > maxP) maxP = p;
        pts.push({ r: r, p: p });
      }
      // Axes
      g.strokeStyle = '#334155'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(padL, padT); g.lineTo(padL, padT + ph); g.lineTo(padL + pw, padT + ph); g.stroke();
      // Area & curve
      g.beginPath();
      pts.forEach(function (pt, idx) {
        var x = padL + (pt.r / rMax) * pw;
        var y = padT + ph - (pt.p / maxP) * (ph - 14);
        if (idx === 0) g.moveTo(x, y); else g.lineTo(x, y);
      });
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.6; g.stroke();
      g.lineTo(padL + pw, padT + ph); g.lineTo(padL, padT + ph); g.closePath();
      g.fillStyle = 'rgba(37,99,235,0.14)'; g.fill();
      // Mark radial nodes (local minima near 0 between peaks)
      for (var k = 1; k < pts.length - 1; k++) {
        if (pts[k].p <= pts[k - 1].p && pts[k].p <= pts[k + 1].p && pts[k].p < maxP * 0.015 && pts[k].r > 0.3) {
          var nx = padL + (pts[k].r / rMax) * pw, ny = padT + ph;
          g.fillStyle = '#dc2626'; g.beginPath(); g.arc(nx, ny, 4.5, 0, Math.PI * 2); g.fill();
          g.font = 'bold 10.5px system-ui'; g.fillText('Node', nx - 13, ny - 9);
        }
      }
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('4πr²R²(' + n + subNames[l] + ')', padL + 8, padT + 14);
      g.fillText('r / a₀ → (0 to ' + rMax + ')', padL + pw - 110, padT + ph + 22);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // Chemistry Batch 1: Multi-Trend Periodic Properties Simulator (IE1, Radius, EGE, EN)
  function renderPeriodicTrends2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="225" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui;align-items:center">' +
          '<label style="display:flex;align-items:center;gap:6px"><span>Property:</span><select data-prop style="padding:4px 8px;border:1px solid #cbd5e1;border-radius:6px;font:600 12px system-ui">' +
            '<option value="ie">1st Ionisation Enthalpy (kJ/mol)</option>' +
            '<option value="rad">Atomic Radius (pm)</option>' +
            '<option value="ege">Electron Gain Enthalpy (kJ/mol)</option>' +
            '<option value="en">Pauling Electronegativity</option>' +
          '</select></label>' +
          '<label style="display:flex;align-items:center;gap:6px"><span>Series:</span><select data-ser style="padding:4px 8px;border:1px solid #cbd5e1;border-radius:6px;font:600 12px system-ui">' +
            '<option value="p2">Period 2 (Li → Ne)</option>' +
            '<option value="p3">Period 3 (Na → Ar)</option>' +
            '<option value="g17">Group 17 (F → I)</option>' +
          '</select></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    var DATA = {
      p2: {
        sym: ['Li','Be','B','C','N','O','F','Ne'],
        ie: [520, 899, 801, 1086, 1402, 1314, 1681, 2081],
        rad: [152, 111, 88, 77, 74, 66, 64, 154],
        ege: [-60, 48, -27, -122, 7, -141, -328, 116],
        en: [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 0],
        note: { ie: 'JEE Exceptions: Be (899) > B (801) [2s² full subshell]; N (1402) > O (1314) [2p³ half-filled].', rad: 'Covalent radii decrease Li→F; Ne is van der Waals radius (154 pm)!', ege: 'Be (+48), N (+7), Ne (+116) have positive Δ_eg H (endothermic).', en: 'Fluorine (4.0) is the most electronegative element.' }
      },
      p3: {
        sym: ['Na','Mg','Al','Si','P','S','Cl','Ar'],
        ie: [496, 738, 578, 786, 1012, 1000, 1251, 1521],
        rad: [186, 160, 143, 117, 110, 104, 99, 188],
        ege: [-53, 40, -43, -134, -72, -200, -349, 96],
        en: [0.9, 1.2, 1.5, 1.8, 2.1, 2.5, 3.0, 0],
        note: { ie: 'JEE Exceptions: Mg (738) > Al (578) and P (1012) > S (1000).', rad: 'Steady contraction Na→Cl; Ar jumps (van der Waals radius 188 pm).', ege: 'Cl (−349 kJ/mol) has the most negative Δ_eg H in the entire periodic table!', en: 'Increases smoothly from Na (0.9) to Cl (3.0).' }
      },
      g17: {
        sym: ['F','Cl','Br','I'],
        ie: [1681, 1251, 1140, 1008],
        rad: [64, 99, 114, 133],
        ege: [-328, -349, -325, -295],
        en: [4.0, 3.0, 2.8, 2.5],
        note: { ie: 'IE₁ decreases steadily down Group 17 as atomic size increases.', rad: 'Covalent radius increases down the group (extra shells added).', ege: 'JEE Classic Trap: |Δ_eg H| of Cl (349) > F (328) due to compact 2p e⁻-e⁻ repulsion in F!', en: 'Electronegativity decreases F (4.0) > Cl (3.0) > Br (2.8) > I (2.5).' }
      }
    };
    function draw() {
      var prop = q('[data-prop]').value, ser = q('[data-ser]').value;
      var d = DATA[ser], vals = d[prop], syms = d.sym;
      q('[data-out]').innerHTML = '<b>Key Insight:</b> ' + d.note[prop];
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 52, 22, w - 82, h - 62, 34);
      var padL = 52, padT = 22, pw = w - 82, ph = h - 62;
      var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals);
      if (minV > 0) minV = 0;
      var span = (maxV - minV) || 1;
      g.strokeStyle = '#334155'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(padL, padT); g.lineTo(padL, padT + ph); g.lineTo(padL + pw, padT + ph); g.stroke();
      g.strokeStyle = '#0d9488'; g.lineWidth = 2.6; g.beginPath();
      var pts = syms.map(function (s, i) {
        var x = padL + (syms.length === 1 ? 0.5 : i / (syms.length - 1)) * (pw - 36) + 18;
        var y = padT + ph - ((vals[i] - minV) / span) * (ph - 22) - 8;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
        return { x: x, y: y, s: s, v: vals[i] };
      });
      g.stroke();
      pts.forEach(function (pt, i) {
        var isExc = (ser !== 'g17' && prop === 'ie' && (i === 2 || i === 5)) || (ser === 'g17' && prop === 'ege' && i === 1);
        g.fillStyle = isExc ? '#dc2626' : '#2563eb';
        g.beginPath(); g.arc(pt.x, pt.y, isExc ? 6 : 4.5, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#0f172a'; g.font = 'bold 11.5px system-ui';
        g.fillText(pt.s, pt.x - 8, padT + ph + 16);
        g.fillStyle = isExc ? '#dc2626' : '#334155'; g.font = 'bold 10.5px system-ui';
        g.fillText(String(pt.v), pt.x - 14, pt.y - 10);
      });
    }
    box.querySelectorAll('select').forEach(function (s) { s.addEventListener('change', draw); });
    draw();
  }


  function renderMoDiagram2D(box) {
    box.innerHTML =
      '<div class="i2d-head"><div class="i2d-t">Molecular Orbital (MO) Energy Diagram & Bond Order</div><div class="i2d-b">Bonding & Magnetism</div></div>' +
      '<div class="i2d-ctrls" style="display:grid;grid-template-columns:1fr;gap:8px;margin-bottom:8px;">' +
        '<label>Species: <select data-k="sp" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1">' +
          '<option value="B2">B₂ (10 e⁻, s-p mixing)</option>' +
          '<option value="C2">C₂ (12 e⁻, s-p mixing)</option>' +
          '<option value="N2" selected>N₂ (14 e⁻, s-p mixing)</option>' +
          '<option value="N2+">N₂⁺ (13 e⁻, s-p mixing)</option>' +
          '<option value="O2+">O₂⁺ (15 e⁻, no mixing)</option>' +
          '<option value="O2">O₂ (16 e⁻, no mixing)</option>' +
          '<option value="O2-">O₂⁻ (17 e⁻, no mixing)</option>' +
          '<option value="O22-">O₂²⁻ (18 e⁻, no mixing)</option>' +
          '<option value="F2">F₂ (18 e⁻, no mixing)</option>' +
        '</select></label>' +
      '</div>' +
      '<canvas width="640" height="270" style="width:100%;max-width:640px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc"></canvas>' +
      '<div class="i2d-read" style="margin-top:8px;font-size:13px;font-weight:600;color:#0f172a"></div>';
    var cv = box.querySelector('canvas'), g = cv.getContext('2d'), rd = box.querySelector('.i2d-read');
    var DATA = {
      'B2': { val: 6, mix: true, note: '2 unpaired e⁻ in π2p' },
      'C2': { val: 8, mix: true, note: 'Both π2p bonds (0 σ2p)' },
      'N2': { val: 10, mix: true, note: 'Triple bond, max stability' },
      'N2+': { val: 9, mix: true, note: '1 e⁻ removed from σ2pz' },
      'O2+': { val: 11, mix: false, note: '1 unpaired e⁻ in π*2p' },
      'O2': { val: 12, mix: false, note: '2 unpaired e⁻ in π*2p' },
      'O2-': { val: 13, mix: false, note: 'Superoxide ion' },
      'O22-': { val: 14, mix: false, note: 'Peroxide ion, diamagnetic' },
      'F2': { val: 14, mix: false, note: 'Single σ bond' }
    };
    function draw() {
      var sp = box.querySelector('[data-k="sp"]').value;
      var info = DATA[sp] || DATA['N2'];
      var e = info.val; // valence e- from 2s + 2p
      // Levels from bottom to top: [label, capacity, isBonding, y]
      var levels = info.mix ? [
        ['σ2s', 2, true, 232], ['σ*2s', 2, false, 198],
        ['π2px, π2py', 4, true, 152], ['σ2pz', 2, true, 118],
        ['π*2px, π*2py', 4, false, 78], ['σ*2pz', 2, false, 40]
      ] : [
        ['σ2s', 2, true, 232], ['σ*2s', 2, false, 198],
        ['σ2pz', 2, true, 156], ['π2px, π2py', 4, true, 118],
        ['π*2px, π*2py', 4, false, 78], ['σ*2pz', 2, false, 40]
      ];
      var rem = e, nb = 0, na = 0, unpaired = 0;
      g.clearRect(0, 0, cv.width, cv.height);
      g.fillStyle = '#0f172a'; g.font = 'bold 13px system-ui';
      g.fillText(sp + ' — ' + (info.mix ? 'With s–p Mixing (Z ≤ 7)' : 'Without s–p Mixing (Z ≥ 8)'), 20, 22);
      levels.forEach(function (lv) {
        var fill = Math.min(rem, lv[1]); rem -= fill;
        if (lv[2]) nb += fill; else na += fill;
        var boxes = lv[1] / 2;
        if (boxes === 1 && fill === 1) unpaired += 1;
        if (boxes === 2 && (fill === 1 || fill === 3)) unpaired += 1;
        if (boxes === 2 && fill === 2) unpaired += 2;
        var y = lv[3], x0 = 240;
        g.fillStyle = '#334155'; g.font = '12px system-ui';
        g.fillText(lv[0], 115, y + 4);
        for (var b = 0; b < boxes; b++) {
          var bx = x0 + b * 66;
          g.strokeStyle = lv[2] ? '#0284c7' : '#dc2626'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(bx, y); g.lineTo(bx + 50, y); g.stroke();
          var up = (boxes === 1) ? (fill >= 1) : (fill >= b + 1);
          var dn = (boxes === 1) ? (fill >= 2) : (fill >= boxes + b + 1);
          g.fillStyle = '#0f172a'; g.font = 'bold 14px system-ui';
          if (up) g.fillText('↑', bx + 12, y - 4);
          if (dn) g.fillText('↓', bx + 28, y - 4);
        }
      });
      var bo = (nb - na) / 2;
      var mag = unpaired > 0 ? ('Paramagnetic (' + unpaired + ' unpaired e⁻)') : 'Diamagnetic (0 unpaired e⁻)';
      rd.textContent = sp + ' | Bond Order = ' + bo + ' | ' + mag + ' | ' + info.note;
    }
    box.querySelector('select').addEventListener('change', draw);
    draw();
  }

  function renderEqBuffer2D(box) {
    box.innerHTML =
      '<div class="i2d-head"><div class="i2d-t">Acidic Buffer pH & Henderson–Hasselbalch Simulator</div><div class="i2d-b">Ionic Equilibrium</div></div>' +
      '<div class="i2d-ctrls" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px;">' +
        '<label>pKₐ: <span data-v="pka">4.76</span><input type="range" min="2" max="10" step="0.1" value="4.76" data-k="pka"></label>' +
        '<label>[Salt A⁻] (M): <span data-v="s">0.20</span><input type="range" min="0.02" max="1.0" step="0.02" value="0.20" data-k="s"></label>' +
        '<label>[Acid HA] (M): <span data-v="a">0.20</span><input type="range" min="0.02" max="1.0" step="0.02" value="0.20" data-k="a"></label>' +
      '</div>' +
      '<canvas width="640" height="230" style="width:100%;max-width:640px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc"></canvas>' +
      '<div class="i2d-read" style="margin-top:8px;font-size:13px;font-weight:600;color:#0f172a"></div>';
    var cv = box.querySelector('canvas'), g = cv.getContext('2d'), rd = box.querySelector('.i2d-read');
    function draw() {
      var pka = +box.querySelector('[data-k="pka"]').value;
      var s = +box.querySelector('[data-k="s"]').value;
      var a = +box.querySelector('[data-k="a"]').value;
      box.querySelector('[data-v="pka"]').textContent = pka.toFixed(2);
      box.querySelector('[data-v="s"]').textContent = s.toFixed(2);
      box.querySelector('[data-v="a"]').textContent = a.toFixed(2);
      var ph = pka + Math.log10(s / a);
      var inRange = Math.abs(ph - pka) <= 1.0;
      g.clearRect(0, 0, cv.width, cv.height);
      // Draw pH vs log([A-]/[HA]) curve
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(60, 20); g.lineTo(60, 195); g.lineTo(600, 195); g.stroke();
      // Shaded effective buffer zone [pKa - 1, pKa + 1]
      var yTop = 195 - ((pka + 1) / 14) * 165;
      var yBot = 195 - ((pka - 1) / 14) * 165;
      g.fillStyle = 'rgba(16,185,129,0.12)';
      g.fillRect(60, Math.max(20, yTop), 540, Math.min(195, yBot) - Math.max(20, yTop));
      g.strokeStyle = '#0284c7'; g.lineWidth = 2.5;
      g.beginPath();
      for (var i = 0; i <= 100; i++) {
        var lr = -2 + (i / 100) * 4;
        var yVal = pka + lr;
        var px = 60 + (i / 100) * 540;
        var py = 195 - Math.max(0, Math.min(14, yVal)) / 14 * 165;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      var ratioLog = Math.max(-2, Math.min(2, Math.log10(s / a)));
      var cx = 60 + ((ratioLog + 2) / 4) * 540;
      var cy = 195 - Math.max(0, Math.min(14, ph)) / 14 * 165;
      g.fillStyle = inRange ? '#10b981' : '#dc2626';
      g.beginPath(); g.arc(cx, cy, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('pH = ' + ph.toFixed(2), Math.min(520, cx + 10), Math.max(32, cy - 8));
      g.fillStyle = '#475569'; g.font = '11px system-ui';
      g.fillText('log₁₀([A⁻]/[HA]) = ' + ratioLog.toFixed(2), 260, 215);
      rd.textContent = 'pH = ' + ph.toFixed(2) + ' | pKₐ = ' + pka.toFixed(2) + ' | Buffer Zone (pKₐ ± 1): ' + (inRange ? 'Effective ✓' : 'Low Capacity ✗');
    }
    box.querySelectorAll('input').forEach(function (inp) { inp.addEventListener('input', draw); });
    draw();
  }


  function renderRedoxNFactor2D(box) {
    box.innerHTML = '<div class="i2d-card"><div class="i2d-head">Interactive Redox n-Factor & Titration Simulator</div>' +
      '<div class="i2d-ctrls" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:8px">' +
      '<label style="font-size:12px;font-weight:700">Reaction: <select class="rx-sel" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1">' +
      '<option value="0">MnO₄⁻ → Mn²⁺ (Acidic, n=5)</option>' +
      '<option value="1">MnO₄⁻ → MnO₂ (Neutral, n=3)</option>' +
      '<option value="2">MnO₄⁻ → MnO₄²⁻ (Basic, n=1)</option>' +
      '<option value="3">Cr₂O₇²⁻ → 2Cr³⁺ (Acidic, n=6)</option>' +
      '<option value="4">FeC₂O₄ → Fe³⁺ + 2CO₂ (Dual, n=3)</option>' +
      '<option value="5">3Cl₂ → 5Cl⁻ + ClO₃⁻ (Disprop., n=5/3)</option>' +
      '</select></label>' +
      '<label style="font-size:12px">M (mol/L): <input type="range" class="rx-m" min="0.05" max="1.00" step="0.05" value="0.20"> <span class="rx-mv">0.20</span></label>' +
      '<label style="font-size:12px">V (mL): <input type="range" class="rx-v" min="10" max="100" step="5" value="25"> <span class="rx-vv">25</span></label>' +
      '</div><canvas class="i2d-cv" width="640" height="230"></canvas><div class="i2d-rd" style="margin-top:6px;font-size:12.5px;font-weight:600;color:#0f172a"></div></div>';
    var cv = box.querySelector('.i2d-cv'), g = prepCanvas(cv);
    var sel = box.querySelector('.rx-sel'), mIn = box.querySelector('.rx-m'), vIn = box.querySelector('.rx-v');
    var mv = box.querySelector('.rx-mv'), vv = box.querySelector('.rx-vv'), rd = box.querySelector('.i2d-rd');
    var CASES = [
      { name: 'MnO₄⁻ → Mn²⁺ (Acidic)', initOS: 7, finOS: 2, atoms: 1, nf: 5, M: 158, eq: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' },
      { name: 'MnO₄⁻ → MnO₂ (Neutral)', initOS: 7, finOS: 4, atoms: 1, nf: 3, M: 158, eq: 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻' },
      { name: 'MnO₄⁻ → MnO₄²⁻ (Basic)', initOS: 7, finOS: 6, atoms: 1, nf: 1, M: 158, eq: 'MnO₄⁻ + e⁻ → MnO₄²⁻' },
      { name: 'Cr₂O₇²⁻ → 2Cr³⁺ (Acidic)', initOS: 6, finOS: 3, atoms: 2, nf: 6, M: 294, eq: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O' },
      { name: 'FeC₂O₄ → Fe³⁺ + 2CO₂', initOS: 2, finOS: 3, atoms: 1, nf: 3, M: 144, eq: 'Fe²⁺(+1e⁻) + C₂O₄²⁻(+2e⁻) → Fe³⁺ + 2CO₂ + 3e⁻' },
      { name: 'Cl₂ → Cl⁻ + ClO₃⁻ (Disprop.)', initOS: 0, finOS: 5, atoms: 1, nf: 5/3, M: 71, eq: 'n = (n₁·n₂)/(n₁+n₂) = (2×10)/(2+10) = 5/3' }
    ];
    function draw() {
      var c = CASES[+sel.value], M = +mIn.value, V = +vIn.value;
      mv.textContent = M.toFixed(2); vv.textContent = V;
      g.clearRect(0, 0, 640, 230);
      g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 640, 230);
      // Oxidation state scale (-2 to +8)
      var x0 = 70, y0 = 185, bw = 90;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1;
      for (var os = -1; os <= 7; os++) {
        var yy = y0 - (os + 1) * 18;
        g.beginPath(); g.moveTo(55, yy); g.lineTo(350, yy); g.stroke();
        g.fillStyle = '#64748b'; g.font = '11px system-ui';
        g.fillText((os >= 0 ? '+' : '') + os, 26, yy + 4);
      }
      var yInit = y0 - (c.initOS + 1) * 18, yFin = y0 - (c.finOS + 1) * 18, yZero = y0 - 18;
      g.fillStyle = '#0284c7';
      g.fillRect(x0 + 20, Math.min(yInit, yZero), bw, Math.abs(yInit - yZero) || 4);
      g.fillStyle = '#10b981';
      g.fillRect(x0 + 160, Math.min(yFin, yZero), bw, Math.abs(yFin - yZero) || 4);
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
      g.fillText('Initial: ' + (c.initOS >= 0 ? '+' : '') + c.initOS, x0 + 22, 24);
      g.fillText('Final: ' + (c.finOS >= 0 ? '+' : '') + c.finOS, x0 + 166, 24);
      // Right panel: stoichiometry box
      g.fillStyle = '#ffffff'; g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.5;
      g.fillRect(370, 20, 250, 190); g.strokeRect(370, 20, 250, 190);
      var N = M * c.nf, meq = N * V, eqWt = c.M / c.nf;
      g.fillStyle = '#0f172a'; g.font = 'bold 13px system-ui';
      g.fillText('n-factor = ' + c.nf.toFixed(2), 386, 48);
      g.font = '12px system-ui'; g.fillStyle = '#334155';
      g.fillText('Eq. Wt = M / n = ' + eqWt.toFixed(2) + ' g/eq', 386, 76);
      g.fillText('Normality N = n·M = ' + N.toFixed(3) + ' N', 386, 102);
      g.fillText('Milliequivalents = ' + meq.toFixed(2) + ' meq', 386, 128);
      g.fillStyle = '#0369a1'; g.font = 'bold 11px system-ui';
      g.fillText(c.eq.slice(0, 36), 386, 162);
      if (c.eq.length > 36) g.fillText(c.eq.slice(36), 386, 178);
      rd.textContent = c.name + ' | n = ' + c.nf.toFixed(2) + ' | N = ' + N.toFixed(3) + ' N | meq = N·V = ' + meq.toFixed(2);
    }
    sel.addEventListener('change', draw);
    mIn.addEventListener('input', draw); vIn.addEventListener('input', draw);
    draw();
  }

  function renderGocCarbocation2D(box) {
    box.innerHTML = '<div class="i2d-card"><div class="i2d-head">Interactive GOC Stability & Electronic Effects Explorer</div>' +
      '<div class="i2d-ctrls" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:8px">' +
      '<label style="font-size:12px;font-weight:700">System: <select class="goc-sel" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1">' +
      '<option value="0">Alkyl Carbocations (α-H Hyperconjugation)</option>' +
      '<option value="1">Resonance vs 3° Alkyl (Ph₃C⁺ vs t-Bu⁺)</option>' +
      '<option value="2">Benzoic Acid p-Substituent pKₐ</option>' +
      '</select></label>' +
      '<label style="font-size:12px">Focus Index: <input type="range" class="goc-idx" min="0" max="3" step="1" value="3"> <span class="goc-iv">3</span></label>' +
      '</div><canvas class="i2d-cv" width="640" height="230"></canvas><div class="i2d-rd" style="margin-top:6px;font-size:12.5px;font-weight:600;color:#0f172a"></div></div>';
    var cv = box.querySelector('.i2d-cv'), g = prepCanvas(cv);
    var sel = box.querySelector('.goc-sel'), idxIn = box.querySelector('.goc-idx'), iv = box.querySelector('.goc-iv'), rd = box.querySelector('.i2d-rd');
    var DATA = [
      { labels: ['CH₃⁺ (0 α-H)', 'CH₃CH₂⁺ (3 α-H)', '(CH₃)₂CH⁺ (6 α-H)', '(CH₃)₃C⁺ (9 α-H)'], vals: [10, 45, 75, 98], unit: 'Rel. Stability', note: 'More α-H ⇒ more hyperconjugative structures ⇒ lower ΔG‡' },
      { labels: ['CH₂=CH⁺ (sp²)', 'CH₃CH₂⁺ (3 α-H)', 'CH₂=CH-CH₂⁺ (Res.)', 'Ph₃C⁺ (3 Ph rings)'], vals: [8, 42, 74, 100], unit: 'Rel. Stability', note: 'Resonance delocalisation beats pure inductive/hyperconjugation (except c-Pr₃C⁺)' },
      { labels: ['p-NO₂ (-M,-I)', 'p-Cl (-I>+M)', 'Unsubstituted (-H)', 'p-OCH₃ (+M>-I)'], vals: [3.44, 3.99, 4.20, 4.47], unit: 'pKₐ (Lower = Stronger Acid)', note: 'EWG (-M/-I) stabilises ArCOO⁻ ⇒ lowers pKₐ; EDG (+M) destabilises ⇒ raises pKₐ' }
    ];
    function draw() {
      var d = DATA[+sel.value], focus = +idxIn.value;
      iv.textContent = d.labels[focus];
      g.clearRect(0, 0, 640, 230);
      g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 640, 230);
      var maxV = Math.max.apply(null, d.vals) * 1.15;
      for (var i = 0; i < 4; i++) {
        var bx = 55 + i * 145, bh = (d.vals[i] / maxV) * 145, by = 185 - bh;
        g.fillStyle = i === focus ? '#0284c7' : '#94a3b8';
        g.fillRect(bx, by, 92, bh);
        g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui';
        g.fillText(d.vals[i].toFixed(d.vals[i] < 10 ? 2 : 0), bx + 30, by - 8);
        g.font = '11px system-ui'; g.fillStyle = '#334155';
        g.fillText(d.labels[i], bx - 8, 206);
      }
      g.fillStyle = '#0369a1'; g.font = 'bold 12px system-ui';
      g.fillText(d.unit, 20, 22);
      rd.textContent = d.labels[focus] + ' | ' + d.note;
    }
    sel.addEventListener('change', draw); idxIn.addEventListener('input', draw);
    draw();
  }

  function renderHydrocarbonRxn2D(box) {
    box.innerHTML = '<div class="i2d-card"><div class="i2d-head">Interactive Hydrocarbon Conformation & Diene Addition Simulator</div>' +
      '<div class="i2d-ctrls" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:8px">' +
      '<label style="font-size:12px;font-weight:700">Mode: <select class="hc-sel" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1">' +
      '<option value="0">n-Butane Torsional Energy (Newman θ)</option>' +
      '<option value="1">1,3-Butadiene + HBr: 1,2 vs 1,4-Addition</option>' +
      '</select></label>' +
      '<label style="font-size:12px">Param (<span class="hc-plbl">θ°</span>): <input type="range" class="hc-p" min="0" max="360" step="10" value="180"> <span class="hc-pv">180°</span></label>' +
      '</div><canvas class="i2d-cv" width="640" height="230"></canvas><div class="i2d-rd" style="margin-top:6px;font-size:12.5px;font-weight:600;color:#0f172a"></div></div>';
    var cv = box.querySelector('.i2d-cv'), g = prepCanvas(cv);
    var sel = box.querySelector('.hc-sel'), pIn = box.querySelector('.hc-p'), pv = box.querySelector('.hc-pv'), plbl = box.querySelector('.hc-plbl'), rd = box.querySelector('.i2d-rd');
    function butaneE(deg) {
      var r = deg * Math.PI / 180;
      return 9.5 + 4.5 * Math.cos(r) + 1.5 * Math.cos(2 * r) + 6.0 * Math.cos(3 * r) - 2.5;
    }
    function draw() {
      var mode = +sel.value;
      if (mode === 0) {
        if (+pIn.max !== 360) { pIn.min = 0; pIn.max = 360; pIn.step = 10; pIn.value = 180; }
        plbl.textContent = 'θ°';
        var th = +pIn.value; pv.textContent = th + '°';
        g.clearRect(0, 0, 640, 230); g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 640, 230);
        g.strokeStyle = '#0284c7'; g.lineWidth = 2.5; g.beginPath();
        for (var d = 0; d <= 360; d += 5) {
          var e = butaneE(d), px = 45 + (d / 360) * 360, py = 195 - (e / 22) * 155;
          if (d === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
        var ce = butaneE(th), cx = 45 + (th / 360) * 360, cy = 195 - (ce / 22) * 155;
        g.fillStyle = '#dc2626'; g.beginPath(); g.arc(cx, cy, 6, 0, Math.PI * 2); g.fill();
        // Newman circle on right
        var nx = 525, ny = 115, nr = 54;
        g.strokeStyle = '#334155'; g.lineWidth = 2; g.beginPath(); g.arc(nx, ny, nr, 0, Math.PI * 2); g.stroke();
        for (var k = 0; k < 3; k++) {
          var aBack = (-90 + th + k * 120) * Math.PI / 180;
          g.strokeStyle = k === 0 ? '#dc2626' : '#64748b'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(nx + nr * Math.cos(aBack), ny + nr * Math.sin(aBack));
          g.lineTo(nx + (nr + 26) * Math.cos(aBack), ny + (nr + 26) * Math.sin(aBack)); g.stroke();
          var aFront = (-90 + k * 120) * Math.PI / 180;
          g.strokeStyle = k === 0 ? '#0284c7' : '#0f172a'; g.lineWidth = 2.5;
          g.beginPath(); g.moveTo(nx, ny); g.lineTo(nx + (nr + 18) * Math.cos(aFront), ny + (nr + 18) * Math.sin(aFront)); g.stroke();
        }
        var conf = th === 0 || th === 360 ? 'Syn-Eclipsed (~19 kJ/mol)' : (th === 180 ? 'Anti-Staggered (0 kJ/mol, Most Stable)' : (th === 60 || th === 300 ? 'Gauche (~3.8 kJ/mol)' : 'Intermediate'));
        rd.textContent = 'θ = ' + th + '° | ' + conf;
      } else {
        if (+pIn.max !== 60) { pIn.min = -80; pIn.max = 60; pIn.step = 10; pIn.value = -80; }
        plbl.textContent = 'T °C';
        var T = +pIn.value; pv.textContent = T + '°C';
        var f14 = Math.round(20 + ((T + 80) / 140) * 65), f12 = 100 - f14;
        g.clearRect(0, 0, 640, 230); g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 640, 230);
        // Energy profile: Reactant -> Allylic Carbocation -> 1,2 (lower Ea, higher E) vs 1,4 (higher Ea, lower E)
        g.strokeStyle = '#0284c7'; g.lineWidth = 2.5; g.beginPath();
        g.moveTo(40, 140); g.quadraticCurveTo(130, 35, 220, 100); g.quadraticCurveTo(310, 55, 420, 155); g.stroke();
        g.strokeStyle = '#10b981'; g.lineWidth = 2.5; g.beginPath();
        g.moveTo(220, 100); g.quadraticCurveTo(320, 25, 440, 185); g.stroke();
        g.fillStyle = '#0284c7'; g.font = 'bold 12px system-ui'; g.fillText('1,2-Adduct (Kinetic): ' + f12 + '%', 450, 145);
        g.fillStyle = '#10b981'; g.fillText('1,4-Adduct (Thermo): ' + f14 + '%', 450, 180);
        rd.textContent = 'T = ' + T + '°C | Kinetic 1,2-Product = ' + f12 + '% | Thermodynamic 1,4-Product = ' + f14 + '%';
      }
    }
    sel.addEventListener('change', draw); pIn.addEventListener('input', draw);
    draw();
  }


  /* ─── Batch 4 Chemistry 2D Simulators ─── */
  function renderSolidCrystal2D(box) {
    var s = createShell(box, 'Solid State Crystal Lattice & Packing Simulator', 'Lattice:', 'SC (Z=1)');
    s.ctrl.innerHTML =
      '<label>Lattice <select id="scType"><option value="SC">SC (Z=1, CN=6)</option><option value="BCC">BCC (Z=2, CN=8)</option><option value="FCC" selected>FCC/CCP (Z=4, CN=12)</option></select></label>' +
      '<label>Edge a (pm): <input id="scA" type="range" min="250" max="600" value="400"> <span id="scAVal">400</span></label>' +
      '<label>M (g/mol): <input id="scM" type="range" min="20" max="200" value="64"> <span id="scMVal">64</span></label>';
    var sel = s.ctrl.querySelector('#scType'), aIn = s.ctrl.querySelector('#scA'), mIn = s.ctrl.querySelector('#scM');
    function draw() {
      var type = sel.value, aPm = +aIn.value, M = +mIn.value;
      s.ctrl.querySelector('#scAVal').textContent = aPm;
      s.ctrl.querySelector('#scMVal').textContent = M;
      var Z = type === 'SC' ? 1 : (type === 'BCC' ? 2 : 4);
      var CN = type === 'SC' ? 6 : (type === 'BCC' ? 8 : 12);
      var PE = type === 'SC' ? 52.36 : (type === 'BCC' ? 68.02 : 74.05);
      var rPm = type === 'SC' ? aPm / 2 : (type === 'BCC' ? aPm * Math.sqrt(3) / 4 : aPm / (2 * Math.sqrt(2)));
      var aCm = aPm * 1e-10;
      var rho = (Z * M) / (6.022e23 * aCm * aCm * aCm);
      var voids = type === 'FCC' ? 'T-voids = 8 (r/R = 0.225), O-voids = 4 (r/R = 0.414)' : (type === 'BCC' ? 'Distorted T/O voids' : 'Cubic void (r/R = 0.732)');
      var ctx = prepCanvas(s.cvs), W = s.cvs._vw, H = s.cvs._vh;
      ctx.clearRect(0, 0, W, H);
      // Draw 2D unit cell face projection
      var cx = 135, cy = H / 2, side = 120;
      ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 2;
      ctx.strokeRect(cx - side / 2, cy - side / 2, side, side);
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(cx - side / 2 + 22, cy - side / 2 - 22, side, side);
      ctx.setLineDash([]);
      var corners = [[cx - side / 2, cy - side / 2], [cx + side / 2, cy - side / 2], [cx - side / 2, cy + side / 2], [cx + side / 2, cy + side / 2]];
      corners.forEach(function (pt) {
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 11, 0, Math.PI * 2);
        ctx.fillStyle = '#3b82f6'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      });
      if (type === 'BCC') {
        ctx.beginPath(); ctx.arc(cx + 11, cy - 11, 13, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.stroke();
      } else if (type === 'FCC') {
        [[cx, cy], [cx + 22, cy - 22], [cx - side / 2 + 11, cy - 11], [cx + side / 2 + 11, cy - 11], [cx + 11, cy - side / 2 - 11], [cx + 11, cy + side / 2 - 11]].forEach(function (pt) {
          ctx.beginPath(); ctx.arc(pt[0], pt[1], 9, 0, Math.PI * 2);
          ctx.fillStyle = '#10b981'; ctx.fill(); ctx.stroke();
        });
      }
      // Packing efficiency bar + stats on right
      var rx = 250;
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText(type + ' Unit Cell (Z = ' + Z + ', CN = ' + CN + ')', rx, 45);
      ctx.font = '12px sans-serif'; ctx.fillStyle = '#94a3b8';
      ctx.fillText('Atomic Radius r = ' + rPm.toFixed(1) + ' pm', rx, 72);
      ctx.fillText('Packing Efficiency = ' + PE.toFixed(2) + '% (Void = ' + (100 - PE).toFixed(2) + '%)', rx, 94);
      ctx.fillText('Density ρ = ZM/(Nₐa³) = ' + rho.toFixed(2) + ' g/cm³', rx, 116);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(voids, rx, 140);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(rx, 158, 250, 18);
      ctx.fillStyle = '#10b981'; ctx.fillRect(rx, 158, 2.5 * PE, 18);
      ctx.strokeStyle = '#64748b'; ctx.strokeRect(rx, 158, 250, 18);
      s.readout.textContent = type + ': Z=' + Z + ', PE=' + PE + '%, r=' + rPm.toFixed(1) + ' pm, ρ=' + rho.toFixed(2) + ' g/cm³';
    }
    sel.onchange = draw; aIn.oninput = draw; mIn.oninput = draw; draw();
  }

  function renderAdsorption2D(box) {
    var s = createShell(box, 'Freundlich & Langmuir Adsorption Isotherm Simulator', 'Mode:', 'Freundlich');
    s.ctrl.innerHTML =
      '<label>Model <select id="adsModel"><option value="freundlich">Freundlich (x/m = k·P^(1/n))</option><option value="langmuir">Langmuir (θ = bP/(1+bP))</option><option value="cmc">Surfactant CMC & Conductivity</option></select></label>' +
      '<label>1/n or b: <input id="adsParam" type="range" min="10" max="100" value="45"> <span id="adsParamVal">0.45</span></label>' +
      '<label>T (K): <input id="adsT" type="range" min="200" max="500" value="298"> <span id="adsTVal">298</span></label>';
    var mSel = s.ctrl.querySelector('#adsModel'), pIn = s.ctrl.querySelector('#adsParam'), tIn = s.ctrl.querySelector('#adsT');
    function draw() {
      var mode = mSel.value, p = +pIn.value / 100, T = +tIn.value;
      s.ctrl.querySelector('#adsParamVal').textContent = p.toFixed(2);
      s.ctrl.querySelector('#adsTVal').textContent = T;
      var ctx = prepCanvas(s.cvs), W = s.cvs._vw, H = s.cvs._vh;
      ctx.clearRect(0, 0, W, H);
      var ox = 58, oy = H - 36, gw = W - 90, gh = H - 68;
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ox, 20); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '11px sans-serif';
      ctx.fillText(mode === 'cmc' ? 'Conc [Surfactant]' : 'Pressure P (atm)', ox + gw / 2 - 40, H - 10);
      ctx.fillText(mode === 'cmc' ? 'Λₘ / Osmotic' : 'x/m (or θ)', 8, 30);
      var tScale = 298 / T;
      ctx.beginPath(); ctx.strokeStyle = mode === 'cmc' ? '#f59e0b' : '#38bdf8'; ctx.lineWidth = 2.5;
      for (var i = 0; i <= 100; i++) {
        var xNorm = i / 100;
        var yVal = 0;
        if (mode === 'freundlich') {
          yVal = Math.min(1, Math.pow(xNorm, p) * 0.85 * tScale);
        } else if (mode === 'langmuir') {
          var b = p * 8 * tScale;
          yVal = (b * xNorm * 2) / (1 + b * xNorm * 2);
        } else {
          var cmc = 0.3 + (1 - p) * 0.35;
          yVal = xNorm < cmc ? (0.85 - 0.35 * (xNorm / cmc)) : (0.50 - 0.08 * ((xNorm - cmc) / (1 - cmc)));
        }
        var px = ox + xNorm * gw, py = oy - yVal * gh;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      if (mode === 'cmc') {
        var cmcX = ox + (0.3 + (1 - p) * 0.35) * gw;
        ctx.setLineDash([5, 4]); ctx.strokeStyle = '#ef4444';
        ctx.beginPath(); ctx.moveTo(cmcX, 24); ctx.lineTo(cmcX, oy); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#ef4444'; ctx.fillText('CMC (Micelles form)', cmcX + 6, 40);
      }
      s.readout.textContent = mode === 'freundlich' ? ('Freundlich: slope 1/n = ' + p.toFixed(2) + ', lower T increases physisorption') : (mode === 'langmuir' ? ('Langmuir monolayer: b=' + (p * 8).toFixed(2)) : 'Above CMC & Kraft temp Tk, micelles form!');
    }
    mSel.onchange = draw; pIn.oninput = draw; tIn.oninput = draw; draw();
  }

  function renderEllingham2D(box) {
    var s = createShell(box, 'Ellingham Diagram (ΔG° vs T) Reduction Selector', 'T:', '1000 K');
    s.ctrl.innerHTML =
      '<label>Oxide <select id="ellOx"><option value="FeO">2Fe + O₂ → 2FeO</option><option value="ZnO">2Zn + O₂ → 2ZnO</option><option value="Al2O3">4/3 Al + O₂ → 2/3 Al₂O₃</option><option value="MgO">2Mg + O₂ → 2MgO</option></select></label>' +
      '<label>T (K): <input id="ellT" type="range" min="400" max="2200" step="20" value="1100"> <span id="ellTVal">1100 K</span></label>';
    var oxSel = s.ctrl.querySelector('#ellOx'), tIn = s.ctrl.querySelector('#ellT');
    function dG(line, T) {
      if (line === 'C_CO') return -221 - 0.179 * T;
      if (line === 'C_CO2') return -394 - 0.002 * T;
      if (line === 'CO_CO2') return -566 + 0.174 * T;
      if (line === 'FeO') return -528 + 0.130 * T;
      if (line === 'ZnO') return T < 1180 ? (-700 + 0.200 * T) : (-920 + 0.386 * T);
      if (line === 'Al2O3') return -1118 + 0.210 * T;
      return -1200 + 0.220 * T; // MgO
    }
    function draw() {
      var oxKey = oxSel.value, T = +tIn.value;
      s.ctrl.querySelector('#ellTVal').textContent = T + ' K';
      var ctx = prepCanvas(s.cvs), W = s.cvs._vw, H = s.cvs._vh;
      ctx.clearRect(0, 0, W, H);
      var ox = 56, oy = H - 30, gw = W - 80, gh = H - 56;
      function mapX(t) { return ox + ((t - 300) / 2000) * gw; }
      function mapY(g) { return 26 + ((-g) / 1300) * gh; } // more negative at bottom
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ox, 20); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy); ctx.stroke();
      function plotLine(key, col, label) {
        ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = 2.2;
        for (var t = 300; t <= 2300; t += 50) {
          var x = mapX(t), y = Math.min(oy, Math.max(22, mapY(dG(key, t))));
          if (t === 300) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = col; ctx.font = '11px sans-serif';
        ctx.fillText(label, mapX(1750), Math.min(oy - 6, Math.max(30, mapY(dG(key, 1750)) - 5)));
      }
      plotLine('C_CO', '#f59e0b', '2C+O₂→2CO (ΔS>0)');
      plotLine('C_CO2', '#a855f7', 'C+O₂→CO₂');
      plotLine(oxKey, '#38bdf8', oxKey);
      var tx = mapX(T);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#e2e8f0';
      ctx.beginPath(); ctx.moveTo(tx, 20); ctx.lineTo(tx, oy); ctx.stroke(); ctx.setLineDash([]);
      var gOx = dG(oxKey, T), gC = dG('C_CO', T), canReduce = gC < gOx;
      s.readout.textContent = 'At ' + T + ' K: ΔG°(' + oxKey + ')=' + gOx.toFixed(0) + ' vs ΔG°(C→CO)=' + gC.toFixed(0) + ' kJ ⇒ ' + (canReduce ? 'C reduces ' + oxKey + ' spontaneously!' : 'C CANNOT reduce ' + oxKey + ' (need higher T or electrolysis)');
    }
    oxSel.onchange = draw; tIn.oninput = draw; draw();
  }

  function renderSaltQual2D(box) {
    var s = createShell(box, 'Qualitative Salt Analysis & Flame Test Explorer', 'Ion:', 'Cu²⁺');
    var DATA = {
      'Pb2+': { grp: 'Group I (dil. HCl) & II', ppt: 'White PbCl₂ (soluble in hot H₂O)', conf: 'K₂CrO₄ → Yellow PbCrO₄↓; KI → Golden yellow PbI₂ spangles', flame: 'Pale bluish-white', col: '#eab308' },
      'Cu2+': { grp: 'Group II (H₂S + dil. HCl)', ppt: 'Black CuS (soluble in 50% HNO₃)', conf: 'Excess NH₄OH → Deep royal blue [Cu(NH₃)₄]²⁺; K₄[Fe(CN)₆] → Chocolate brown Cu₂[Fe(CN)₆]', flame: 'Bluish-green (Peacock green)', col: '#10b981' },
      'Fe3+': { grp: 'Group III (NH₄OH + NH₄Cl)', ppt: 'Reddish-brown Fe(OH)₃', conf: 'K₄[Fe(CN)₆] → Prussian Blue Fe₄[Fe(CN)₆]₃; KSCN → Blood-red [Fe(SCN)]²⁺', flame: 'None', col: '#b45309' },
      'Ni2+': { grp: 'Group IV (H₂S + NH₄OH)', ppt: 'Black NiS (insoluble in HCl)', conf: 'Dimethylglyoxime (DMG) + NH₄OH → Rosy-red precipitate [Ni(DMG)₂]', flame: 'None', col: '#ec4899' },
      'Ba2+': { grp: 'Group V ((NH₄)₂CO₃ + NH₄Cl)', ppt: 'White BaCO₃', conf: 'K₂CrO₄ + CH₃COOH → Yellow BaCrO₄↓ (insoluble in acetic acid)', flame: 'Apple green (524 nm)', col: '#84cc16' },
      'NH4+': { grp: 'Group Zero (NaOH + heat)', ppt: 'NH₃ gas evolved (pungent, white fumes with HCl)', conf: 'Nessler reagent (K₂[HgI₄] + KOH) → Brown ppt of Millon base', flame: 'None', col: '#94a3b8' },
      'NO3-': { grp: 'Conc. H₂SO₄ group (brown fumes with Cu)', ppt: 'Brown Ring Test: FeSO₄ + conc. H₂SO₄', conf: 'Brown ring [Fe(H₂O)₅(NO)]SO₄ at junction of two layers', flame: 'Anion', col: '#92400e' },
      'Br-': { grp: 'Conc. H₂SO₄ group (reddish-brown Br₂)', ppt: 'Pale yellow AgBr (partially soluble in NH₄OH)', conf: 'Cl₂ water + CHCl₃/CS₂ → Orange-brown organic layer', flame: 'Anion', col: '#f97316' }
    };
    var opts = Object.keys(DATA).map(function (k) { return '<option value="' + k + '">' + k + '</option>'; }).join('');
    s.ctrl.innerHTML = '<label>Select Ion: <select id="sqIon">' + opts + '</select></label>';
    var sel = s.ctrl.querySelector('#sqIon');
    function draw() {
      var ion = sel.value, d = DATA[ion];
      var ctx = prepCanvas(s.cvs), W = s.cvs._vw, H = s.cvs._vh;
      ctx.clearRect(0, 0, W, H);
      // Draw test tube with precipitate/color
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, 48, 120);
      ctx.fillStyle = d.col; ctx.globalAlpha = 0.85;
      ctx.fillRect(38, 108, 44, 46); ctx.globalAlpha = 1;
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 14px sans-serif';
      ctx.fillText('Ion: ' + ion + '  |  ' + d.grp, 108, 46);
      ctx.font = '12px sans-serif'; ctx.fillStyle = '#cbd5e1';
      ctx.fillText('Group Ppt/Gas: ' + d.ppt, 108, 76);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('Confirmatory: ' + d.conf, 108, 104);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('Flame Test: ' + d.flame, 108, 132);
      s.readout.textContent = ion + ' (' + d.grp + ') — ' + d.conf;
    }
    sel.onchange = draw; draw();
  }


  function renderMathInterval2D(box) {
    var lang = (window.VENU_LANG === 'hi');
    var ui = buildShell(box, {
      title: lang ? 'अंतराल व वास्तविक संख्या रेखा सिमुलेटर (Intervals & Set Ops)' : 'Real Number Line Intervals Simulator',
      sliders: [
        { id: 'a', label: 'A start (a)', min: -8, max: 4, step: 1, val: -3, unit: '' },
        { id: 'b', label: 'A end (b)', min: -2, max: 8, step: 1, val: 4, unit: '' },
        { id: 'c', label: 'B start (c)', min: -8, max: 5, step: 1, val: 1, unit: '' },
        { id: 'd', label: 'B end (d)', min: 0, max: 9, step: 1, val: 7, unit: '' }
      ]
    });
    var ctx = ui.canvas.getContext('2d');
    function draw() {
      var a = +ui.vals.a, b = Math.max(a + 1, +ui.vals.b);
      var c = +ui.vals.c, d = Math.max(c + 1, +ui.vals.d);
      var W = ui.w, H = ui.h;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);

      function xOf(v) { return 40 + ((v + 10) / 20) * (W - 80); }
      function drawAxis(y) {
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W - 30, y); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
        for (var v = -10; v <= 10; v += 2) {
          var xv = xOf(v);
          ctx.beginPath(); ctx.moveTo(xv, y - 4); ctx.lineTo(xv, y + 4); ctx.stroke();
          ctx.fillText(v, xv, y + 16);
        }
      }
      function drawSeg(y, s, e, col, openS, openE, lbl) {
        ctx.fillStyle = col; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'left';
        ctx.fillText(lbl, 34, y - 12);
        if (s > e) { ctx.fillStyle = '#64748b'; ctx.fillText(lang ? 'φ (रिक्त)' : 'φ (Empty)', xOf(0), y - 10); return; }
        ctx.strokeStyle = col; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(xOf(s), y); ctx.lineTo(xOf(e), y); ctx.stroke();
        [[s, openS], [e, openE]].forEach(function (pt) {
          ctx.beginPath(); ctx.arc(xOf(pt[0]), y, 6, 0, Math.PI * 2);
          ctx.fillStyle = pt[1] ? '#0f172a' : col; ctx.fill();
          ctx.lineWidth = 2.5; ctx.strokeStyle = col; ctx.stroke();
        });
      }

      drawAxis(62);
      drawSeg(62, a, b, '#38bdf8', false, false, 'A = [' + a + ', ' + b + ']');
      drawAxis(128);
      drawSeg(128, c, d, '#a78bfa', true, true, 'B = (' + c + ', ' + d + ')');

      var intS = Math.max(a, c), intE = Math.min(b, d);
      drawAxis(196);
      drawSeg(196, intS, intE, '#34d399', intS === c, intE === d, 'A ∩ B');

      ui.readout.innerHTML =
        '<span><b>A:</b> [' + a + ', ' + b + ']</span>' +
        '<span><b>B:</b> (' + c + ', ' + d + ')</span>' +
        '<span><b>A ∩ B:</b> ' + (intS < intE || (intS === intE && intS !== c && intE !== d) ? '[' + intS + ', ' + intE + ']' : 'φ') + '</span>';
    }
    ui.onInput(draw);
    draw();
  }

  function renderMathTrigUnit2D(box) {
    var lang = (window.VENU_LANG === 'hi');
    var ui = buildShell(box, {
      title: lang ? 'इकाई वृत्त व त्रिकोणमितीय तरंग सिमुलेटर (Unit Circle & Wave)' : 'Unit Circle, ASTC & Trig Wave Simulator',
      sliders: [
        { id: 'deg', label: lang ? 'कोण θ (डिग्री)' : 'Angle θ', min: 0, max: 720, step: 5, val: 45, unit: '°' },
        { id: 'k', label: lang ? 'आवृत्ति गुणक k' : 'Frequency k', min: 1, max: 3, step: 1, val: 1, unit: '' }
      ]
    });
    var ctx = ui.canvas.getContext('2d');
    function draw() {
      var deg = +ui.vals.deg, k = +ui.vals.k;
      var rad = deg * Math.PI / 180;
      var s = Math.sin(k * rad), c = Math.cos(k * rad), t = Math.tan(k * rad);
      var W = ui.w, H = ui.h;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);

      // Left: Unit Circle
      var cx = Math.min(130, W * 0.25), cy = H * 0.52, R = Math.min(82, H * 0.36);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - R - 18, cy); ctx.lineTo(cx + R + 18, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - R - 18); ctx.lineTo(cx, cy + R + 18); ctx.stroke();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      // ASTC labels
      ctx.fillStyle = '#64748b'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('A (+all)', cx + R * 0.55, cy - R * 0.55);
      ctx.fillText('S (+sin)', cx - R * 0.55, cy - R * 0.55);
      ctx.fillText('T (+tan)', cx - R * 0.55, cy + R * 0.62);
      ctx.fillText('C (+cos)', cx + R * 0.55, cy + R * 0.62);

      var px = cx + R * c, py = cy - R * s;
      // cos projection (blue) and sin projection (amber)
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, cy); ctx.stroke();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();

      // Right: Sine & Cosine waves
      var gx = cx + R + 36, gw = W - gx - 20, gy = cy, amp = R * 0.85;
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(gx, gy - amp - 10); ctx.lineTo(gx, gy + amp + 10); ctx.stroke();

      function plotWave(fn, col) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var i = 0; i <= 160; i++) {
          var th = (i / 160) * 4 * Math.PI;
          var x = gx + (i / 160) * gw, y = gy - amp * fn(k * th);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      plotWave(Math.sin, '#fbbf24');
      plotWave(Math.cos, '#38bdf8');

      var curX = gx + (deg / 720) * gw;
      ctx.strokeStyle = '#f472b6'; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(curX, gy - amp - 8); ctx.lineTo(curX, gy + amp + 8); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(curX, gy - amp * s, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(curX, gy - amp * c, 5, 0, Math.PI * 2); ctx.fill();

      var tanStr = Math.abs(c) < 1e-4 ? '∞' : t.toFixed(3);
      ui.readout.innerHTML =
        '<span><b>sin(' + (k * deg) + '°):</b> ' + s.toFixed(3) + '</span>' +
        '<span><b>cos(' + (k * deg) + '°):</b> ' + c.toFixed(3) + '</span>' +
        '<span><b>tan(' + (k * deg) + '°):</b> ' + tanStr + '</span>' +
        '<span><b>rad:</b> ' + (k * rad).toFixed(3) + '</span>';
    }
    ui.onInput(draw);
    draw();
  }


  function renderFuncMap2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="210" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="display:flex;align-items:center;gap:6px"><span>Function:</span><select data-mode style="padding:3px 8px;border:1px solid #cbd5e1;border-radius:6px"><option value="mod">y = a|x−h| + k</option><option value="gif">y = [x − h] + k</option><option value="frac">y = {x − h} + k</option><option value="sgn">y = sgn(x − h) + k</option></select></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>Shift h:</span><input data-h type="range" min="-3" max="3" step="0.5" value="1" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>Shift k:</span><input data-k type="range" min="-2" max="2" step="0.5" value="0" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var mode = q('[data-mode]').value;
      var h = parseFloat(q('[data-h]').value), k = parseFloat(q('[data-k]').value);
      var g = cv.getContext('2d'), w = cv.width, ht = cv.height;
      g.clearRect(0, 0, w, ht);
      drawGrid(g, 20, 10, w - 40, ht - 20, 28);
      var cx = w / 2, cy = ht / 2, sc = 28;
      g.strokeStyle = '#64748b'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(20, cy); g.lineTo(w - 20, cy); g.moveTo(cx, 10); g.lineTo(cx, ht - 10); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.6;
      var rangeTxt = '';
      if (mode === 'mod') {
        g.beginPath();
        for (var px = -10; px <= 10; px += 0.1) {
          var py = Math.abs(px - h) + k;
          var sx = cx + px * sc, sy = cy - py * sc;
          if (px === -10) g.moveTo(sx, sy); else g.lineTo(sx, sy);
        }
        g.stroke();
        rangeTxt = 'Domain: ℝ &nbsp;|&nbsp; Range: [' + k.toFixed(1) + ', ∞) &nbsp;|&nbsp; Many-One (Symmetric about x = ' + h.toFixed(1) + ')';
      } else if (mode === 'gif') {
        for (var n = -8; n <= 7; n++) {
          var x1 = n + h, x2 = n + 1 + h, yv = n + k;
          var sx1 = cx + x1 * sc, sx2 = cx + x2 * sc, sy = cy - yv * sc;
          if (sy < 12 || sy > ht - 12) continue;
          g.beginPath(); g.moveTo(sx1, sy); g.lineTo(sx2, sy); g.stroke();
          g.fillStyle = '#2563eb'; g.beginPath(); g.arc(sx1, sy, 3.5, 0, 6.28); g.fill();
          g.fillStyle = '#fff'; g.beginPath(); g.arc(sx2, sy, 3.5, 0, 6.28); g.fill(); g.stroke();
        }
        rangeTxt = 'Domain: ℝ &nbsp;|&nbsp; Range: ℤ + ' + k.toFixed(1) + ' &nbsp;|&nbsp; Step function (Jump = 1 at x−h ∈ ℤ)';
      } else if (mode === 'frac') {
        for (var n2 = -8; n2 <= 7; n2++) {
          var sx1b = cx + (n2 + h) * sc, sx2b = cx + (n2 + 1 + h) * sc;
          var sy1 = cy - k * sc, sy2 = cy - (1 + k) * sc;
          g.beginPath(); g.moveTo(sx1b, sy1); g.lineTo(sx2b, sy2); g.stroke();
          g.fillStyle = '#2563eb'; g.beginPath(); g.arc(sx1b, sy1, 3.5, 0, 6.28); g.fill();
          g.fillStyle = '#fff'; g.beginPath(); g.arc(sx2b, sy2, 3.5, 0, 6.28); g.fill(); g.stroke();
        }
        rangeTxt = 'Domain: ℝ &nbsp;|&nbsp; Range: [' + k.toFixed(1) + ', ' + (1 + k).toFixed(1) + ') &nbsp;|&nbsp; Periodic (Period T = 1)';
      } else {
        var hx = cx + h * sc, yUp = cy - (1 + k) * sc, yDn = cy - (-1 + k) * sc, yMid = cy - k * sc;
        g.beginPath(); g.moveTo(20, yDn); g.lineTo(hx, yDn); g.moveTo(hx, yUp); g.lineTo(w - 20, yUp); g.stroke();
        g.fillStyle = '#2563eb'; g.beginPath(); g.arc(hx, yMid, 4, 0, 6.28); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(hx, yUp, 3.5, 0, 6.28); g.fill(); g.stroke();
        g.beginPath(); g.arc(hx, yDn, 3.5, 0, 6.28); g.fill(); g.stroke();
        rangeTxt = 'Domain: ℝ &nbsp;|&nbsp; Range: {' + (-1 + k).toFixed(1) + ', ' + k.toFixed(1) + ', ' + (1 + k).toFixed(1) + '}';
      }
      q('[data-out]').innerHTML = rangeTxt;
    }
    ['[data-mode]', '[data-h]', '[data-k]'].forEach(function (s) { q(s).addEventListener('input', draw); q(s).addEventListener('change', draw); });
    draw();
  }

  function renderArgandRot2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="215" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>|z₁| r₁:</span><input data-r1 type="range" min="0.5" max="2.5" step="0.1" value="1.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Arg(z₁) θ₁°:</span><input data-t1 type="range" min="-180" max="180" step="5" value="35" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Rotate α°:</span><input data-al type="range" min="-180" max="180" step="5" value="90" style="flex:1;accent-color:#16a34a"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var r1 = parseFloat(q('[data-r1]').value), t1 = parseFloat(q('[data-t1]').value) * Math.PI / 180, al = parseFloat(q('[data-al]').value) * Math.PI / 180;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h / 2, sc = 42;
      g.clearRect(0, 0, w, h); drawGrid(g, 20, 10, w - 40, h - 20, 28);
      g.strokeStyle = '#64748b'; g.lineWidth = 1.3;
      g.beginPath(); g.moveTo(20, cy); g.lineTo(w - 20, cy); g.moveTo(cx, 10); g.lineTo(cx, h - 10); g.stroke();
      g.strokeStyle = '#cbd5e1'; g.setLineDash([4, 4]); g.beginPath(); g.arc(cx, cy, sc, 0, 6.28); g.stroke(); g.setLineDash([]);
      function vec(r, ang, col, lbl) {
        var vx = cx + r * Math.cos(ang) * sc, vy = cy - r * Math.sin(ang) * sc;
        g.strokeStyle = col; g.lineWidth = 2.6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(vx, vy); g.stroke();
        g.fillStyle = col; g.beginPath(); g.arc(vx, vy, 4.5, 0, 6.28); g.fill();
        g.font = '700 12px system-ui'; g.fillText(lbl, vx + 6, vy - 6);
      }
      vec(r1, t1, '#2563eb', 'z₁');
      vec(r1, -t1, '#9333ea', 'z̄₁');
      vec(r1, t1 + al, '#16a34a', 'z₁·e^(iα)');
      q('[data-out]').innerHTML = '<b>z₁ = ' + (r1 * Math.cos(t1)).toFixed(2) + ' + ' + (r1 * Math.sin(t1)).toFixed(2) + 'i</b> &nbsp;|&nbsp; <b>|z₁| = ' + r1.toFixed(1) + '</b> &nbsp;|&nbsp; <b>Rotated Arg = ' + Math.round((t1 + al) * 180 / Math.PI) + '°</b>';
    }
    ['[data-r1]', '[data-t1]', '[data-al]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderIneqWavy2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Root a:</span><input data-a type="range" min="-4" max="-1" step="0.5" value="-2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Root b:</span><input data-b type="range" min="-0.5" max="1.5" step="0.5" value="1" style="flex:1;accent-color:#7c3aed"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Denom c:</span><input data-c type="range" min="2" max="5" step="0.5" value="3" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var a = parseFloat(q('[data-a]').value), b = parseFloat(q('[data-b]').value), c = parseFloat(q('[data-c]').value);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height, cx = w / 2, cy = h / 2 + 10, sc = 45;
      g.clearRect(0, 0, w, h); drawGrid(g, 20, 10, w - 40, h - 20, 28);
      g.strokeStyle = '#475569'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(20, cy); g.lineTo(w - 20, cy); g.stroke();
      // Shade positive regions for (x-a)(x-b)/(x-c) > 0: (a, b) U (c, inf)
      g.fillStyle = 'rgba(22,163,74,0.18)';
      g.fillRect(cx + a * sc, cy - 35, (b - a) * sc, 70);
      g.fillRect(cx + c * sc, cy - 35, (w - 20) - (cx + c * sc), 70);
      // Wavy curve
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.6; g.beginPath();
      for (var px = -6; px <= 6; px += 0.1) {
        var sgn = (px - a) * (px - b) * (px - c);
        var wy = Math.tanh(sgn / 6) * 42;
        var sx = cx + px * sc, sy = cy - wy;
        if (px === -6) g.moveTo(sx, sy); else g.lineTo(sx, sy);
      }
      g.stroke();
      [[a, '#2563eb', true], [b, '#7c3aed', true], [c, '#dc2626', false]].forEach(function (pt) {
        var px = cx + pt[0] * sc;
        g.fillStyle = pt[2] ? pt[1] : '#fff'; g.strokeStyle = pt[1]; g.lineWidth = 2;
        g.beginPath(); g.arc(px, cy, 5, 0, 6.28); g.fill(); g.stroke();
        g.fillStyle = '#0f172a'; g.font = '700 12px system-ui'; g.fillText(pt[0].toFixed(1), px - 10, cy + 20);
      });
      q('[data-out]').innerHTML = '<b>f(x) = (x−(' + a + '))(x−' + b + ')/(x−' + c + ') &gt; 0</b> &nbsp;⇒&nbsp; <span style="color:#15803d">x ∈ (' + a + ', ' + b + ') ∪ (' + c + ', ∞)</span>';
    }
    ['[data-a]', '[data-b]', '[data-c]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderPncCount2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Total n:</span><input data-n type="range" min="3" max="10" step="1" value="6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Choose r:</span><input data-r type="range" min="1" max="6" step="1" value="3" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function fact(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
    function draw() {
      var n = parseInt(q('[data-n]').value, 10), r = Math.min(n, parseInt(q('[data-r]').value, 10));
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h); drawGrid(g, 20, 10, w - 40, h - 20, 28);
      // Draw circular arrangement of n nodes on left + Stars & Bars on right
      var cx = 155, cy = 95, rad = 62;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, rad, 0, 6.28); g.stroke();
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
        var nx = cx + rad * Math.cos(ang), ny = cy + rad * Math.sin(ang);
        g.fillStyle = i < r ? '#2563eb' : '#94a3b8';
        g.beginPath(); g.arc(nx, ny, 9, 0, 6.28); g.fill();
        g.fillStyle = '#fff'; g.font = '700 10px system-ui'; g.fillText(i + 1, nx - 3, ny + 3.5);
      }
      g.fillStyle = '#0f172a'; g.font = '700 12px system-ui';
      g.fillText('Circular: (n−1)! = ' + fact(n - 1), 85, 180);
      // Stars & Bars visual on right: n stars, r-1 bars
      var sx = 285, sy = 75;
      g.fillStyle = '#1e293b'; g.fillText('Stars & Bars: x₁+…+x_' + r + ' = ' + n + ' (xᵢ≥0)', sx, 45);
      var totalSlots = n + r - 1, gap = Math.min(24, 320 / totalSlots);
      for (var s = 0; s < totalSlots; s++) {
        var px = sx + s * gap;
        if (s < r - 1 && (s % 2 === 0 || n <= r)) {
          g.strokeStyle = '#dc2626'; g.lineWidth = 3;
          g.beginPath(); g.moveTo(px + 6, sy - 14); g.lineTo(px + 6, sy + 14); g.stroke();
        } else {
          g.fillStyle = '#7c3aed'; g.beginPath(); g.arc(px + 6, sy, 6, 0, 6.28); g.fill();
        }
      }
      var nCr = Math.round(fact(n) / (fact(r) * fact(n - r)));
      var nPr = Math.round(fact(n) / fact(n - r));
      var sb = Math.round(fact(n + r - 1) / (fact(r - 1) * fact(n)));
      q('[data-out]').innerHTML = '<b>ⁿC_r = ' + nCr + '</b> &nbsp;|&nbsp; <b>ⁿP_r = ' + nPr + '</b> &nbsp;|&nbsp; <b>Stars & Bars (ⁿ⁺ʳ⁻¹C_{r−1}) = ' + sb + '</b>';
    }
    ['[data-n]', '[data-r]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }


  function renderBinomial2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Power n:</span><input data-n type="range" min="2" max="8" step="1" value="5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Term r:</span><input data-r type="range" min="0" max="8" step="1" value="2" style="flex:1;accent-color:#7c3aed"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="1" max="3" step="1" value="2" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>b:</span><input data-b type="range" min="1" max="3" step="1" value="1" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function nCr(n, r) {
      var res = 1;
      for (var i = 0; i < r; i++) res = res * (n - i) / (i + 1);
      return Math.round(res);
    }
    function draw() {
      var n = parseInt(q('[data-n]').value, 10);
      var r = Math.min(n, parseInt(q('[data-r]').value, 10));
      var a = parseInt(q('[data-a]').value, 10);
      var b = parseInt(q('[data-b]').value, 10);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h); drawGrid(g, 16, 10, w - 32, h - 20, 28);
      // Left: Pascal Triangle up to row n
      g.fillStyle = '#0f172a'; g.font = '700 12px system-ui';
      g.fillText("Pascal's Triangle (row n=" + n + ")", 28, 28);
      for (var row = 0; row <= n; row++) {
        var y = 46 + row * 18;
        for (var col = 0; col <= row; col++) {
          var val = nCr(row, col);
          var x = 155 + (col - row / 2) * 28;
          var isTarget = (row === n && col === r);
          g.fillStyle = isTarget ? '#7c3aed' : (row === n ? '#dbeafe' : '#f1f5f9');
          g.beginPath(); g.arc(x, y - 4, 11, 0, 6.28); g.fill();
          g.fillStyle = isTarget ? '#ffffff' : '#0f172a';
          g.font = '700 10px system-ui';
          var txt = String(val);
          g.fillText(txt, x - txt.length * 3, y - 0.5);
        }
      }
      // Right: Term magnitude bars T_{k+1} = C(n,k) a^(n-k) b^k
      var terms = [], maxT = 1;
      for (var k = 0; k <= n; k++) {
        var t = nCr(n, k) * Math.pow(a, n - k) * Math.pow(b, k);
        terms.push(t);
        if (t > maxT) maxT = t;
      }
      var bx0 = 335, bw = 275, by0 = 175, maxH = 125;
      g.fillStyle = '#0f172a'; g.font = '700 12px system-ui';
      g.fillText('Term Magnitudes T_{k+1} in (' + a + ' + ' + b + ')^' + n, bx0, 28);
      var barW = Math.min(26, Math.floor(bw / (n + 1)) - 4);
      for (var k = 0; k <= n; k++) {
        var bh = Math.max(4, (terms[k] / maxT) * maxH);
        var x = bx0 + k * (barW + 4);
        g.fillStyle = (k === r) ? '#7c3aed' : '#2563eb';
        g.fillRect(x, by0 - bh, barW, bh);
        g.fillStyle = '#334155'; g.font = '600 9.5px system-ui';
        g.fillText('T' + (k + 1), x + 2, by0 + 13);
      }
      var tr = terms[r], cnr = nCr(n, r);
      q('[data-out]').textContent = 'T_' + (r + 1) + ' = ' + n + 'C' + r + '·' + a + '^' + (n - r) + '·' + b + '^' + r + ' = ' + cnr + ' × ' + Math.pow(a, n - r) + ' × ' + Math.pow(b, r) + ' = ' + tr + '  |  Sum = (' + (a + b) + ')^' + n + ' = ' + Math.pow(a + b, n);
    }
    box.querySelectorAll('input').forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  }

  function renderSeqSeries2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="min-width:110px;display:flex;align-items:center;gap:6px"><span>Type:</span><select data-type style="padding:3px 6px;border-radius:6px;border:1px solid #cbd5e1"><option value="AP">AP</option><option value="GP" selected>GP</option><option value="AGP">AGP</option></select></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="1" max="10" step="1" value="4" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>d / r:</span><input data-r type="range" min="0.3" max="1.6" step="0.1" value="0.7" style="flex:1;accent-color:#7c3aed"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>n:</span><input data-n type="range" min="3" max="12" step="1" value="8" style="flex:1;accent-color:#059669"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var tp = q('[data-type]').value;
      var a = parseFloat(q('[data-a]').value);
      var r = parseFloat(q('[data-r]').value);
      var n = parseInt(q('[data-n]').value, 10);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h); drawGrid(g, 20, 10, w - 40, h - 20, 28);
      var terms = [], sums = [], s = 0, maxV = 1;
      for (var k = 0; k < n; k++) {
        var tk = tp === 'AP' ? (a + k * (r * 2)) : (tp === 'GP' ? a * Math.pow(r, k) : (a + k * 2) * Math.pow(r, k));
        s += tk;
        terms.push(tk); sums.push(s);
        if (tk > maxV) maxV = tk;
        if (s > maxV) maxV = s;
      }
      var x0 = 55, y0 = 165, cw = w - 95, ch = 125;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x0, 25); g.lineTo(x0, y0); g.lineTo(x0 + cw, y0); g.stroke();
      var step = cw / n, barW = Math.min(26, step * 0.55);
      // Draw T_k bars
      for (var k = 0; k < n; k++) {
        var bh = (terms[k] / maxV) * ch;
        var x = x0 + k * step + (step - barW) / 2;
        g.fillStyle = '#3b82f6';
        g.fillRect(x, y0 - bh, barW, bh);
        g.fillStyle = '#334155'; g.font = '600 10px system-ui';
        g.fillText('k=' + (k + 1), x, y0 + 14);
      }
      // Draw S_k polyline
      g.strokeStyle = '#7c3aed'; g.lineWidth = 2.5; g.beginPath();
      for (var k = 0; k < n; k++) {
        var px = x0 + k * step + step / 2;
        var py = y0 - (sums[k] / maxV) * ch;
        if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      for (var k = 0; k < n; k++) {
        var px = x0 + k * step + step / 2;
        var py = y0 - (sums[k] / maxV) * ch;
        g.fillStyle = '#7c3aed'; g.beginPath(); g.arc(px, py, 4, 0, 6.28); g.fill();
      }
      var infStr = (tp === 'GP' && r < 1) ? ('  |  S_∞ = ' + (a / (1 - r)).toFixed(2)) : '';
      q('[data-out]').textContent = tp + ' (blue bars = T_k, purple line = S_k): T_' + n + ' = ' + terms[n - 1].toFixed(2) + '  |  S_' + n + ' = ' + sums[n - 1].toFixed(2) + infStr;
    }
    box.querySelectorAll('input, select').forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  }

  function renderStraightLine2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="210" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Slope m:</span><input data-m type="range" min="-2.5" max="2.5" step="0.25" value="0.75" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Intercept c:</span><input data-c type="range" min="-4" max="4" step="0.5" value="1" style="flex:1;accent-color:#7c3aed"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>Point x₀:</span><input data-px type="range" min="-4" max="4" step="0.5" value="2" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:120px;display:flex;align-items:center;gap:6px"><span>Point y₀:</span><input data-py type="range" min="-4" max="4" step="0.5" value="-2" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var m = parseFloat(q('[data-m]').value), c = parseFloat(q('[data-c]').value);
      var px = parseFloat(q('[data-px]').value), py = parseFloat(q('[data-py]').value);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h); drawGrid(g, 20, 10, w - 40, h - 20, 26);
      var ox = w / 2, oy = h / 2, sc = 22;
      function sx(x) { return ox + x * sc; }
      function sy(y) { return oy - y * sc; }
      // Axes
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(30, oy); g.lineTo(w - 30, oy); g.moveTo(ox, 15); g.lineTo(ox, h - 15); g.stroke();
      // Line y = m x + c
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      g.moveTo(sx(-12), sy(m * -12 + c)); g.lineTo(sx(12), sy(m * 12 + c)); g.stroke();
      // Foot of perpendicular from (px, py) to m*x - y + c = 0
      var den = m * m + 1;
      var k = -(m * px - py + c) / den;
      var fx = px + m * k, fy = py - k;
      var rx = px + 2 * m * k, ry = py - 2 * k;
      // Dashed perpendicular segment P -> M -> P'
      g.setLineDash([4, 4]); g.strokeStyle = '#dc2626'; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(sx(px), sy(py)); g.lineTo(sx(rx), sy(ry)); g.stroke(); g.setLineDash([]);
      // Points P, M, P'
      [[px, py, '#059669', 'P'], [fx, fy, '#dc2626', 'M'], [rx, ry, '#7c3aed', "P'"]].forEach(function (pt) {
        g.fillStyle = pt[2]; g.beginPath(); g.arc(sx(pt[0]), sy(pt[1]), 5.5, 0, 6.28); g.fill();
        g.fillStyle = '#0f172a'; g.font = '700 11px system-ui';
        g.fillText(pt[3] + '(' + pt[0].toFixed(1) + ',' + pt[1].toFixed(1) + ')', sx(pt[0]) + 7, sy(pt[1]) - 5);
      });
      var dist = Math.abs(m * px - py + c) / Math.sqrt(den);
      var ang = (Math.atan(m) * 180 / Math.PI).toFixed(1);
      q('[data-out]').textContent = 'Line: y = ' + m + 'x + ' + c + ' (θ = ' + ang + '°)  |  Perp Dist PM = ' + dist.toFixed(2) + '  |  Foot M(' + fx.toFixed(2) + ', ' + fy.toFixed(2) + ')';
    }
    box.querySelectorAll('input').forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  }

  function renderConic2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="215" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:160px;display:flex;align-items:center;gap:6px"><span>Eccentricity e:</span><input data-e type="range" min="0" max="1.8" step="0.05" value="0.6" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Semi-latus l:</span><input data-l type="range" min="2" max="5" step="0.5" value="3.5" style="flex:1;accent-color:#7c3aed"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Angle θ°:</span><input data-th type="range" min="-150" max="150" step="5" value="45" style="flex:1;accent-color:#059669"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var e = parseFloat(q('[data-e]').value), l = parseFloat(q('[data-l]').value);
      var thDeg = parseFloat(q('[data-th]').value), th = thDeg * Math.PI / 180;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h); drawGrid(g, 20, 10, w - 40, h - 20, 26);
      var fx = w * 0.48, fy = h / 2, sc = 18;
      function sx(x) { return fx + x * sc; }
      function sy(y) { return fy - y * sc; }
      // Axes
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(25, fy); g.lineTo(w - 25, fy); g.moveTo(fx, 15); g.lineTo(fx, h - 15); g.stroke();
      // Directrix x = l / e (when e > 0.05)
      if (e > 0.05) {
        var dx = l / e;
        if (sx(dx) > 25 && sx(dx) < w - 25) {
          g.strokeStyle = '#dc2626'; g.lineWidth = 1.8; g.setLineDash([5, 4]);
          g.beginPath(); g.moveTo(sx(dx), 15); g.lineTo(sx(dx), h - 15); g.stroke(); g.setLineDash([]);
        }
      }
      // Plot polar conic r = l / (1 + e cos theta) around Focus at origin
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      var started = false;
      for (var deg = -178; deg <= 178; deg += 2) {
        var ang = deg * Math.PI / 180;
        var denom = 1 + e * Math.cos(ang);
        if (denom <= 0.12) { started = false; continue; }
        var r = l / denom;
        if (r > 18) { started = false; continue; }
        var px = r * Math.cos(ang), py = r * Math.sin(ang);
        if (!started) { g.moveTo(sx(px), sy(py)); started = true; } else g.lineTo(sx(px), sy(py));
      }
      g.stroke();
      // Focus S
      g.fillStyle = '#d97706'; g.beginPath(); g.arc(fx, fy, 5, 0, 6.28); g.fill();
      g.fillStyle = '#0f172a'; g.font = '700 11px system-ui'; g.fillText('Focus S', fx + 7, fy + 13);
      // Point P at angle th if valid
      var dP = 1 + e * Math.cos(th);
      var kind = e === 0 ? 'Circle (e = 0)' : (e < 1 ? 'Ellipse (0 < e < 1)' : (Math.abs(e - 1) < 0.02 ? 'Parabola (e = 1)' : 'Hyperbola (e > 1)'));
      if (dP > 0.15) {
        var rP = l / dP, px = rP * Math.cos(th), py = rP * Math.sin(th);
        g.strokeStyle = '#059669'; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(fx, fy); g.lineTo(sx(px), sy(py)); g.stroke();
        if (e > 0.05) {
          var dx = l / e;
          g.strokeStyle = '#7c3aed'; g.beginPath(); g.moveTo(sx(px), sy(py)); g.lineTo(sx(dx), sy(py)); g.stroke();
        }
        g.fillStyle = '#059669'; g.beginPath(); g.arc(sx(px), sy(py), 5.5, 0, 6.28); g.fill();
        q('[data-out]').textContent = kind + '  |  SP = ' + rP.toFixed(2) + (e > 0.05 ? ('  |  PM = ' + (rP / e).toFixed(2) + '  |  SP/PM = ' + e.toFixed(2)) : '');
      } else {
        q('[data-out]').textContent = kind + '  |  Angle θ lies beyond asymptote.';
      }
    }
    box.querySelectorAll('input').forEach(function (el) { el.addEventListener('input', draw); });
    draw();
  }


  // Batch 4 Maths: 3D Geometry Isometric Projection & Direction Cosines Simulator
  function renderGeom3dProj2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>x:</span><input data-x type="range" min="-5" max="5" step="1" value="3" style="flex:1;accent-color:#dc2626"><b data-xv>3</b></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>y:</span><input data-y type="range" min="-5" max="5" step="1" value="4" style="flex:1;accent-color:#16a34a"><b data-yv>4</b></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>z:</span><input data-z type="range" min="-5" max="5" step="1" value="5" style="flex:1;accent-color:#2563eb"><b data-zv>5</b></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function proj(x, y, z) {
      return [320 + (y - x * 0.72) * 20, 118 - z * 16 + x * 8];
    }
    function draw() {
      var x = +q('[data-x]').value, y = +q('[data-y]').value, z = +q('[data-z]').value;
      q('[data-xv]').textContent = x; q('[data-yv]').textContent = y; q('[data-zv]').textContent = z;
      var r = Math.hypot(x, y, z) || 1;
      var l = x / r, m = y / r, n = z / r;
      var dX = Math.hypot(y, z), dY = Math.hypot(x, z), dZ = Math.hypot(x, y);
      var oct = (x >= 0 ? (y >= 0 ? (z >= 0 ? 'I' : 'V') : (z >= 0 ? 'IV' : 'VIII')) : (y >= 0 ? (z >= 0 ? 'II' : 'VI') : (z >= 0 ? 'III' : 'VII')));
      q('[data-out]').innerHTML = '<b>|OP|</b> = ' + r.toFixed(2) + ' &nbsp;|&nbsp; <b>DCs (l,m,n):</b> (' + l.toFixed(2) + ', ' + m.toFixed(2) + ', ' + n.toFixed(2) + ') &nbsp;|&nbsp; <b>l²+m²+n²</b> = ' + (l*l+m*m+n*n).toFixed(2) + ' &nbsp;|&nbsp; <b>Octant:</b> ' + oct + ' &nbsp;|&nbsp; <b>d(X-axis)</b>=' + dX.toFixed(2);
      var g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
      var O = proj(0, 0, 0), Ax = proj(6, 0, 0), Ay = proj(0, 6, 0), Az = proj(0, 0, 6);
      [[Ax, '#dc2626', 'X'], [Ay, '#16a34a', 'Y'], [Az, '#2563eb', 'Z']].forEach(function (a) {
        g.strokeStyle = a[1]; g.lineWidth = 2; g.beginPath(); g.moveTo(O[0], O[1]); g.lineTo(a[0][0], a[0][1]); g.stroke();
        g.fillStyle = a[1]; g.font = 'bold 12px system-ui'; g.fillText(a[2], a[0][0] + 4, a[0][1] + 4);
      });
      var Px = proj(x, 0, 0), Py = proj(0, y, 0), Pz = proj(0, 0, z), Pxy = proj(x, y, 0), P = proj(x, y, z);
      g.setLineDash([4, 3]); g.strokeStyle = '#94a3b8'; g.lineWidth = 1.4;
      [[Px, Pxy], [Py, Pxy], [Pxy, P], [Pz, P]].forEach(function (e) {
        g.beginPath(); g.moveTo(e[0][0], e[0][1]); g.lineTo(e[1][0], e[1][1]); g.stroke();
      });
      g.setLineDash([]);
      g.strokeStyle = '#7c3aed'; g.lineWidth = 3; g.beginPath(); g.moveTo(O[0], O[1]); g.lineTo(P[0], P[1]); g.stroke();
      g.fillStyle = '#7c3aed'; g.beginPath(); g.arc(P[0], P[1], 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui'; g.fillText('P(' + x + ',' + y + ',' + z + ')', P[0] + 8, P[1] - 6);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // Batch 4 Maths: Limits & Secant-to-Tangent Derivative Simulator
  function renderCalcLimitDeriv2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="display:flex;align-items:center;gap:6px"><span>Function:</span><select data-fn style="padding:3px 6px;border:1px solid #cbd5e1;border-radius:6px"><option value="sq">f(x) = x² (at a=1.5)</option><option value="sinx">f(x) = sin(x)/x (near 0)</option><option value="exp">f(x) = (eˣ − 1)/x (near 0)</option><option value="cubic">f(x) = x³ − 2x (at a=1)</option></select></label>' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>Step h → 0:</span><input data-h type="range" min="0.02" max="1.6" step="0.02" value="0.80" style="flex:1;accent-color:#2563eb"><b data-hv>0.80</b></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function evalFn(kind, x) {
      if (kind === 'sq') return x * x;
      if (kind === 'sinx') return Math.abs(x) < 1e-6 ? 1 : Math.sin(x) / x;
      if (kind === 'exp') return Math.abs(x) < 1e-6 ? 1 : (Math.exp(x) - 1) / x;
      return x * x * x - 2 * x;
    }
    function draw() {
      var kind = q('[data-fn]').value, h = +q('[data-h]').value;
      q('[data-hv]').textContent = h.toFixed(2);
      var a = (kind === 'sq') ? 1.5 : (kind === 'cubic' ? 1.0 : 0.0);
      var fa = evalFn(kind, a), fah = evalFn(kind, a + h);
      var secSlope = (fah - fa) / h;
      var exact = (kind === 'sq') ? 3.0 : (kind === 'cubic' ? 1.0 : (kind === 'sinx' ? 0.0 : 0.5));
      if (kind === 'sinx' || kind === 'exp') {
        q('[data-out]').innerHTML = '<b>f(' + (a + h).toFixed(2) + ')</b> = <span style="color:#2563eb">' + fah.toFixed(4) + '</span> &nbsp;|&nbsp; <b>Exact Limit (x→0):</b> <span style="color:#16a34a">1.0000</span> &nbsp;|&nbsp; <b>Secant Slope:</b> ' + secSlope.toFixed(3);
      } else {
        q('[data-out]').innerHTML = '<b>Secant Slope [f(a+h)−f(a)]/h:</b> <span style="color:#2563eb">' + secSlope.toFixed(3) + '</span> &nbsp;|&nbsp; <b>Exact Tangent f\'(' + a + '):</b> <span style="color:#16a34a">' + exact.toFixed(3) + '</span>';
      }
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      function toPx(x, y) { return [W * 0.45 + x * 75, H * 0.72 - y * 28]; }
      var o = toPx(0, 0);
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(0, o[1]); g.lineTo(W, o[1]); g.moveTo(o[0], 0); g.lineTo(o[0], H); g.stroke();
      g.strokeStyle = '#0f172a'; g.lineWidth = 2.4; g.beginPath();
      for (var px = -3.2; px <= 3.2; px += 0.05) {
        var pt = toPx(px, evalFn(kind, px));
        if (px === -3.2) g.moveTo(pt[0], pt[1]); else g.lineTo(pt[0], pt[1]);
      }
      g.stroke();
      var p1 = toPx(a, fa), p2 = toPx(a + h, fah);
      g.strokeStyle = '#2563eb'; g.lineWidth = 2; g.beginPath();
      var sL = toPx(a - 1.4, fa - 1.4 * secSlope), sR = toPx(a + h + 1.2, fah + 1.2 * secSlope);
      g.moveTo(sL[0], sL[1]); g.lineTo(sR[0], sR[1]); g.stroke();
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(p1[0], p1[1], 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(p2[0], p2[1], 5, 0, Math.PI * 2); g.fill();
    }
    box.querySelectorAll('input, select').forEach(function (i) { i.addEventListener('input', draw); i.addEventListener('change', draw); });
    draw();
  }

  // Batch 4 Maths: Statistics Mean, Median, Variance & Standard Deviation Simulator
  function renderStatsSpread2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:190px;display:flex;align-items:center;gap:6px"><span>Spread Scale:</span><input data-sp type="range" min="0.3" max="2.5" step="0.1" value="1.0" style="flex:1;accent-color:#2563eb"><b data-spv>1.0</b></label>' +
          '<label style="flex:1;min-width:190px;display:flex;align-items:center;gap:6px"><span>Outlier x₆:</span><input data-outv type="range" min="10" max="45" step="1" value="16" style="flex:1;accent-color:#dc2626"><b data-ov>16</b></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var sp = +q('[data-sp]').value, outx = +q('[data-outv]').value;
      q('[data-spv]').textContent = sp.toFixed(1); q('[data-ov]').textContent = outx;
      var base = [-4, -2, 0, 2, 4];
      var arr = base.map(function (d) { return 12 + d * sp; }).concat([outx]).sort(function (a, b) { return a - b; });
      var n = arr.length;
      var mean = arr.reduce(function (s, v) { return s + v; }, 0) / n;
      var med = (arr[2] + arr[3]) / 2;
      var varPop = arr.reduce(function (s, v) { return s + (v - mean) * (v - mean); }, 0) / n;
      var sd = Math.sqrt(varPop);
      var cvPct = (sd / mean) * 100;
      q('[data-out]').innerHTML = '<b>Mean (x̄)</b> = <span style="color:#2563eb">' + mean.toFixed(2) + '</span> &nbsp;|&nbsp; <b>Median</b> = <span style="color:#16a34a">' + med.toFixed(2) + '</span> &nbsp;|&nbsp; <b>σ²</b> = ' + varPop.toFixed(2) + ' &nbsp;|&nbsp; <b>SD (σ)</b> = <span style="color:#dc2626">' + sd.toFixed(2) + '</span> &nbsp;|&nbsp; <b>CV</b> = ' + cvPct.toFixed(1) + '%';
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      function mapX(v) { return 36 + (v / 48) * (W - 72); }
      g.fillStyle = 'rgba(37,99,235,0.10)';
      var xL = mapX(Math.max(0, mean - sd)), xR = mapX(Math.min(48, mean + sd));
      g.fillRect(xL, 24, xR - xL, H - 58);
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(30, H - 34); g.lineTo(W - 30, H - 34); g.stroke();
      arr.forEach(function (v, idx) {
        var px = mapX(v);
        g.fillStyle = (v === outx) ? '#dc2626' : '#0f172a';
        g.beginPath(); g.arc(px, H - 48 - (idx % 2) * 14, 6, 0, Math.PI * 2); g.fill();
        g.font = '600 10.5px system-ui'; g.fillText(v.toFixed(1), px - 10, H - 16);
      });
      var mx = mapX(mean), mdx = mapX(med);
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(mx, 22); g.lineTo(mx, H - 34); g.stroke();
      g.fillStyle = '#2563eb'; g.font = 'bold 11px system-ui'; g.fillText('Mean', mx - 14, 16);
      g.strokeStyle = '#16a34a'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(mdx, 30); g.lineTo(mdx, H - 34); g.stroke(); g.setLineDash([]);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // Batch 4 Maths: Probability & Bayes' Theorem Posterior Simulator
  function renderProbBayes2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>P(E₁):</span><input data-pe type="range" min="0.05" max="0.95" step="0.05" value="0.30" style="flex:1;accent-color:#2563eb"><b data-pev>0.30</b></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>P(A|E₁):</span><input data-pa1 type="range" min="0.05" max="0.95" step="0.05" value="0.80" style="flex:1;accent-color:#16a34a"><b data-pa1v>0.80</b></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>P(A|E₂):</span><input data-pa2 type="range" min="0.05" max="0.95" step="0.05" value="0.20" style="flex:1;accent-color:#dc2626"><b data-pa2v>0.20</b></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var pe1 = +q('[data-pe]').value, pe2 = 1 - pe1;
      var pa1 = +q('[data-pa1]').value, pa2 = +q('[data-pa2]').value;
      q('[data-pev]').textContent = pe1.toFixed(2); q('[data-pa1v]').textContent = pa1.toFixed(2); q('[data-pa2v]').textContent = pa2.toFixed(2);
      var j1 = pe1 * pa1, j2 = pe2 * pa2, pA = j1 + j2, post1 = j1 / pA, post2 = j2 / pA;
      q('[data-out]').innerHTML = '<b>Total P(A)</b> = ' + pA.toFixed(3) + ' &nbsp;|&nbsp; <b>Posterior P(E₁|A)</b> = <span style="color:#16a34a">' + post1.toFixed(3) + '</span> &nbsp;|&nbsp; <b>P(E₂|A)</b> = <span style="color:#dc2626">' + post2.toFixed(3) + '</span>';
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.clearRect(0, 0, W, H);
      var x0 = 30, y0 = 20, bw = 580, bh = 120;
      var w1 = bw * pe1, w2 = bw * pe2;
      g.fillStyle = 'rgba(37,99,235,0.12)'; g.fillRect(x0, y0, w1, bh);
      g.fillStyle = 'rgba(220,38,38,0.08)'; g.fillRect(x0 + w1, y0, w2, bh);
      g.fillStyle = 'rgba(22,163,74,0.65)'; g.fillRect(x0, y0 + bh * (1 - pa1), w1, bh * pa1);
      g.fillStyle = 'rgba(220,38,38,0.55)'; g.fillRect(x0 + w1, y0 + bh * (1 - pa2), w2, bh * pa2);
      g.strokeStyle = '#0f172a'; g.lineWidth = 1.5; g.strokeRect(x0, y0, bw, bh);
      g.beginPath(); g.moveTo(x0 + w1, y0); g.lineTo(x0 + w1, y0 + bh); g.stroke();
      g.fillStyle = '#0f172a'; g.font = 'bold 11.5px system-ui';
      g.fillText('E₁ (' + pe1.toFixed(2) + ') → P(E₁∩A)=' + j1.toFixed(3), x0 + 6, y0 + 16);
      g.fillText('E₂ (' + pe2.toFixed(2) + ') → P(E₂∩A)=' + j2.toFixed(3), x0 + w1 + 6, y0 + 16);
      g.fillText('Bayes Posterior P(E₁|A) = ' + (post1 * 100).toFixed(1) + '%', x0, y0 + bh + 22);
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  function renderNumEuclid2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="210" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="15" max="96" step="1" value="54" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>b:</span><input data-b type="range" min="6" max="54" step="1" value="21" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>mod m:</span><input data-m type="range" min="5" max="17" step="1" value="11" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function extGcd(a, b) {
      if (b === 0) return [a, 1, 0];
      var r = extGcd(b, a % b);
      return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]];
    }
    function phi(n) {
      var res = n, t = n;
      for (var p = 2; p * p <= t; p++) {
        if (t % p === 0) { while (t % p === 0) t /= p; res -= Math.floor(res / p); }
      }
      if (t > 1) res -= Math.floor(res / t);
      return res;
    }
    function draw() {
      var a = parseInt(q('[data-a]').value, 10);
      var b = parseInt(q('[data-b]').value, 10);
      var m = parseInt(q('[data-m]').value, 10);
      var eg = extGcd(a, b), g = eg[0], x0 = eg[1], y0 = eg[2];
      var ph = phi(m);
      q('[data-out]').innerHTML =
        '<b>gcd(' + a + ', ' + b + ') = ' + g + '</b> &nbsp;|&nbsp; ' +
        'Bézout: ' + a + '(' + x0 + ') + ' + b + '(' + y0 + ') = ' + g + ' &nbsp;|&nbsp; ' +
        '<b>φ(' + m + ') = ' + ph + '</b>, ' + a + '<sup>φ(' + m + ')</sup> ≡ ' + (eg[0] > 0 ? ((function(){var p=1,base=a%m;for(var i=0;i<ph;i++)p=(p*base)%m;return p;})()) : 1) + ' (mod ' + m + ')';
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      // Left: Euclidean rectangle tiling
      var rx = 24, ry = 26, rw = 300, rh = 155;
      var big = Math.max(a, b), small = Math.min(a, b);
      var scale = Math.min(rw / big, rh / small);
      var W = big * scale, H = small * scale;
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
      ctx.strokeRect(rx, ry, W, H);
      var cx = rx, cy = ry, aa = big, bb = small, horiz = true;
      var cols = ['#dbeafe', '#d1fae5', '#fef3c7', '#fce7f3', '#ede9fe'];
      var step = 0;
      while (bb > 0 && step < 12) {
        var qn = Math.floor(aa / bb), rem = aa % bb;
        var sq = bb * scale;
        ctx.fillStyle = cols[step % cols.length];
        for (var k = 0; k < qn; k++) {
          if (horiz) {
            ctx.fillRect(cx + k * sq, cy, sq, sq);
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2;
            ctx.strokeRect(cx + k * sq, cy, sq, sq);
          } else {
            ctx.fillRect(cx, cy + k * sq, sq, sq);
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2;
            ctx.strokeRect(cx, cy + k * sq, sq, sq);
          }
        }
        if (horiz) cx += qn * sq; else cy += qn * sq;
        aa = bb; bb = rem; horiz = !horiz; step++;
      }
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px system-ui';
      ctx.fillText((hi ? 'यूक्लिड आयत: ' : 'Euclidean Tiling: ') + big + ' × ' + small + ' → gcd = ' + g, rx, 18);
      // Right: Modular clock mod m showing powers of a
      var mx = 490, my = 110, R = 74;
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px system-ui';
      ctx.fillText((hi ? 'मॉड्यूलर चक्र (mod ' : 'Modular Cycle (mod ') + m + ')', mx - 70, 18);
      var pts = [];
      for (var i = 0; i < m; i++) {
        var ang = -Math.PI / 2 + (2 * Math.PI * i) / m;
        var px = mx + R * Math.cos(ang), py = my + R * Math.sin(ang);
        pts.push([px, py]);
        ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#334155'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(i), px, py);
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      var cur = 1 % m;
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2;
      for (var s = 0; s < m; s++) {
        var nxt = (cur * (a % m)) % m;
        ctx.beginPath(); ctx.moveTo(pts[cur][0], pts[cur][1]); ctx.lineTo(pts[nxt][0], pts[nxt][1]); ctx.stroke();
        cur = nxt;
      }
    }
    ['[data-a]', '[data-b]', '[data-m]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderNumLteCrt2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Prime p:</span><select data-p style="flex:1;padding:3px;border-radius:6px;border:1px solid #cbd5e1"><option value="3" selected>3</option><option value="5">5</option><option value="7">7</option></select></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>v_p(x−y):</span><input data-v type="range" min="1" max="4" step="1" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>n:</span><input data-n type="range" min="1" max="15" step="1" value="6" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function vp(n, p) { var c = 0; while (n > 0 && n % p === 0) { n /= p; c++; } return c; }
    function draw() {
      var p = parseInt(q('[data-p]').value, 10);
      var vxy = parseInt(q('[data-v]').value, 10);
      var n = parseInt(q('[data-n]').value, 10);
      var vn = vp(n, p), vtot = vxy + vn;
      q('[data-out]').innerHTML =
        '<b>LTE (p=' + p + ' odd):</b> v<sub>' + p + '</sub>(x<sup>' + n + '</sup>−y<sup>' + n + '</sup>) = v<sub>' + p + '</sub>(x−y) + v<sub>' + p + '</sub>(' + n + ') = ' + vxy + ' + ' + vn + ' = <b>' + vtot + '</b>';
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      // Bar chart of v_p(x^k - y^k) for k = 1..n
      var bx = 36, by = 175, bw = 340, bh = 130;
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(bx, by - bh); ctx.lineTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();
      var stepW = bw / 15;
      for (var k = 1; k <= 15; k++) {
        var vk = vxy + vp(k, p);
        var barH = Math.min(bh - 10, vk * 24);
        ctx.fillStyle = (k === n) ? '#7c3aed' : (vp(k, p) > 0 ? '#2563eb' : '#94a3b8');
        ctx.fillRect(bx + (k - 1) * stepW + 4, by - barH, stepW - 8, barH);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px system-ui';
        ctx.fillText(String(k), bx + (k - 1) * stepW + 7, by + 13);
        ctx.fillText(String(vk), bx + (k - 1) * stepW + 7, by - barH - 4);
      }
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px system-ui';
      ctx.fillText((hi ? 'LTE घातांक वृद्धि v_p(x^k − y^k)' : 'LTE Valuation v_p(x^k − y^k) for k = 1..15'), 36, 24);
      // Right: CRT 3x5 Grid (mod 15)
      var gx = 420, gy = 48, cell = 38;
      ctx.fillText((hi ? 'CRT ग्रिड (mod 3 × mod 5)' : 'CRT Bijection (mod 3 × mod 5)'), gx, 24);
      for (var r3 = 0; r3 < 3; r3++) {
        for (var r5 = 0; r5 < 5; r5++) {
          var val = 0;
          for (var t = 0; t < 15; t++) if (t % 3 === r3 && t % 5 === r5) val = t;
          var active = (val === (n % 15));
          ctx.fillStyle = active ? '#fef08a' : '#f8fafc';
          ctx.fillRect(gx + r5 * cell, gy + r3 * cell, cell - 2, cell - 2);
          ctx.strokeStyle = active ? '#ca8a04' : '#cbd5e1'; ctx.lineWidth = active ? 2 : 1;
          ctx.strokeRect(gx + r5 * cell, gy + r3 * cell, cell - 2, cell - 2);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px system-ui';
          ctx.fillText(String(val), gx + r5 * cell + 11, gy + r3 * cell + 22);
        }
      }
    }
    ['[data-p]', '[data-v]', '[data-n]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderGeomCevaMenelaus2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="225" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>BD/DC (λ):</span><input data-l type="range" min="0.3" max="3.0" step="0.1" value="1.2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>CE/EA (μ):</span><input data-m type="range" min="0.3" max="3.0" step="0.1" value="1.5" style="flex:1;accent-color:#059669"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function ptOn(P, Q, r) { var t = r / (1 + r); return [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]; }
    function draw() {
      var lam = parseFloat(q('[data-l]').value);
      var mu = parseFloat(q('[data-m]').value);
      var nu = 1 / (lam * mu);
      var A = [230, 32], B = [90, 195], C = [390, 195];
      var D = ptOn(B, C, lam), E = ptOn(C, A, mu), F = ptOn(A, B, nu);
      // Barycentric concurrency point P: weights (wA, wB, wC) = (mu, 1/(lam*...)) -> use intersection AD & BE
      var a1 = D[1] - A[1], b1 = A[0] - D[0], c1 = a1 * A[0] + b1 * A[1];
      var a2 = E[1] - B[1], b2 = B[0] - E[0], c2 = a2 * B[0] + b2 * B[1];
      var det = a1 * b2 - a2 * b1;
      var P = [(b2 * c1 - b1 * c2) / det, (a1 * c2 - a2 * c1) / det];
      q('[data-out]').innerHTML =
        '<b>Ceva:</b> (BD/DC)(CE/EA)(AF/FB) = ' + lam.toFixed(2) + ' × ' + mu.toFixed(2) + ' × ' + nu.toFixed(2) + ' = <b>1.00</b> &nbsp;|&nbsp; ' +
        (hi ? 'तीनों सीवियन P पर संगामी हैं!' : 'Cevians AD, BE, CF are concurrent at P!');
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath(); ctx.stroke();
      [[A, D, '#2563eb'], [B, E, '#059669'], [C, F, '#7c3aed']].forEach(function (seg) {
        ctx.strokeStyle = seg[2]; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(seg[0][0], seg[0][1]); ctx.lineTo(seg[1][0], seg[1][1]); ctx.stroke();
      });
      // Menelaus exterior transversal on right side illustration: line through E, F extended
      var dx = E[0] - F[0], dy = E[1] - F[1];
      if (Math.abs(dy) > 1e-3) {
        var tBC = (195 - F[1]) / dy;
        var M = [F[0] + tBC * dx, 195];
        if (M[0] > -20 && M[0] < 630) {
          ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(F[0], F[1]); ctx.lineTo(M[0], M[1]); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(M[0], M[1], 4, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 11px system-ui'; ctx.fillText("D' (Menelaus)", M[0] + 6, M[1] - 6);
        }
      }
      [[A, 'A', 0, -10], [B, 'B', -14, 12], [C, 'C', 8, 12], [D, 'D', 0, 14], [E, 'E', 8, 0], [F, 'F', -14, 0], [P, 'P', 6, -6]].forEach(function (pt) {
        ctx.fillStyle = pt[1] === 'P' ? '#dc2626' : '#0f172a';
        ctx.beginPath(); ctx.arc(pt[0][0], pt[0][1], pt[1] === 'P' ? 5 : 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 12px system-ui'; ctx.fillText(pt[1], pt[0][0] + pt[2], pt[0][1] + pt[3]);
      });
    }
    ['[data-l]', '[data-m]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderGeomRadical2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="215" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>R₁:</span><input data-r1 type="range" min="35" max="75" step="1" value="62" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>R₂:</span><input data-r2 type="range" min="30" max="70" step="1" value="46" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>P_y:</span><input data-py type="range" min="25" max="185" step="1" value="55" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var r1 = parseFloat(q('[data-r1]').value);
      var r2 = parseFloat(q('[data-r2]').value);
      var py = parseFloat(q('[data-py]').value);
      var c1x = 220, c2x = 410, cy = 115, d = c2x - c1x;
      // Radical axis x_rad: (x - c1x)^2 - r1^2 = (x - c2x)^2 - r2^2 -> x = (c1x+c2x)/2 + (r1^2 - r2^2)/(2*d)
      var xr = (c1x + c2x) / 2 + (r1 * r1 - r2 * r2) / (2 * d);
      var pow = (xr - c1x) * (xr - c1x) + (py - cy) * (py - cy) - r1 * r1;
      q('[data-out]').innerHTML =
        '<b>' + (hi ? 'मूलाक्ष (Radical Axis):' : 'Radical Axis:') + '</b> x = ' + xr.toFixed(1) + ' &nbsp;|&nbsp; ' +
        '<b>PT₁² = PT₂² = ' + Math.max(0, pow).toFixed(0) + '</b> &nbsp;(S₁(P) = S₂(P))';
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      // Circles
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(c1x, cy, r1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(c2x, cy, r2, 0, Math.PI * 2); ctx.stroke();
      // Line of centers
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(c1x, cy); ctx.lineTo(c2x, cy); ctx.stroke(); ctx.setLineDash([]);
      // Radical axis
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(xr, 12); ctx.lineTo(xr, 203); ctx.stroke();
      // Tangents from P(xr, py) if outside
      [[c1x, cy, r1, '#2563eb'], [c2x, cy, r2, '#059669']].forEach(function (C) {
        var dx = xr - C[0], dy = py - C[1], D = Math.hypot(dx, dy);
        if (D > C[2] + 2) {
          var a = Math.atan2(dy, dx), th = Math.acos(C[2] / D);
          var tx = C[0] + C[2] * Math.cos(a + th), ty = C[1] + C[2] * Math.sin(a + th);
          ctx.strokeStyle = C[3]; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(xr, py); ctx.lineTo(tx, ty); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = C[3]; ctx.beginPath(); ctx.arc(tx, ty, 3.5, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(xr, py, 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 12px system-ui'; ctx.fillText('P (PT₁ = PT₂)', xr + 8, py - 4);
      ctx.fillStyle = '#0f172a'; ctx.fillText('O₁', c1x - 6, cy + 4); ctx.fillText('O₂', c2x - 6, cy + 4);
    }
    ['[data-r1]', '[data-r2]', '[data-py]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderGeomEuler2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="225" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>Vertex A_x:</span><input data-ax type="range" min="150" max="420" step="1" value="250" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>Vertex A_y:</span><input data-ay type="range" min="28" max="95" step="1" value="40" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var A = [parseFloat(q('[data-ax]').value), parseFloat(q('[data-ay]').value)];
      var B = [165, 190], C = [465, 190];
      var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
      // Circumcenter O of A,B,C (BC is horizontal at y=190 -> Ox = (165+465)/2 = 315)
      var Ox = (B[0] + C[0]) / 2;
      // (Ax - Ox)^2 + (Ay - Oy)^2 = (Bx - Ox)^2 + (By - Oy)^2
      var Oy = ((A[0] - Ox) * (A[0] - Ox) + A[1] * A[1] - (B[0] - Ox) * (B[0] - Ox) - B[1] * B[1]) / (2 * (A[1] - B[1]));
      var O = [Ox, Oy], R = Math.hypot(B[0] - Ox, B[1] - Oy);
      // Orthocenter H = A + B + C - 2*O
      var H = [A[0] + B[0] + C[0] - 2 * O[0], A[1] + B[1] + C[1] - 2 * O[1]];
      // Nine-point center N9 = (O + H)/2, radius R/2
      var N9 = [(O[0] + H[0]) / 2, (O[1] + H[1]) / 2];
      var og = Math.hypot(G[0] - O[0], G[1] - O[1]), gh = Math.hypot(H[0] - G[0], H[1] - G[1]);
      q('[data-out]').innerHTML =
        '<b>' + (hi ? 'यूलर रेखा (Euler Line):' : 'Euler Line O–G–N₉–H:') + '</b> OG = ' + og.toFixed(1) + ', GH = ' + gh.toFixed(1) + ' &nbsp;|&nbsp; <b>GH / OG = 2.00</b> &nbsp;|&nbsp; <b>R₉ = R/2</b>';
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      // Circumcircle (faint) & Nine-point circle
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(O[0], O[1], R, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(N9[0], N9[1], R / 2, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      // Triangle
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath(); ctx.stroke();
      // Euler Line
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(O[0], O[1]); ctx.lineTo(H[0], H[1]); ctx.stroke();
      [[O, 'O', '#2563eb'], [G, 'G', '#f59e0b'], [N9, 'N₉', '#059669'], [H, 'H', '#dc2626']].forEach(function (pt) {
        ctx.fillStyle = pt[2]; ctx.beginPath(); ctx.arc(pt[0][0], pt[0][1], 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 12px system-ui'; ctx.fillText(pt[1], pt[0][0] + 6, pt[0][1] - 4);
      });
    }
    ['[data-ax]', '[data-ay]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }


  function renderMoleStoich2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>n(N₂):</span><input data-n2 type="range" min="0.5" max="6" step="0.5" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>n(H₂):</span><input data-h2 type="range" min="0.5" max="12" step="0.5" value="4.5" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>% Yield:</span><input data-yld type="range" min="20" max="100" step="5" value="100" style="flex:1;accent-color:#d97706"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var n2 = parseFloat(q('[data-n2]').value), h2 = parseFloat(q('[data-h2]').value), yld = parseFloat(q('[data-yld]').value);
      var extN2 = n2 / 1, extH2 = h2 / 3;
      var xi = Math.min(extN2, extH2);
      var lr = extN2 < extH2 ? 'N₂' : (extH2 < extN2 ? 'H₂' : 'Both (Exact Stoichiometric)');
      var remN2 = Math.max(0, n2 - xi), remH2 = Math.max(0, h2 - 3 * xi);
      var nh3Theo = 2 * xi, nh3Act = nh3Theo * (yld / 100);
      q('[data-out]').innerHTML = '<b>N₂ + 3H₂ → 2NH₃</b> &nbsp;|&nbsp; <b>Limiting Reagent:</b> <span style="color:#dc2626">' + lr + '</span> &nbsp;|&nbsp; <b>NH₃ Produced:</b> ' + nh3Act.toFixed(2) + ' mol (Theo: ' + nh3Theo.toFixed(2) + ') &nbsp;|&nbsp; <b>Leftover:</b> N₂=' + remN2.toFixed(2) + ', H₂=' + remH2.toFixed(2);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 25);
      var maxM = 12, baseY = 165, scaleH = 120 / maxM;
      var items = [
        { label: 'N₂ Initial', val: n2, col: '#93c5fd', x: 60 },
        { label: 'N₂ Left', val: remN2, col: '#2563eb', x: 135 },
        { label: 'H₂ Initial', val: h2, col: '#6ee7b7', x: 245 },
        { label: 'H₂ Left', val: remH2, col: '#059669', x: 320 },
        { label: 'NH₃ Theo', val: nh3Theo, col: '#fcd34d', x: 430 },
        { label: 'NH₃ Actual', val: nh3Act, col: '#d97706', x: 505 }
      ];
      g.strokeStyle = '#64748b'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(40, baseY); g.lineTo(w - 30, baseY); g.stroke();
      items.forEach(function (it) {
        var bh = Math.max(2, it.val * scaleH);
        g.fillStyle = it.col;
        g.fillRect(it.x, baseY - bh, 52, bh);
        g.fillStyle = '#0f172a'; g.font = 'bold 11px system-ui'; g.textAlign = 'center';
        g.fillText(it.val.toFixed(2), it.x + 26, baseY - bh - 5);
        g.fillStyle = '#334155'; g.font = '600 11px system-ui';
        g.fillText(it.label, it.x + 26, baseY + 16);
      });
    }
    ['[data-n2]', '[data-h2]', '[data-yld]'].forEach(function (sel) { q(sel).addEventListener('input', draw); });
    draw();
  }

  function renderConcConvert2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>Molarity M:</span><input data-m type="range" min="0.5" max="5" step="0.25" value="2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>Density ρ (g/mL):</span><input data-d type="range" min="1.02" max="1.35" step="0.01" value="1.12" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>Dilution (V₂/V₁):</span><input data-dil type="range" min="1" max="5" step="0.5" value="2" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var M = parseFloat(q('[data-m]').value), d = parseFloat(q('[data-d]').value), dil = parseFloat(q('[data-dil]').value);
      var Msol = 60; // urea-like solute M2 = 60 g/mol
      var denom = Math.max(0.05, d * 1000 - M * Msol);
      var m = (1000 * M) / denom;
      var wPct = (M * Msol) / (d * 1000) * 100;
      var nWater = denom / 18;
      var xSol = M / (M + nWater);
      var M2 = M / dil;
      q('[data-out]').innerHTML = '<b>Solute (M₂=60 g/mol)</b> &nbsp;|&nbsp; <b>Molality m:</b> ' + m.toFixed(2) + ' m &nbsp;|&nbsp; <b>χ_solute:</b> ' + xSol.toFixed(4) + ' &nbsp;|&nbsp; <b>% w/w:</b> ' + wPct.toFixed(1) + '% &nbsp;|&nbsp; <b>After ' + dil + '× Dilution:</b> M₂ = ' + M2.toFixed(2) + ' M';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 20, 10, w - 40, h - 20, 25);
      // Draw initial beaker and diluted beaker
      function drawBeaker(x, y, bw, bh, fillFrac, col, title, sub) {
        g.fillStyle = col;
        var fh = bh * fillFrac;
        g.fillRect(x + 3, y + bh - fh, bw - 6, fh);
        g.strokeStyle = '#334155'; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + bh); g.lineTo(x + bw, y + bh); g.lineTo(x + bw, y); g.stroke();
        g.fillStyle = '#0f172a'; g.font = 'bold 12px system-ui'; g.textAlign = 'center';
        g.fillText(title, x + bw / 2, y - 8);
        g.fillStyle = '#475569'; g.font = '600 11px system-ui';
        g.fillText(sub, x + bw / 2, y + bh + 16);
      }
      drawBeaker(85, 42, 95, 110, Math.min(0.95, 0.25 + M / 7), 'rgba(37,99,235,0.45)', 'Initial: ' + M.toFixed(2) + ' M', 'm = ' + m.toFixed(2) + ' mol/kg');
      // Arrow
      g.strokeStyle = '#0f172a'; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(210, 97); g.lineTo(295, 97); g.stroke();
      g.beginPath(); g.moveTo(286, 91); g.lineTo(295, 97); g.lineTo(286, 103); g.stroke();
      g.fillStyle = '#7c3aed'; g.font = 'bold 11.5px system-ui'; g.textAlign = 'center';
      g.fillText('M₁V₁ = M₂V₂', 252, 85);
      g.fillText('(' + dil + '× Volume)', 252, 116);
      drawBeaker(330, 42, 130, 110, Math.min(0.95, 0.2 + 0.15 * dil), 'rgba(124,58,237,0.32)', 'Diluted: ' + M2.toFixed(2) + ' M', 'Moles conserved: n₁ = n₂');
      // Formula summary card
      g.fillStyle = '#f8fafc'; g.fillRect(485, 42, 130, 110);
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.5; g.strokeRect(485, 42, 130, 110);
      g.fillStyle = '#0f172a'; g.font = 'bold 11.5px system-ui'; g.textAlign = 'left';
      g.fillText('Key Relation:', 495, 65);
      g.font = '600 11px system-ui'; g.fillStyle = '#2563eb';
      g.fillText('m = 1000M /', 495, 88);
      g.fillText('  (1000ρ − M·M₂)', 495, 104);
      g.fillStyle = '#059669';
      g.fillText('ρ = ' + d.toFixed(2) + ' g/mL', 495, 128);
    }
    ['[data-m]', '[data-d]', '[data-dil]'].forEach(function (sel) { q(sel).addEventListener('input', draw); });
    draw();
  }


  function renderOrganicAcidity2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? 'अम्लता-क्षारकता एवं प्रतिस्थापी प्रभाव सिमुलेटर (pKₐ / pK_b 2D)' : 'Interactive Organic Acidity / Basicity &amp; Substituent pKₐ / pK_b Explorer') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>' + (hi ? 'श्रेणी' : 'Series') + ': <select data-k="series">' +
      '<option value="phenol">' + (hi ? 'फीनॉल (p-X-C₆H₄OH)' : 'Substituted Phenols (p-X-C₆H₄OH)') + '</option>' +
      '<option value="acid">' + (hi ? 'कार्बोक्सिलिक अम्ल (p-X-C₆H₄COOH)' : 'Carboxylic Acids (p-X-C₆H₄COOH)') + '</option>' +
      '<option value="amine">' + (hi ? 'ऐमीन क्षारकता (जलीय बनाम गैस)' : 'Amines Basicity (Aq vs Gas)') + '</option>' +
      '</select></label>' +
      '<label>' + (hi ? 'प्रतिस्थापी X' : 'Substituent X') + ': <select data-k="sub">' +
      '<option value="NO2">-NO₂ (-M, -I)</option>' +
      '<option value="Cl">-Cl (-I &gt; +M)</option>' +
      '<option value="H" selected>-H (Ref)</option>' +
      '<option value="Me">-CH₃ (+I, +H)</option>' +
      '<option value="OMe">-OCH₃ (+M &gt; -I)</option>' +
      '</select></label>' +
      '<label>' + (hi ? 'माध्यम' : 'Phase') + ': <select data-k="phase"><option value="aq">Aqueous (H₂O)</option><option value="gas">Gas Phase</option></select></label>' +
      '</div><div class="i2d-readout" data-out></div><canvas width="640" height="220"></canvas>';
    var q = function (sel) { return box.querySelector(sel); };
    var cv = prepCanvas(q('canvas'));
    var DATA = {
      phenol: { NO2: 7.15, Cl: 9.38, H: 10.0, Me: 10.26, OMe: 10.21, unit: 'pKₐ', noteEn: 'EWG (−NO₂) stabilizes phenoxide ion → lower pKₐ (stronger acid)!', noteHi: 'EWG (−NO₂) फीनॉक्साइड आयन को स्थायी करता है → कम pKₐ (प्रबल अम्ल)!' },
      acid: { NO2: 3.44, Cl: 3.99, H: 4.20, Me: 4.37, OMe: 4.47, unit: 'pKₐ', noteEn: 'Carboxylic acids (pKₐ ~4) react with NaHCO₃; phenols (pKₐ ~10) do not (except picric acid)!', noteHi: 'कार्बोक्सिलिक अम्ल (pKₐ ~4) NaHCO₃ से CO₂ देते हैं; सामान्य फीनॉल (pKₐ ~10) नहीं!' },
      amine: { NO2: 13.0, Cl: 10.0, H: 9.38, Me: 3.36, OMe: 8.71, unit: 'pK_b', noteEn: 'Aq methylamines: 2° (3.27) > 1° (3.38) > 3° (4.22) > NH₃ (4.75); Aq ethylamines: 2° > 3° > 1° > NH₃!', noteHi: 'जलीय मेथिलऐमीन: 2° > 1° > 3° > NH₃; जलीय एथिलऐमीन: 2° > 3° > 1° > NH₃!' }
    };
    function draw() {
      var ser = q('[data-k="series"]').value;
      var sub = q('[data-k="sub"]').value;
      var ph = q('[data-k="phase"]').value;
      var d = DATA[ser];
      var val = d[sub] + (ph === 'gas' ? (ser === 'amine' ? -1.2 : 1.5) : 0);
      var Ka = Math.pow(10, -val);
      q('[data-out]').innerHTML = '<b>' + d.unit + '</b> = <span style="color:#dc2626">' + val.toFixed(2) + '</span> &nbsp;|&nbsp; <b>K</b> = ' + Ka.toExponential(2) + ' &nbsp;|&nbsp; <span style="color:#059669">' + (hi ? d.noteHi : d.noteEn) + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 50, 20, w - 80, h - 55, 32);
      var subs = ['NO2', 'Cl', 'H', 'Me', 'OMe'];
      var labels = ['-NO₂', '-Cl', '-H', '-CH₃', '-OCH₃'];
      var maxV = ser === 'amine' ? 14 : (ser === 'phenol' ? 12 : 6);
      subs.forEach(function (k, i) {
        var v = d[k] + (ph === 'gas' ? (ser === 'amine' ? -1.2 : 1.5) : 0);
        var x = 80 + i * 105;
        var bh = Math.max(12, (v / maxV) * (h - 75));
        var y = h - 38 - bh;
        g.fillStyle = k === sub ? '#2563eb' : '#94a3b8';
        g.fillRect(x, y, 54, bh);
        g.fillStyle = '#0f172a'; g.font = 'bold 11px system-ui'; g.textAlign = 'center';
        g.fillText(v.toFixed(2), x + 27, y - 6);
        g.fillText(labels[i], x + 27, h - 20);
      });
    }
    ['[data-k="series"]', '[data-k="sub"]', '[data-k="phase"]'].forEach(function (sel) { q(sel).addEventListener('change', draw); });
    draw();
  }

  function renderBiomolPi2D(box) {
    var hi = isHi();
    box.innerHTML = '<div class="i2d-head"><b>' + (hi ? 'जैव-अणु ज़्विटरआयन व समवैभव बिंदु (Isoelectric Point pI) सिमुलेटर' : 'Interactive Amino Acid Zwitterion &amp; Isoelectric Point (pI) Explorer') + '</b></div>' +
      '<div class="i2d-ctrl">' +
      '<label>' + (hi ? 'ऐमीनो अम्ल' : 'Amino Acid') + ': <select data-k="aa">' +
      '<option value="gly">Glycine (Neutral: pK₁=2.34, pK₂=9.60)</option>' +
      '<option value="asp">Aspartic Acid (Acidic: pK₁=1.88, pK_R=3.65, pK₂=9.60)</option>' +
      '<option value="lys">Lysine (Basic: pK₁=2.18, pK₂=8.95, pK_R=10.53)</option>' +
      '</select></label>' +
      '<label>pH: <input type="range" data-k="ph" min="0.5" max="13.5" step="0.1" value="6.0"> <span data-v="ph">6.0</span></label>' +
      '</div><div class="i2d-readout" data-out></div><canvas width="640" height="220"></canvas>';
    var q = function (sel) { return box.querySelector(sel); };
    var cv = prepCanvas(q('canvas'));
    var AAS = {
      gly: { pI: 5.97, pk1: 2.34, pk2: 9.60, pkr: null, name: 'Glycine' },
      asp: { pI: 2.77, pk1: 1.88, pk2: 9.60, pkr: 3.65, name: 'Aspartic Acid' },
      lys: { pI: 9.74, pk1: 2.18, pk2: 8.95, pkr: 10.53, name: 'Lysine' }
    };
    function netCharge(aa, ph) {
      var pos1 = 1 / (1 + Math.pow(10, ph - aa.pk2));
      var neg1 = -1 / (1 + Math.pow(10, aa.pk1 - ph));
      var side = 0;
      if (aa.name === 'Aspartic Acid') side = -1 / (1 + Math.pow(10, aa.pkr - ph));
      if (aa.name === 'Lysine') side = 1 / (1 + Math.pow(10, ph - aa.pkr));
      return pos1 + neg1 + side;
    }
    function draw() {
      var k = q('[data-k="aa"]').value;
      var ph = +q('[data-k="ph"]').value;
      q('[data-v="ph"]').textContent = ph.toFixed(1);
      var aa = AAS[k];
      var chg = netCharge(aa, ph);
      var form = chg > 0.2 ? (hi ? 'धनायन (+, कैथोड की ओर)' : 'Cationic (+, moves to cathode)') : (chg < -0.2 ? (hi ? 'ऋणायन (−, ऐनोड की ओर)' : 'Anionic (−, moves to anode)') : (hi ? 'ज़्विटरआयन (कुल आवेश ≈ 0, अचल)' : 'Zwitterion (net charge ≈ 0, no migration)'));
      q('[data-out]').innerHTML = '<b>pI</b> = <span style="color:#7c3aed">' + aa.pI.toFixed(2) + '</span> &nbsp;|&nbsp; <b>' + (hi ? 'कुल आवेश' : 'Net Charge') + '</b> = <span style="color:#2563eb">' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '</span> &nbsp;|&nbsp; <span style="color:#059669">' + form + '</span>';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      drawGrid(g, 55, 20, w - 80, h - 55, 32);
      var midY = 110;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(55, midY); g.lineTo(w - 25, midY); g.stroke();
      g.strokeStyle = '#334155'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(55, 20); g.lineTo(55, h - 35); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath();
      for (var p0 = 0.5; p0 <= 13.5; p0 += 0.2) {
        var x = 55 + ((p0 - 0.5) / 13) * (w - 90);
        var y = midY - netCharge(aa, p0) * 42;
        if (p0 === 0.5) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      var px = 55 + ((ph - 0.5) / 13) * (w - 90);
      var py = midY - chg * 42;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(px, py, 6, 0, Math.PI * 2); g.fill();
      var pix = 55 + ((aa.pI - 0.5) / 13) * (w - 90);
      g.fillStyle = '#7c3aed'; g.beginPath(); g.arc(pix, midY, 5, 0, Math.PI * 2); g.fill();
      g.font = 'bold 11px system-ui'; g.fillText('pI=' + aa.pI.toFixed(2), pix, midY - 10);
    }
    q('[data-k="aa"]').addEventListener('change', draw);
    q('[data-k="ph"]').addEventListener('input', draw);
    draw();
  }

  function renderTitrationKmno42D(box) {
    box.innerHTML =
      '<div class="i2d-head"><span class="i2d-badge">Redox Titration Lab</span><span>KMnO&#8324; Burette vs Mohr\'s Salt / Oxalic Acid</span></div>' +
      '<div class="i2d-ctrl">' +
      '<label style="font-size:12px;font-weight:700">Analyte (20 mL, 0.1 M): <select class="tit-ana" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1">' +
      '<option value="mohr">Mohr\'s Salt (Fe²⁺, n=1)</option>' +
      '<option value="oxalic">Oxalic Acid (C₂O₄²⁻, n=2)</option>' +
      '</select></label>' +
      '<label style="font-size:12px">KMnO&#8324; Molarity: <input type="range" class="tit-m" min="0.02" max="0.08" step="0.01" value="0.02"> <span class="tit-mv">0.02 M</span></label>' +
      '<label style="font-size:12px">Burette V added: <input type="range" class="tit-v" min="0" max="45" step="0.5" value="10"> <span class="tit-vv">10.0 mL</span></label>' +
      '</div>' +
      '<canvas class="i2d-cvs" width="600" height="240"></canvas>' +
      '<div class="i2d-rd"></div>';

    var anaSel = box.querySelector('.tit-ana'), mIn = box.querySelector('.tit-m'), vIn = box.querySelector('.tit-v');
    var mv = box.querySelector('.tit-mv'), vv = box.querySelector('.tit-vv'), rd = box.querySelector('.i2d-rd');
    var c = box.querySelector('canvas'), ctx = prepCanvas(c);

    function draw() {
      var ana = anaSel.value;
      var M1 = parseFloat(mIn.value);
      var V1 = parseFloat(vIn.value);
      mv.textContent = M1.toFixed(2) + ' M';
      vv.textContent = V1.toFixed(1) + ' mL';
      var V2 = 20.0, M2 = 0.1;
      var n2 = ana === 'mohr' ? 1 : 2;
      var n1 = 5;
      var Veq = (n2 * M2 * V2) / (n1 * M1);
      var eqRatio = V1 / Veq;

      ctx.clearRect(0, 0, 600, 240);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 600, 240);

      // Left: Burette + Conical Flask
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      ctx.strokeRect(86, 18, 20, 96);
      var fillH = Math.max(8, 92 * (1 - V1 / 50));
      ctx.fillStyle = '#7e22ce';
      ctx.fillRect(88, 112 - fillH, 16, fillH);
      ctx.fillStyle = '#1e293b'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText('KMnO4', 76, 14);

      // Flask
      ctx.beginPath();
      ctx.moveTo(82, 146); ctx.lineTo(110, 146);
      ctx.lineTo(132, 208); ctx.lineTo(60, 208);
      ctx.closePath();
      var flaskCol = eqRatio < 0.995 ? 'rgba(226,232,240,0.45)' : (eqRatio <= 1.03 ? 'rgba(244,114,182,0.55)' : 'rgba(147,51,234,0.68)');
      ctx.fillStyle = flaskCol; ctx.fill();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.stroke();

      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText(eqRatio < 0.995 ? 'Colorless' : (eqRatio <= 1.03 ? 'Pale Pink (Endpoint!)' : 'Excess Purple'), 48, 228);

      // Right: Potential / Endpoint Curve (V vs E_cell)
      var gx = 200, gy = 26, gw = 370, gh = 175;
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.font = '11px sans-serif';
      ctx.fillText('E (V)', gx - 34, gy + 12);
      ctx.fillText('V(KMnO4) mL', gx + gw - 78, gy + gh + 18);

      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (var i = 0; i <= 180; i++) {
        var v = (i / 180) * 45;
        var E = v < Veq - 0.15 ? 0.77 + 0.059 * Math.log10(Math.max(0.02, v / Math.max(0.1, Veq - v)))
              : (v <= Veq + 0.15 ? 1.14 : 1.51 + 0.012 * Math.log10(Math.max(0.02, v - Veq)));
        var px = gx + (v / 45) * gw;
        var py = gy + gh - Math.min(1, Math.max(0, (E - 0.55) / 1.15)) * gh;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Equivalence dashed line
      var eqX = gx + Math.min(1, Veq / 45) * gw;
      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(eqX, gy); ctx.lineTo(eqX, gy + gh); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#be185d'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText('Veq = ' + Veq.toFixed(1) + ' mL', Math.min(gx + gw - 85, eqX + 4), gy + 18);

      // Current point
      var curE = V1 < Veq - 0.15 ? 0.77 + 0.059 * Math.log10(Math.max(0.02, V1 / Math.max(0.1, Veq - V1)))
               : (V1 <= Veq + 0.15 ? 1.14 : 1.51 + 0.012 * Math.log10(Math.max(0.02, V1 - Veq)));
      var cx = gx + (V1 / 45) * gw;
      var cy = gy + gh - Math.min(1, Math.max(0, (curE - 0.55) / 1.15)) * gh;
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 2 * Math.PI); ctx.fill();

      rd.innerHTML = '<span><b>Eq. Ratio:</b> ' + (5 * M1 * V1).toFixed(2) + ' / ' + (n2 * M2 * V2).toFixed(2) + ' meq</span>' +
        '<span><b>V_eq:</b> ' + Veq.toFixed(2) + ' mL</span>' +
        '<span><b>Status:</b> ' + (eqRatio < 0.995 ? 'Before Equivalence' : (eqRatio <= 1.03 ? 'Endpoint Reached (Pale Pink)' : 'Excess KMnO₄')) + '</span>';
    }
    anaSel.oninput = draw; mIn.oninput = draw; vIn.oninput = draw; draw();
  }


  // CLASS 12 MATH CH 1: One-One / Onto Horizontal Line Test & Inverse Reflection (y = x)
  function renderRelFunc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="210" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="display:flex;align-items:center;gap:6px"><span>' + (isHi() ? 'फलन' : 'Function') + ':</span>' +
            '<select data-fn style="padding:4px 8px;border:1px solid #cbd5e1;border-radius:6px;font:600 12px system-ui">' +
              '<option value="cubic">f(x) = x³ + a·x</option>' +
              '<option value="quad">f(x) = x² (R → R)</option>' +
              '<option value="exp">f(x) = eˣ (Bijective R → R⁺)</option>' +
            '</select></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="-2.5" max="2" step="0.25" value="-1.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>y = k:</span><input data-k type="range" min="-2.5" max="2.5" step="0.1" value="0.5" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var mode = q('[data-fn]').value;
      var a = parseFloat(q('[data-a]').value), k = parseFloat(q('[data-k]').value);
      var f = function (x) {
        if (mode === 'cubic') return x * x * x + a * x;
        if (mode === 'quad') return x * x;
        return Math.exp(x);
      };
      var isOneOne = (mode === 'exp') || (mode === 'cubic' && a >= 0);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = w / 2, oy = h / 2 + 10, sc = 38;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(20, oy); g.lineTo(w - 20, oy); g.moveTo(ox, 12); g.lineTo(ox, h - 12); g.stroke();
      // y = x mirror line
      g.setLineDash([5, 5]); g.strokeStyle = '#94a3b8'; g.beginPath();
      g.moveTo(ox - 3 * sc, oy + 3 * sc); g.lineTo(ox + 3 * sc, oy - 3 * sc); g.stroke();
      g.setLineDash([]);
      // Horizontal test line y = k
      g.strokeStyle = '#dc2626'; g.lineWidth = 1.6; g.beginPath();
      g.moveTo(20, oy - k * sc); g.lineTo(w - 20, oy - k * sc); g.stroke();
      // Plot f(x) and count intersections with y = k
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.6; g.beginPath();
      var hits = [], prevD = null, started = false;
      for (var i = -240; i <= 240; i++) {
        var x = i / 40, y = f(x), px = ox + x * sc, py = oy - y * sc;
        var d = y - k;
        if (prevD !== null && ((prevD <= 0 && d > 0) || (prevD >= 0 && d < 0))) hits.push(x);
        prevD = d;
        if (py > -30 && py < h + 30) { if (!started) { g.moveTo(px, py); started = true; } else g.lineTo(px, py); } else { started = false; }
      }
      g.stroke();
      // If one-one, plot reflection f⁻¹(x)
      if (isOneOne) {
        g.strokeStyle = '#16a34a'; g.lineWidth = 2.2; g.beginPath();
        var s2 = false;
        for (var j = -240; j <= 240; j++) {
          var xv = j / 40, yv = f(xv), rx = ox + yv * sc, ry = oy - xv * sc;
          if (rx > 10 && rx < w - 10 && ry > 5 && ry < h - 5) { if (!s2) { g.moveTo(rx, ry); s2 = true; } else g.lineTo(rx, ry); } else { s2 = false; }
        }
        g.stroke();
      }
      hits.forEach(function (hx) {
        g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + hx * sc, oy - k * sc, 5, 0, Math.PI * 2); g.fill();
      });
      var tag = isOneOne
        ? '<span style="color:#16a34a">' + (isHi() ? 'एकैकी (One-One) — f⁻¹ मौजूद है' : 'One-One (Injective) — f⁻¹ exists (green)') + '</span>'
        : '<span style="color:#dc2626">' + (isHi() ? 'बहु-एक (Many-One) — ' + hits.length + ' प्रतिच्छेदन' : 'Many-One — y=' + k.toFixed(1) + ' cuts ' + hits.length + ' times') + '</span>';
      q('[data-out]').innerHTML = '<b>a</b> = ' + a.toFixed(2) + ' &nbsp;|&nbsp; <b>y = k</b> = ' + k.toFixed(1) + ' &nbsp;|&nbsp; ' + tag;
    }
    box.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', draw); i.addEventListener('change', draw); });
    draw();
  }

  // CLASS 12 MATH CH 1: Composite Function g(f(x)) & Domain Filter
  function renderCompFunc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>x:</span><input data-x type="range" min="-2.5" max="2.5" step="0.05" value="1.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:200px;display:flex;align-items:center;gap:6px"><span>c (in x²−c):</span><input data-c type="range" min="0" max="2.5" step="0.25" value="1" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value), c = parseFloat(q('[data-c]').value);
      var u = x * x - c, valid = u >= 0, gval = valid ? Math.sqrt(u) : NaN;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = w / 2, oy = h - 38, scX = 85, scY = 36;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(20, oy); g.lineTo(w - 20, oy); g.moveTo(ox, 14); g.lineTo(ox, h - 10); g.stroke();
      // f(x) = x^2 - c (dashed blue)
      g.setLineDash([4, 4]); g.strokeStyle = '#60a5fa'; g.lineWidth = 2; g.beginPath();
      for (var i = -100; i <= 100; i++) {
        var xi = i / 40, yi = xi * xi - c, px = ox + xi * scX, py = oy - yi * scY;
        if (i === -100) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke(); g.setLineDash([]);
      // g(f(x)) = sqrt(x^2 - c) where defined (solid green)
      g.strokeStyle = '#16a34a'; g.lineWidth = 2.8;
      var st = false; g.beginPath();
      for (var j = -100; j <= 100; j++) {
        var xj = j / 40, uj = xj * xj - c;
        if (uj >= 0) {
          var pxj = ox + xj * scX, pyj = oy - Math.sqrt(uj) * scY;
          if (!st) { g.moveTo(pxj, pyj); st = true; } else g.lineTo(pxj, pyj);
        } else { st = false; }
      }
      g.stroke();
      g.fillStyle = valid ? '#16a34a' : '#dc2626';
      g.beginPath(); g.arc(ox + x * scX, oy - (valid ? gval : u) * scY, 6, 0, Math.PI * 2); g.fill();
      q('[data-out]').innerHTML = 'x = ' + x.toFixed(2) + ' → u = f(x) = ' + u.toFixed(2) + ' → g(f(x)) = √u = ' +
        (valid ? '<span style="color:#16a34a">' + gval.toFixed(3) + '</span>' : '<span style="color:#dc2626">' + (isHi() ? 'अपरिभाषित (u < 0 ⇒ प्रांत से बाहर!)' : 'UNDEFINED (u < 0 ⇒ outside domain of g∘f!)') + '</span>');
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }

  // CLASS 12 MATH CH 2: tan⁻¹x + tan⁻¹y Branch Jump Simulator
  function renderItfBranch2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="185" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>x:</span><input data-x type="range" min="-2.5" max="2.5" step="0.1" value="1.5" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>y:</span><input data-y type="range" min="-2.5" max="2.5" step="0.1" value="1.2" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var x = parseFloat(q('[data-x]').value), y = parseFloat(q('[data-y]').value);
      var lhs = Math.atan(x) + Math.atan(y);
      var xy = x * y;
      var raw = Math.abs(1 - xy) < 1e-6 ? (x > 0 ? Math.PI / 2 : -Math.PI / 2) : Math.atan((x + y) / (1 - xy));
      var shift = xy > 1 ? (x > 0 ? '+π' : '−π') : '0';
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      // Draw angle gauge bar from -pi to +pi
      var cx = w / 2, cy = h / 2 + 12, r = 64;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.beginPath(); g.arc(cx - 140, cy, r, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 140, cy); g.lineTo(cx - 140 + r * Math.cos(lhs), cy - r * Math.sin(lhs)); g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 2.2; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(cx - 140, cy); g.lineTo(cx - 140 + r * Math.cos(raw), cy - r * Math.sin(raw)); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#0f172a'; g.font = '700 13px system-ui';
      g.fillText('xy = ' + xy.toFixed(2) + (xy > 1 ? ' > 1 (Branch Jump!)' : ' < 1 (Principal Branch)'), cx - 30, cy - 28);
      g.fillStyle = '#2563eb'; g.fillText('tan⁻¹x + tan⁻¹y = ' + (lhs * 180 / Math.PI).toFixed(1) + '° (' + lhs.toFixed(3) + ' rad)', cx - 30, cy);
      g.fillStyle = '#dc2626'; g.fillText('tan⁻¹((x+y)/(1−xy)) = ' + (raw * 180 / Math.PI).toFixed(1) + '°  |  Correction: ' + shift, cx - 30, cy + 26);
      q('[data-out]').innerHTML = '<b>xy</b> = ' + xy.toFixed(2) + ' &nbsp;|&nbsp; <b>Correction</b>: <span style="color:#dc2626">' + shift + '</span> &nbsp;|&nbsp; LHS = ' + lhs.toFixed(3) + ' rad';
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  function renderMatrixMult2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>Rotation θ (°):</span><input data-th type="range" min="0" max="90" step="5" value="35" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:180px;display:flex;align-items:center;gap:6px"><span>Shear k:</span><input data-k type="range" min="-1" max="1.2" step="0.1" value="0.7" style="flex:1;accent-color:#dc2626"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      var th = parseFloat(q('[data-th]').value) * Math.PI / 180;
      var k = parseFloat(q('[data-k]').value);
      var c = Math.cos(th), s = Math.sin(th);
      // A = [[c, -s], [s, c]], B = [[1, k], [0, 1]]
      var AB = [[c, c * k - s], [s, s * k + c]];
      var BA = [[c + k * s, -s + k * c], [s, c]];
      q('[data-out]').innerHTML =
        '<b>AB ≠ BA:</b> AB = [[' + AB[0][0].toFixed(2) + ', ' + AB[0][1].toFixed(2) + '], [' + AB[1][0].toFixed(2) + ', ' + AB[1][1].toFixed(2) + ']] &nbsp;|&nbsp; ' +
        'BA = [[' + BA[0][0].toFixed(2) + ', ' + BA[0][1].toFixed(2) + '], [' + BA[1][0].toFixed(2) + ', ' + BA[1][1].toFixed(2) + ']]';
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      function drawPoly(ox, oy, M, color, label) {
        var sc = 46;
        var pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(function (p) {
          return [ox + (M[0][0] * p[0] + M[0][1] * p[1]) * sc, oy - (M[1][0] * p[0] + M[1][1] * p[1]) * sc];
        });
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.strokeRect(ox, oy - sc, sc, sc); ctx.setLineDash([]);
        ctx.fillStyle = color === '#2563eb' ? 'rgba(37,99,235,0.22)' : 'rgba(220,38,38,0.22)';
        ctx.strokeStyle = color; ctx.lineWidth = 2.2;
        ctx.beginPath();
        pts.forEach(function (pt, idx) { if (idx === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]); });
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = color; ctx.font = 'bold 12px system-ui';
        ctx.fillText(label, ox - 20, 26);
      }
      drawPoly(160, 145, AB, '#2563eb', hi ? 'AB (पहले Shear, फिर Rotation)' : 'AB (Shear then Rotate)');
      drawPoly(450, 145, BA, '#dc2626', hi ? 'BA (पहले Rotation, फिर Shear)' : 'BA (Rotate then Shear)');
    }
    ['[data-th]', '[data-k]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderCramerSys2D(box) {
    var hi = window.VENU_LANG === 'hi';
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:10px 12px;display:grid;gap:9px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#ffffff;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>a₂:</span><input data-a2 type="range" min="-2" max="4" step="0.5" value="2" style="flex:1;accent-color:#dc2626"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>b₂:</span><input data-b2 type="range" min="-2" max="4" step="0.5" value="1" style="flex:1;accent-color:#059669"></label>' +
          '<label style="flex:1;min-width:150px;display:flex;align-items:center;gap:6px"><span>c₂:</span><input data-c2 type="range" min="-4" max="6" step="0.5" value="4" style="flex:1;accent-color:#7c3aed"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = prepCanvas(box.querySelector('canvas')), q = function (s) { return box.querySelector(s); };
    function draw() {
      // L1: 1*x + 1*y = 2
      var a1 = 1, b1 = 1, c1 = 2;
      var a2 = parseFloat(q('[data-a2]').value), b2 = parseFloat(q('[data-b2]').value), c2 = parseFloat(q('[data-c2]').value);
      var D = a1 * b2 - a2 * b1;
      var Dx = c1 * b2 - c2 * b1;
      var Dy = a1 * c2 - a2 * c1;
      var status = Math.abs(D) > 1e-6
        ? (hi ? 'अद्वितीय हल (Unique): ' : 'Unique Solution: ') + '(' + (Dx / D).toFixed(2) + ', ' + (Dy / D).toFixed(2) + ')'
        : (Math.abs(Dx) < 1e-6 && Math.abs(Dy) < 1e-6
          ? (hi ? 'अनंत हल (संपाती रेखाएँ)' : 'Infinitely Many Solutions (Coincident)')
          : (hi ? 'कोई हल नहीं (समानांतर रेखाएँ)' : 'No Solution (Parallel Lines)'));
      q('[data-out]').innerHTML = '<b>L₁: x+y=2, L₂: ' + a2 + 'x+' + b2 + 'y=' + c2 + '</b> &nbsp;|&nbsp; <b>Δ = ' + D.toFixed(1) + '</b> &nbsp;|&nbsp; <span style="color:#2563eb">' + status + '</span>';
      var ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, 10, 10, w - 20, h - 20, 24);
      var ox = 320, oy = 110, sc = 28;
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(40, oy); ctx.lineTo(w - 40, oy); ctx.moveTo(ox, 15); ctx.lineTo(ox, h - 15); ctx.stroke();
      function drawLine(a, b, c, color) {
        if (Math.abs(a) < 1e-6 && Math.abs(b) < 1e-6) return;
        ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.beginPath();
        if (Math.abs(b) > 1e-6) {
          var xL = -9, yL = (c - a * xL) / b, xR = 9, yR = (c - a * xR) / b;
          ctx.moveTo(ox + xL * sc, oy - yL * sc); ctx.lineTo(ox + xR * sc, oy - yR * sc);
        } else {
          var xv = c / a;
          ctx.moveTo(ox + xv * sc, 15); ctx.lineTo(ox + xv * sc, h - 15);
        }
        ctx.stroke();
      }
      drawLine(a1, b1, c1, '#2563eb');
      drawLine(a2, b2, c2, '#dc2626');
      if (Math.abs(D) > 1e-6) {
        var xi = Dx / D, yi = Dy / D;
        ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.arc(ox + xi * sc, oy - yi * sc, 5.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ['[data-a2]', '[data-b2]', '[data-c2]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }


  // CLASS 12 MATH BATCH 3: Continuity, Limits & Differentiability (Corner/Cusp/Jump/Hole)
  function renderContinuityLimit2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>Case:</span><select data-mode style="flex:1;padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px"><option value="hole">Removable Hole (x²-1)/(x-1)</option><option value="jump">Jump Discontinuity sgn(x)</option><option value="corner">Corner |x| (Cont, Not Diff)</option><option value="cusp">Cusp x^(2/3) (Vert Tangent)</option></select></label>' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>Probe x:</span><input data-x type="range" min="-2" max="2" step="0.05" value="0.5" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var mode = q('[data-mode]').value, xp = parseFloat(q('[data-x]').value);
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 115, scX = 100, scY = 38;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(30, oy); g.lineTo(w - 30, oy); g.moveTo(ox, 15); g.lineTo(ox, h - 15); g.stroke();
      function fn(x) {
        if (mode === 'hole') return x + 1;
        if (mode === 'jump') return x >= 0 ? 1 : -1;
        if (mode === 'corner') return Math.abs(x);
        return Math.pow(Math.abs(x), 2 / 3);
      }
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.6;
      if (mode === 'jump') {
        g.beginPath(); g.moveTo(ox - 2.4 * scX, oy + 1 * scY); g.lineTo(ox, oy + 1 * scY); g.stroke();
        g.beginPath(); g.moveTo(ox, oy - 1 * scY); g.lineTo(ox + 2.4 * scX, oy - 1 * scY); g.stroke();
        g.fillStyle = '#fff'; g.strokeStyle = '#dc2626'; g.lineWidth = 2.2;
        g.beginPath(); g.arc(ox, oy + 1 * scY, 5, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#16a34a'; g.beginPath(); g.arc(ox, oy - 1 * scY, 5, 0, Math.PI * 2); g.fill();
      } else {
        g.beginPath();
        for (var i = -240; i <= 240; i += 4) {
          var xi = i / 100, yi = fn(xi);
          var px = ox + xi * scX, py = oy - yi * scY;
          if (i === -240) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
        if (mode === 'hole') {
          g.fillStyle = '#fff'; g.strokeStyle = '#dc2626'; g.lineWidth = 2.2;
          g.beginPath(); g.arc(ox + 1 * scX, oy - 2 * scY, 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + 1 * scX, oy - 0.5 * scY, 4.5, 0, Math.PI * 2); g.fill();
        } else {
          g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox, oy, 5, 0, Math.PI * 2); g.fill();
        }
      }
      var yp = fn(xp);
      g.fillStyle = '#16a34a'; g.beginPath(); g.arc(ox + xp * scX, oy - yp * scY, 5.5, 0, Math.PI * 2); g.fill();
      var msg = mode === 'hole' ? 'At x=1: LHL = RHL = 2 ≠ f(1) (Removable Hole)' :
                mode === 'jump' ? 'At x=0: LHL = -1 ≠ RHL = +1 (Jump Discontinuity)' :
                mode === 'corner' ? 'At x=0: Continuous, LHD = -1 ≠ RHD = +1 (Corner)' :
                'At x=0: Continuous, LHD = -∞, RHD = +∞ (Cusp / Vertical Tangent)';
      q('[data-out]').innerHTML = '<b>x = ' + xp.toFixed(2) + '</b>, f(x) = ' + yp.toFixed(2) + ' &nbsp;|&nbsp; <span style="color:#2563eb">' + msg + '</span>';
    }
    box.querySelectorAll('input,select').forEach(function (el) { el.addEventListener('input', draw); el.addEventListener('change', draw); });
    draw();
  }

  // CLASS 12 MATH BATCH 3: Rolle's / Lagrange MVT & Tangent-Normal Visualizer
  function renderMvtExtrema2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="190" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>a:</span><input data-a type="range" min="-2" max="0.2" step="0.1" value="-1.5" style="flex:1;accent-color:#16a34a"></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>b:</span><input data-b type="range" min="0.5" max="2" step="0.1" value="1.5" style="flex:1;accent-color:#2563eb"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function f(x) { return x * x * x - 3 * x; }
    function df(x) { return 3 * x * x - 3; }
    function draw() {
      var a = parseFloat(q('[data-a]').value), b = parseFloat(q('[data-b]').value);
      var fa = f(a), fb = f(b), msec = (fb - fa) / (b - a);
      var c2 = (msec + 3) / 3;
      var c = c2 >= 0 ? Math.sqrt(c2) : 0;
      if (c <= a || c >= b) c = -Math.sqrt(Math.max(0, c2));
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = 320, oy = 95, scX = 110, scY = 24;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(30, oy); g.lineTo(w - 30, oy); g.moveTo(ox, 15); g.lineTo(ox, h - 15); g.stroke();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.5; g.beginPath();
      for (var i = -21; i <= 21; i++) {
        var xi = i / 10, yi = f(xi), px = ox + xi * scX, py = oy - yi * scY;
        if (i === -21) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
      g.strokeStyle = '#f59e0b'; g.lineWidth = 2; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(ox + a * scX, oy - fa * scY); g.lineTo(ox + b * scX, oy - fb * scY); g.stroke();
      g.setLineDash([]);
      var fc = f(c);
      g.strokeStyle = '#16a34a'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(ox + (c - 0.7) * scX, oy - (fc - msec * 0.7) * scY); g.lineTo(ox + (c + 0.7) * scX, oy - (fc + msec * 0.7) * scY); g.stroke();
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + c * scX, oy - fc * scY, 5.5, 0, Math.PI * 2); g.fill();
      q('[data-out]').innerHTML = '<b>Secant slope:</b> ' + msec.toFixed(2) + ' &nbsp;|&nbsp; <b>LMVT point c:</b> <span style="color:#16a34a">' + c.toFixed(2) + '</span> (f\'(c) = ' + df(c).toFixed(2) + ')';
    }
    box.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
    draw();
  }


  // CLASS 12 MATH BATCH 4: Riemann Sum, FTC & King's Property Simulator
  function renderRiemannFtc2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="200" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:165px;display:flex;align-items:center;gap:6px"><span>f(x):</span><select data-fn style="flex:1;padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px"><option value="sin">sin(x) [0, π]</option><option value="quad">x² [0, 2]</option><option value="lorentz">1/(1+x²) [0, 2]</option><option value="king">√x / (√x + √(2−x)) [0, 2]</option></select></label>' +
          '<label style="flex:1;min-width:145px;display:flex;align-items:center;gap:6px"><span>n rects:</span><input data-n type="range" min="2" max="50" step="1" value="10" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:145px;display:flex;align-items:center;gap:6px"><span>Upper b:</span><input data-frac type="range" min="0.2" max="1" step="0.05" value="1" style="flex:1;accent-color:#059669"></label>' +
          '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input data-king type="checkbox"><span>King f(a+b−x)</span></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var kind = q('[data-fn]').value, n = parseInt(q('[data-n]').value, 10);
      var frac = parseFloat(q('[data-frac]').value), king = q('[data-king]').checked;
      var a = 0, bMax = kind === 'sin' ? Math.PI : 2, b = a + (bMax - a) * frac;
      function fRaw(x) {
        if (kind === 'sin') return Math.sin(x);
        if (kind === 'quad') return x * x;
        if (kind === 'lorentz') return 1 / (1 + x * x);
        var sx = Math.sqrt(Math.max(0, x)), s2 = Math.sqrt(Math.max(0, 2 - x));
        return (sx + s2) > 1e-6 ? sx / (sx + s2) : 0;
      }
      function f(x) { return king ? fRaw(a + b - x) : fRaw(x); }
      var yMax = kind === 'quad' ? 4.2 : 1.3;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var padL = 48, padR = 24, padT = 18, padB = 28;
      var pw = w - padL - padR, ph = h - padT - padB;
      var toX = function (x) { return padL + (x / bMax) * pw; };
      var toY = function (y) { return padT + ph - (y / yMax) * ph; };
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(padL, toY(0)); g.lineTo(w - padR, toY(0)); g.moveTo(padL, padT); g.lineTo(padL, toY(0)); g.stroke();
      var dx = (b - a) / n, rSum = 0;
      for (var i = 0; i < n; i++) {
        var xm = a + (i + 0.5) * dx, ym = f(xm);
        rSum += ym * dx;
        var x0 = toX(a + i * dx), x1 = toX(a + (i + 1) * dx), y0 = toY(0), y1 = toY(ym);
        g.fillStyle = king ? 'rgba(16,185,129,0.28)' : 'rgba(37,99,235,0.24)';
        g.strokeStyle = king ? '#059669' : '#2563eb';
        g.lineWidth = 1;
        g.fillRect(x0, Math.min(y0, y1), Math.max(1, x1 - x0), Math.abs(y0 - y1));
        g.strokeRect(x0, Math.min(y0, y1), Math.max(1, x1 - x0), Math.abs(y0 - y1));
      }
      g.strokeStyle = '#dc2626'; g.lineWidth = 2.4; g.beginPath();
      for (var s = 0; s <= 160; s++) {
        var xx = (s / 160) * bMax, yy = f(xx);
        if (s === 0) g.moveTo(toX(xx), toY(yy)); else g.lineTo(toX(xx), toY(yy));
      }
      g.stroke();
      var exact = 0, M = 200, hh = (b - a) / M;
      for (var k = 0; k < M; k++) exact += f(a + (k + 0.5) * hh) * hh;
      q('[data-out]').textContent = 'n = ' + n + ' | [a, b] = [0, ' + b.toFixed(2) + '] | Midpoint Riemann Sum = ' + rSum.toFixed(4) + ' | Exact Integral = ' + exact.toFixed(4) + (king ? ' (King reflected f(a+b−x) = same area!)' : '');
    }
    ['[data-fn]', '[data-n]', '[data-frac]', '[data-king]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  // CLASS 12 MATH BATCH 4: Area Between Two Curves (Vertical dx vs Horizontal dy Strip)
  function renderAreaBetweenCurves2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:170px;display:flex;align-items:center;gap:6px"><span>Curves:</span><select data-pair style="flex:1;padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px"><option value="parabola">y² = 4ax &amp; x² = 4ay</option><option value="sqrt">y = x² &amp; y = √(ax)</option><option value="trig">y = sin(x) &amp; y = cos(x)</option></select></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Param a:</span><input data-a type="range" min="0.5" max="2" step="0.1" value="1" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Strip pos:</span><input data-pos type="range" min="0.1" max="0.9" step="0.02" value="0.45" style="flex:1;accent-color:#d97706"></label>' +
          '<label style="display:flex;align-items:center;gap:6px"><span>Strip:</span><select data-strip style="padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px"><option value="dx">Vertical (dx)</option><option value="dy">Horizontal (dy)</option></select></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var pair = q('[data-pair]').value, a = parseFloat(q('[data-a]').value);
      var pos = parseFloat(q('[data-pos]').value), strip = q('[data-strip]').value;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var xMax = pair === 'trig' ? 1.8 : 4.2 * a, yMax = pair === 'trig' ? 1.2 : 4.2 * a;
      if (pair === 'sqrt') { xMax = 1.4 * Math.pow(a, 1/3); yMax = 1.4 * Math.pow(a, 2/3); }
      var padL = 44, padR = 24, padT = 18, padB = 26, pw = w - padL - padR, ph = h - padT - padB;
      var toX = function (x) { return padL + (x / xMax) * pw; };
      var toY = function (y) { return padT + ph - (y / yMax) * ph; };
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(padL, toY(0)); g.lineTo(w - padR, toY(0)); g.moveTo(padL, padT); g.lineTo(padL, toY(0)); g.stroke();
      var xEnd = pair === 'parabola' ? 4 * a : (pair === 'sqrt' ? Math.pow(a, 1/3) : Math.PI / 4);
      var xStart = pair === 'trig' ? 0 : 0;
      function upper(x) {
        if (pair === 'parabola') return 2 * Math.sqrt(Math.max(0, a * x));
        if (pair === 'sqrt') return Math.sqrt(Math.max(0, a * x));
        return Math.cos(x);
      }
      function lower(x) {
        if (pair === 'parabola') return (x * x) / (4 * a);
        if (pair === 'sqrt') return x * x;
        return Math.sin(x);
      }
      g.fillStyle = 'rgba(37,99,235,0.16)'; g.beginPath();
      for (var i = 0; i <= 100; i++) {
        var x = xStart + (i / 100) * (xEnd - xStart);
        if (i === 0) g.moveTo(toX(x), toY(upper(x))); else g.lineTo(toX(x), toY(upper(x)));
      }
      for (var j = 100; j >= 0; j--) {
        var x2 = xStart + (j / 100) * (xEnd - xStart);
        g.lineTo(toX(x2), toY(lower(x2)));
      }
      g.closePath(); g.fill();
      g.strokeStyle = '#2563eb'; g.lineWidth = 2.2; g.beginPath();
      for (var k = 0; k <= 120; k++) {
        var xk = (k / 120) * xMax * 0.95;
        if (k === 0) g.moveTo(toX(xk), toY(upper(xk))); else g.lineTo(toX(xk), toY(upper(xk)));
      }
      g.stroke();
      g.strokeStyle = '#dc2626'; g.lineWidth = 2.2; g.beginPath();
      for (var m = 0; m <= 120; m++) {
        var xm = (m / 120) * xMax * 0.95;
        if (m === 0) g.moveTo(toX(xm), toY(lower(xm))); else g.lineTo(toX(xm), toY(lower(xm)));
      }
      g.stroke();
      if (strip === 'dx') {
        var xs = xStart + pos * (xEnd - xStart);
        g.fillStyle = 'rgba(245,158,11,0.55)'; g.strokeStyle = '#d97706'; g.lineWidth = 1.5;
        g.fillRect(toX(xs) - 4, toY(upper(xs)), 8, toY(lower(xs)) - toY(upper(xs)));
        g.strokeRect(toX(xs) - 4, toY(upper(xs)), 8, toY(lower(xs)) - toY(upper(xs)));
      } else {
        var yMaxReg = pair === 'trig' ? 1 : (pair === 'parabola' ? 4 * a : Math.pow(a, 2/3));
        var ys = pos * yMaxReg;
        var xL = pair === 'parabola' ? (ys * ys) / (4 * a) : (pair === 'sqrt' ? (ys * ys) / a : (ys <= Math.SQRT1_2 ? 0 : Math.asin(Math.min(1, ys))));
        var xR = pair === 'parabola' ? 2 * Math.sqrt(a * ys) : (pair === 'sqrt' ? Math.sqrt(ys) : (ys <= Math.SQRT1_2 ? Math.acos(Math.max(0, ys)) : Math.acos(Math.max(0, ys))));
        if (pair === 'trig' && ys <= Math.SQRT1_2) { xL = 0; xR = Math.asin(ys); }
        g.fillStyle = 'rgba(245,158,11,0.55)'; g.strokeStyle = '#d97706'; g.lineWidth = 1.5;
        g.fillRect(toX(xL), toY(ys) - 4, Math.max(2, toX(xR) - toX(xL)), 8);
        g.strokeRect(toX(xL), toY(ys) - 4, Math.max(2, toX(xR) - toX(xL)), 8);
      }
      var area = pair === 'parabola' ? (16 / 3) * a * a : (pair === 'sqrt' ? a / 3 : Math.SQRT2 - 1);
      q('[data-out]').textContent = 'Exact Bounded Area = ' + area.toFixed(4) + (pair === 'parabola' ? ' (= 16a²/3)' : (pair === 'sqrt' ? ' (= a/3)' : ' (= √2 − 1)')) + ' | Mode: ' + (strip === 'dx' ? 'Vertical Strip (Upper − Lower) dx' : 'Horizontal Strip (Right − Left) dy');
    }
    ['[data-pair]', '[data-a]', '[data-pos]', '[data-strip]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  // CLASS 12 MATH BATCH 4: Differential Equations Slope Field & Particular Solution Explorer
  function renderDeSlopeField2D(box) {
    box.innerHTML =
      '<div style="border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;padding:12px 14px;display:grid;gap:10px">' +
        '<canvas width="640" height="205" style="width:100%;height:auto;display:block;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;font:600 12.5px system-ui">' +
          '<label style="flex:1;min-width:185px;display:flex;align-items:center;gap:6px"><span>ODE:</span><select data-ode style="flex:1;padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px"><option value="linear">Linear: dy/dx + y = x</option><option value="sep">Separable: dy/dx = −x / (k·y)</option><option value="homog">Homogeneous: dy/dx = (x²+y²)/(2xy)</option><option value="logistic">Logistic: dy/dx = k·y(1 − y/2.5)</option></select></label>' +
          '<label style="flex:1;min-width:140px;display:flex;align-items:center;gap:6px"><span>Initial y(0):</span><input data-y0 type="range" min="-2.2" max="2.2" step="0.1" value="1.2" style="flex:1;accent-color:#2563eb"></label>' +
          '<label style="flex:1;min-width:130px;display:flex;align-items:center;gap:6px"><span>Param k:</span><input data-k type="range" min="0.4" max="2.0" step="0.1" value="1.0" style="flex:1;accent-color:#059669"></label>' +
        '</div>' +
        '<div data-out style="font:700 12.5px system-ui;color:#0f172a"></div>' +
      '</div>';
    var cv = box.querySelector('canvas'), q = function (s) { return box.querySelector(s); };
    function draw() {
      var ode = q('[data-ode]').value, y0 = parseFloat(q('[data-y0]').value), k = parseFloat(q('[data-k]').value);
      if (ode === 'homog' && Math.abs(y0) < 0.25) y0 = 0.6;
      var g = cv.getContext('2d'), w = cv.width, h = cv.height;
      g.clearRect(0, 0, w, h);
      var ox = w / 2, oy = h / 2, scX = 75, scY = 32;
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(20, oy); g.lineTo(w - 20, oy); g.moveTo(ox, 12); g.lineTo(ox, h - 12); g.stroke();
      function slope(x, y) {
        if (ode === 'linear') return x - y;
        if (ode === 'sep') return Math.abs(y) < 0.08 ? 0 : -x / (k * y);
        if (ode === 'homog') return (Math.abs(x * y) < 0.04) ? 0 : (x * x + y * y) / (2 * x * y);
        return k * y * (1 - y / 2.5);
      }
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.2;
      for (var gx = -3.6; gx <= 3.6; gx += 0.45) {
        for (var gy = -2.6; gy <= 2.6; gy += 0.45) {
          var m = slope(gx, gy), ang = Math.atan(m), L = 8;
          var px = ox + gx * scX, py = oy - gy * scY;
          g.beginPath(); g.moveTo(px - L * Math.cos(ang), py + L * Math.sin(ang)); g.lineTo(px + L * Math.cos(ang), py - L * Math.sin(ang)); g.stroke();
        }
      }
      function trace(dir) {
        g.strokeStyle = '#2563eb'; g.lineWidth = 2.6; g.beginPath();
        var x = ode === 'homog' ? 0.4 : 0, y = y0, dt = 0.03 * dir;
        g.moveTo(ox + x * scX, oy - y * scY);
        for (var i = 0; i < 130; i++) {
          var k1 = slope(x, y), k2 = slope(x + 0.5 * dt, y + 0.5 * dt * k1);
          var k3 = slope(x + 0.5 * dt, y + 0.5 * dt * k2), k4 = slope(x + dt, y + dt * k3);
          var dy = (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
          if (!isFinite(dy) || Math.abs(dy) > 1.2) break;
          x += dt; y += dy;
          if (Math.abs(x) > 3.9 || Math.abs(y) > 3.1) break;
          g.lineTo(ox + x * scX, oy - y * scY);
        }
        g.stroke();
      }
      trace(1); trace(-1);
      var sx0 = ode === 'homog' ? 0.4 : 0;
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(ox + sx0 * scX, oy - y0 * scY, 5.5, 0, Math.PI * 2); g.fill();
      var desc = ode === 'linear' ? 'IF = e^x | Solution: y = x − 1 + C·e^(−x)' : (ode === 'sep' ? 'Separable Ellipse/Circle: x² + k·y² = C' : (ode === 'homog' ? 'Homogeneous y=vx: x² − y² = C·x' : 'Logistic Growth with carrying capacity L = 2.5'));
      q('[data-out]').textContent = desc + ' | Initial point (' + sx0.toFixed(1) + ', ' + y0.toFixed(1) + ')';
    }
    ['[data-ode]', '[data-y0]', '[data-k]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }


  function renderVecDotCross2D(box) {
    var ui = makeUI(box, 'Vector Dot, Projection & Cross Area', 'सदिश अदिश/सदिश गुणनफल व प्रक्षेप',
      '<label>|a|: <input type="range" min="1" max="5" step="0.5" value="3.5" data-a><span data-va>3.5</span></label>' +
      '<label>|b|: <input type="range" min="1" max="5" step="0.5" value="3.0" data-b><span data-vb>3.0</span></label>' +
      '<label>θ (°): <input type="range" min="0" max="180" step="5" value="45" data-th><span data-vth>45°</span></label>');
    var q = function (s) { return ui.querySelector(s); };
    var cvs = q('canvas'), g = prepCanvas(cvs), W = 520, H = 260;
    function draw() {
      var a = +q('[data-a]').value, b = +q('[data-b]').value, th = +q('[data-th]').value;
      q('[data-va]').textContent = a.toFixed(1);
      q('[data-vb]').textContent = b.toFixed(1);
      q('[data-vth]').textContent = th + '°';
      var rad = th * Math.PI / 180, sc = 42, ox = 95, oy = 195;
      g.clearRect(0, 0, W, H);
      g.strokeStyle = '#e2e8f0'; g.lineWidth = 1;
      for (var x = 35; x < W; x += 35) { g.beginPath(); g.moveTo(x, 12); g.lineTo(x, H - 12); g.stroke(); }
      for (var y = 20; y < H; y += 35) { g.beginPath(); g.moveTo(12, y); g.lineTo(W - 12, y); g.stroke(); }
      var ax = a * sc, ay = 0, bx = b * sc * Math.cos(rad), by = -b * sc * Math.sin(rad);
      g.fillStyle = 'rgba(139,92,246,0.16)';
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + ax, oy + ay); g.lineTo(ox + ax + bx, oy + ay + by); g.lineTo(ox + bx, oy + by); g.closePath(); g.fill();
      var proj = b * Math.cos(rad);
      g.strokeStyle = '#16a34a'; g.setLineDash([5, 4]); g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(ox + bx, oy + by); g.lineTo(ox + proj * sc, oy); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#16a34a'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + proj * sc, oy); g.stroke();
      function arrow(x1, y1, x2, y2, col, lbl) {
        g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.6;
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
        var ang = Math.atan2(y2 - y1, x2 - x1);
        g.beginPath(); g.moveTo(x2, y2);
        g.lineTo(x2 - 9 * Math.cos(ang - 0.35), y2 - 9 * Math.sin(ang - 0.35));
        g.lineTo(x2 - 9 * Math.cos(ang + 0.35), y2 - 9 * Math.sin(ang + 0.35));
        g.closePath(); g.fill();
        g.font = 'bold 12px system-ui'; g.fillText(lbl, x2 + 6, y2 - 6);
      }
      arrow(ox, oy, ox + ax, oy + ay, '#2563eb', 'a');
      arrow(ox, oy, ox + bx, oy + by, '#dc2626', 'b');
      var dot = a * b * Math.cos(rad), cross = a * b * Math.sin(rad);
      q('[data-out]').textContent = 'a·b = ' + dot.toFixed(2) + ' | |a×b| (Area) = ' + cross.toFixed(2) + ' | Proj_a(b) = ' + proj.toFixed(2);
    }
    ['[data-a]', '[data-b]', '[data-th]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderLppIsoProfit2D(box) {
    var ui = makeUI(box, 'LPP Feasible Region & Iso-Profit Line', 'LPP सुसंगत क्षेत्र व सम-लाभ रेखा',
      '<label>c₁ (x coeff): <input type="range" min="1" max="8" step="1" value="3" data-c1><span data-vc1>3</span></label>' +
      '<label>c₂ (y coeff): <input type="range" min="1" max="8" step="1" value="2" data-c2><span data-vc2>2</span></label>' +
      '<label>Level Z: <input type="range" min="4" max="36" step="1" value="18" data-z><span data-vz>18</span></label>');
    var q = function (s) { return ui.querySelector(s); };
    var cvs = q('canvas'), g = prepCanvas(cvs), W = 520, H = 260;
    var verts = [[0, 0], [5, 0], [4, 2], [2, 4], [0, 5]];
    function draw() {
      var c1 = +q('[data-c1]').value, c2 = +q('[data-c2]').value, zVal = +q('[data-z]').value;
      q('[data-vc1]').textContent = c1; q('[data-vc2]').textContent = c2; q('[data-vz]').textContent = zVal;
      var ox = 70, oy = 220, sc = 34;
      g.clearRect(0, 0, W, H);
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(ox, 16); g.lineTo(ox, oy + 12); g.moveTo(ox - 12, oy); g.lineTo(W - 20, oy); g.stroke();
      g.fillStyle = 'rgba(37,99,235,0.16)'; g.strokeStyle = '#2563eb'; g.lineWidth = 2;
      g.beginPath();
      verts.forEach(function (v, idx) {
        var px = ox + v[0] * sc, py = oy - v[1] * sc;
        if (idx === 0) g.moveTo(px, py); else g.lineTo(px, py);
      });
      g.closePath(); g.fill(); g.stroke();
      var bestV = verts[0], bestZ = -1;
      verts.forEach(function (v) {
        var val = c1 * v[0] + c2 * v[1];
        if (val > bestZ) { bestZ = val; bestV = v; }
      });
      verts.forEach(function (v) {
        var px = ox + v[0] * sc, py = oy - v[1] * sc;
        var isBest = (v[0] === bestV[0] && v[1] === bestV[1]);
        g.fillStyle = isBest ? '#dc2626' : '#1e40af';
        g.beginPath(); g.arc(px, py, isBest ? 6 : 4, 0, Math.PI * 2); g.fill();
        g.font = '11px system-ui'; g.fillText('(' + v[0] + ',' + v[1] + ')', px + 6, py - 5);
      });
      var xInt = zVal / c1, yInt = zVal / c2;
      g.strokeStyle = '#16a34a'; g.setLineDash([6, 4]); g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(ox + xInt * sc, oy); g.lineTo(ox, oy - yInt * sc); g.stroke(); g.setLineDash([]);
      q('[data-out]').textContent = 'Z = ' + c1 + 'x + ' + c2 + 'y | Optimal Vertex: (' + bestV[0] + ', ' + bestV[1] + ') ⇒ Z_max = ' + bestZ;
    }
    ['[data-c1]', '[data-c2]', '[data-z]'].forEach(function (s) { q(s).addEventListener('input', draw); });
    draw();
  }

  function renderProbDist2D(box) {
    var ui = makeUI(box, 'Poisson & Normal Distribution Explorer', 'पॉइसन व प्रसामान्य (Normal) बंटन',
      '<label>Mode: <select data-mode><option value="poisson">Poisson (λ)</option><option value="normal">Normal N(μ, σ²)</option></select></label>' +
      '<label>λ / μ: <input type="range" min="1" max="8" step="0.5" value="3.5" data-m><span data-vm>3.5</span></label>' +
      '<label>σ (Normal): <input type="range" min="0.6" max="2.5" step="0.1" value="1.2" data-s><span data-vs>1.2</span></label>');
    var q = function (s) { return ui.querySelector(s); };
    var cvs = q('canvas'), g = prepCanvas(cvs), W = 520, H = 260;
    function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
    function draw() {
      var mode = q('[data-mode]').value, m = +q('[data-m]').value, s = +q('[data-s]').value;
      q('[data-vm]').textContent = m.toFixed(1); q('[data-vs]').textContent = s.toFixed(1);
      g.clearRect(0, 0, W, H);
      var ox = 48, oy = 218, pw = W - 80, ph = 180;
      g.strokeStyle = '#94a3b8'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(ox, 20); g.lineTo(ox, oy); g.lineTo(ox + pw, oy); g.stroke();
      if (mode === 'poisson') {
        var maxK = 14, bw = pw / (maxK + 1) - 4;
        for (var k = 0; k <= maxK; k++) {
          var p = Math.exp(-m) * Math.pow(m, k) / fact(k);
          var bh = Math.min(ph, p * 380);
          var bx = ox + 8 + k * (bw + 4);
          g.fillStyle = '#2563eb'; g.fillRect(bx, oy - bh, bw, bh);
          g.fillStyle = '#334155'; g.font = '10px system-ui'; g.fillText(k, bx + bw * 0.25, oy + 14);
        }
        q('[data-out]').textContent = 'Poisson(λ=' + m.toFixed(1) + ') ⇒ Mean = ' + m.toFixed(1) + ', Variance = ' + m.toFixed(1) + ', P(X=0) = ' + Math.exp(-m).toFixed(4);
      } else {
        g.strokeStyle = '#dc2626'; g.lineWidth = 2.6; g.beginPath();
        for (var i = 0; i <= 160; i++) {
          var x = (i / 160) * 12;
          var pdf = (1 / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - m) / s, 2));
          var px = ox + (x / 12) * pw, py = oy - Math.min(ph, pdf * 240);
          if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.stroke();
        var mx = ox + (m / 12) * pw;
        g.strokeStyle = '#16a34a'; g.setLineDash([4, 4]);
        g.beginPath(); g.moveTo(mx, 28); g.lineTo(mx, oy); g.stroke(); g.setLineDash([]);
        q('[data-out]').textContent = 'Normal N(μ=' + m.toFixed(1) + ', σ=' + s.toFixed(1) + ') ⇒ 68.27% within [' + (m - s).toFixed(1) + ', ' + (m + s).toFixed(1) + ']';
      }
    }
    ['[data-mode]', '[data-m]', '[data-s]'].forEach(function (sel) { q(sel).addEventListener('input', draw); });
    draw();
  }

  var RENDERERS = {
    mo_diagram_2d: renderMoDiagram2D,
    eq_buffer_2d: renderEqBuffer2D,
    organic_rxn_2d: renderOrganicRxn2D,
    inorganic_trend_2d: renderInorganicTrend2D,
    line_2d: renderLine2D,
    geom3d_proj_2d: renderGeom3dProj2D,
    number_geo_2d: renderNumberGeo2D,
    coulomb_2d: renderCoulomb2D,
    capacitor_2d: renderCapacitor2D,
    circuit_2d: renderCircuit2D,
    lorentz_2d: renderLorentz2D,
    emi_ac_2d: renderEmiAc2D,
    optics_2d: renderOptics2D,
    modern_2d: renderModern2D,
    itf_graph_2d: renderItfGraph2D,
    rel_func_2d: renderRelFunc2D,
    comp_func_2d: renderCompFunc2D,
    itf_branch_2d: renderItfBranch2D,
    matrix_det_2d: renderMatrixDet2D,
    matrix_mult_2d: renderMatrixMult2D,
    cramer_sys_2d: renderCramerSys2D,
    diff_aod_2d: renderDiffAod2D,
    integral_area_2d: renderIntegralArea2D,
    lpp_2d: renderLpp2D,
    bayes_2d: renderBayes2D,
    trig_circle_2d: renderTrigCircle2D,
    complex_argand_2d: renderComplexArgand2D,
    conic_2d: renderConic2D,
    limit_deriv_2d: renderLimitDeriv2D,
    mole_calc_2d: renderMoleCalc2D,
    limit_reagent_2d: renderLimitReagent2D,
    conc_2d: renderConc2D,
    math_venn_2d: renderMathVenn2D,
    math_interval_2d: renderMathInterval2D,
    math_trig_unit_2d: renderMathTrigUnit2D,
    math_complex_2d: renderMathComplex2D,
    math_conic_2d: renderMathConic2D,
    math_calc_2d: renderMathCalc2D,
    math_itf_2d: renderMathITF2D,
    math_lpp_2d: renderMathLPP2D,
    raoult_2d: renderRaoult2D,
    nernst_2d: renderNernst2D,
    kinetics_2d: renderKinetics2D,
    dblock_2d: renderDblock2D,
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
    rc_transient_2d: renderRCCircuit2D,
    lorentz_helix_2d: renderLorentzHelix2D,
    hysteresis_2d: renderHysteresis2D,
    emi_lr_2d: renderEmiLr2D,
    lcr_ac_2d: renderLcrAc2D,
    em_wave_2d: renderEmWave2D,
    lens_2d: renderLens2D,
    ydse_2d: renderYdse2D,
    mole_2d: renderMole2D,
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
    num_euclid_2d: renderNumEuclid2D,
    num_lte_crt_2d: renderNumLteCrt2D,
    geom_ceva_menelaus_2d: renderGeomCevaMenelaus2D,
    geom_radical_2d: renderGeomRadical2D,
    geom_euler_2d: renderGeomEuler2D,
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
    rel_motion_1d: renderRelMotion1D,
    wavy_curve_2d: renderWavyCurve2D,
    mod_log_2d: renderModLog2D,
    flux_gauss_2d: renderFluxGauss2D,
    quantum_orb_2d: renderQuantumOrb2D,
    periodic_trends_2d: renderPeriodicTrends2D,
    redox_nfactor_2d: renderRedoxNFactor2D,
    goc_carbocation_2d: renderGocCarbocation2D,
    hydrocarbon_rxn_2d: renderHydrocarbonRxn2D,
    solid_crystal_2d: renderSolidCrystal2D,
    adsorption_2d: renderAdsorption2D,
    ellingham_2d: renderEllingham2D,
    salt_qual_2d: renderSaltQual2D,
    func_map_2d: renderFuncMap2D,
    argand_rot_2d: renderArgandRot2D,
    ineq_wavy_2d: renderIneqWavy2D,
    pnc_count_2d: renderPncCount2D,
    binomial_2d: renderBinomial2D,
    seq_series_2d: renderSeqSeries2D,
    straight_line_2d: renderStraightLine2D,
    conic_2d: renderConic2D,
    geom3d_proj_2d: renderGeom3dProj2D,
    calc_limit_deriv_2d: renderCalcLimitDeriv2D,
    stats_spread_2d: renderStatsSpread2D,
    prob_bayes_2d: renderProbBayes2D,
    mole_stoich_2d: renderMoleStoich2D,
    conc_convert_2d: renderConcConvert2D,
    organic_acidity_2d: renderOrganicAcidity2D,
    biomol_pi_2d: renderBiomolPi2D,
    titration_kmno4_2d: renderTitrationKmno42D,
    continuity_limit_2d: renderContinuityLimit2D,
    mvt_extrema_2d: renderMvtExtrema2D,
    riemann_ftc_2d: renderRiemannFtc2D,
    area_between_curves_2d: renderAreaBetweenCurves2D,
    de_slope_field_2d: renderDeSlopeField2D,
    vec_dot_cross_2d: renderVecDotCross2D,
    lpp_iso_profit_2d: renderLppIsoProfit2D,
    prob_dist_2d: renderProbDist2D
  };

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.i2d[data-i2d]').forEach(function (box) {
      if (box.dataset.i2dInit === '1') return;
      var fn = RENDERERS[box.getAttribute('data-i2d')];
      if (fn) {
        box.dataset.i2dInit = '1';
        fn(box);
        // Upgrade any non-HiDPI canvases in other renderers and trigger one crisp redraw
        var cvs = box.querySelectorAll('canvas');
        var upgraded = false;
        cvs.forEach(function (c) {
          if (c.dataset.venuHidpi !== '1') {
            prepCanvas(c);
            upgraded = true;
          }
        });
        if (upgraded) {
          var firstInp = box.querySelector('input[type="range"], select');
          if (firstInp) {
            firstInp.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }
      }
    });
  }

  var obs = new MutationObserver(function (recs) {
    recs.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  scan(document);
  window.VENU_I2D = { rescan: function () { scan(document); } };
})();
