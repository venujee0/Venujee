// Interactive Mind-Map & Flowchart Engine (Class 11 & 12: Physics, Chemistry, Maths)
// Supports hierarchical concept trees and sequential process/reaction flowcharts with Zoom & Pan.
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  function isHi() {
    return !!(window.VENU_RUNTIME && window.VENU_RUNTIME.lang === 'hi');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function trunc(s, n) {
    s = String(s || '');
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }

  var BRANCH_COLS = [
    { fill: '#dbeafe', stroke: '#2563eb', text: '#1e3a8a' },
    { fill: '#dcfce7', stroke: '#16a34a', text: '#14532d' },
    { fill: '#fef3c7', stroke: '#d97706', text: '#78350f' },
    { fill: '#f3e8ff', stroke: '#7c3aed', text: '#4c1d95' },
    { fill: '#ffe4e6', stroke: '#e11d48', text: '#881337' }
  ];

  function buildMindMapSvg(spec, hi) {
    var title = trunc(hi ? (spec.titleHi || spec.titleEn) : (spec.titleEn || spec.titleHi), 48);
    var mode = spec.mode || 'tree';
    var items = (hi && spec.itemsHi && spec.itemsHi.length) ? spec.itemsHi : (spec.items || []);
    var svgBody = '';

    if (mode === 'flow') {
      // Sequential process / reaction / derivation flowchart (horizontal zig-zag or clean 4-step row)
      var n = Math.min(4, Math.max(2, items.length));
      var boxW = 140, gap = 22;
      var totalW = n * boxW + (n - 1) * gap;
      var startX = (660 - totalW) / 2;
      for (var i = 0; i < n; i++) {
        var it = items[i];
        var label = trunc(typeof it === 'string' ? it : (hi ? (it.hi || it.en) : (it.en || it.hi)), 24);
        var sub = (typeof it === 'object' && it.sub) ? trunc(it.sub, 22) : '';
        var col = BRANCH_COLS[i % BRANCH_COLS.length];
        var bx = startX + i * (boxW + gap), by = 92;
        if (i > 0) {
          var px = bx - gap;
          svgBody += '<line x1="' + px.toFixed(1) + '" y1="126" x2="' + (bx - 5).toFixed(1) + '" y2="126" stroke="#475569" stroke-width="2.2"/>';
          svgBody += '<polygon points="' + bx.toFixed(1) + ',126 ' + (bx - 8).toFixed(1) + ',121 ' + (bx - 8).toFixed(1) + ',131" fill="#475569"/>';
        }
        svgBody += '<rect x="' + bx.toFixed(1) + '" y="' + by + '" width="' + boxW + '" height="68" rx="10" fill="' + col.fill + '" stroke="' + col.stroke + '" stroke-width="2"/>';
        svgBody += '<circle cx="' + (bx + 16).toFixed(1) + '" cy="' + (by + 16) + '" r="9" fill="' + col.stroke + '"/>';
        svgBody += '<text x="' + (bx + 16).toFixed(1) + '" y="' + (by + 20) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">' + (i + 1) + '</text>';
        svgBody += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="' + (by + 39) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col.text + '">' + esc(label) + '</text>';
        if (sub) {
          svgBody += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="' + (by + 56) + '" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">' + esc(sub) + '</text>';
        }
      }
    } else {
      // Hierarchical Concept Tree (Root node -> 3 to 5 branches)
      var rootW = 200, rootH = 44, rx = 230, ry = 32;
      var n = Math.min(4, Math.max(2, items.length));
      var bW = 148, bH = 62, gap = 14;
      var totalW = n * bW + (n - 1) * gap;
      var startX = (660 - totalW) / 2;
      var by = 142;

      for (var j = 0; j < n; j++) {
        var bx = startX + j * (bW + gap);
        var cx = bx + bW / 2;
        var col = BRANCH_COLS[j % BRANCH_COLS.length];
        var it = items[j];
        var label = trunc(typeof it === 'string' ? it : (hi ? (it.hi || it.en) : (it.en || it.hi)), 24);
        var sub = (typeof it === 'object' && it.sub) ? trunc(it.sub, 22) : '';
        svgBody += '<path d="M330 ' + (ry + rootH) + ' C330 112, ' + cx.toFixed(1) + ' 105, ' + cx.toFixed(1) + ' ' + by + '" fill="none" stroke="' + col.stroke + '" stroke-width="2.2"/>';
        svgBody += '<rect x="' + bx.toFixed(1) + '" y="' + by + '" width="' + bW + '" height="' + bH + '" rx="10" fill="' + col.fill + '" stroke="' + col.stroke + '" stroke-width="2"/>';
        svgBody += '<text x="' + cx.toFixed(1) + '" y="' + (by + 27) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col.text + '">' + esc(label) + '</text>';
        if (sub) {
          svgBody += '<text x="' + cx.toFixed(1) + '" y="' + (by + 46) + '" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">' + esc(sub) + '</text>';
        }
      }
      svgBody += '<rect x="' + rx + '" y="' + ry + '" width="' + rootW + '" height="' + rootH + '" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2"/>';
      svgBody += '<text x="330" y="' + (ry + 27) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + esc(trunc(title, 28)) + '</text>';
    }

    return '<svg viewBox="0 0 660 235" style="width:100%;height:auto;display:block" role="img" aria-label="' + esc(title) + '" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="2" y="2" width="656" height="231" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.4"/>'
      + svgBody
      + '</svg>';
  }

  function mountMindMap(box) {
    var raw = box.getAttribute('data-mm-spec');
    if (!raw) return;
    var spec;
    try { spec = JSON.parse(raw); } catch (e) { return; }
    var hi = isHi();
    var title = hi ? (spec.titleHi || spec.titleEn) : (spec.titleEn || spec.titleHi);
    var scale = 1, tx = 0, ty = 0;

    box.innerHTML =
      '<div class="mm-head" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">' +
        '<strong style="font-size:13px;color:#0f172a">' + esc(title) + '</strong>' +
        '<div style="display:flex;align-items:center;gap:4px">' +
          '<button type="button" class="btn sm" data-mm-z="-0.2" aria-label="Zoom out">−</button>' +
          '<button type="button" class="btn sm" data-mm-z="0" aria-label="Reset zoom">100%</button>' +
          '<button type="button" class="btn sm" data-mm-z="0.2" aria-label="Zoom in">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="mm-viewport" style="overflow:hidden;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;cursor:grab;touch-action:none">' +
        '<div class="mm-stage" style="transform-origin:center center;transition:transform 0.08s ease-out">' +
          buildMindMapSvg(spec, hi) +
        '</div>' +
      '</div>';

    var vp = box.querySelector('.mm-viewport');
    var st = box.querySelector('.mm-stage');
    function applyTx() {
      st.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + scale.toFixed(2) + ')';
    }
    box.querySelectorAll('[data-mm-z]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var dz = parseFloat(btn.getAttribute('data-mm-z'));
        if (dz === 0) { scale = 1; tx = 0; ty = 0; }
        else scale = Math.max(0.7, Math.min(2.4, scale + dz));
        applyTx();
      });
    });
    var dragging = false, sx = 0, sy = 0;
    vp.addEventListener('pointerdown', function (e) { dragging = true; sx = e.clientX - tx; sy = e.clientY - ty; vp.style.cursor = 'grabbing'; });
    window.addEventListener('pointerup', function () { dragging = false; vp.style.cursor = 'grab'; });
    vp.addEventListener('pointermove', function (e) { if (!dragging) return; tx = e.clientX - sx; ty = e.clientY - sy; applyTx(); });
    vp.addEventListener('wheel', function (e) {
      e.preventDefault();
      scale = Math.max(0.7, Math.min(2.4, scale + (e.deltaY < 0 ? 0.12 : -0.12)));
      applyTx();
    }, { passive: false });
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.mm-box[data-mm-spec]').forEach(function (box) {
      if (box.dataset.mmInit === '1') return;
      box.dataset.mmInit = '1';
      mountMindMap(box);
    });
  }

  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
    var obs = new MutationObserver(function (recs) {
      recs.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
  scan(document);

  window.VENU_MINDMAP = {
    register: function (key, spec) {
      window.VENU_DG = window.VENU_DG || {};
      var json = JSON.stringify(spec).replace(/'/g, '&#39;');
      window.VENU_DG[key] = function () {
        return '<div class="mm-box" data-mm-spec=\'' + json + '\'></div>';
      };
    },
    rescan: function () { scan(document); }
  };
})();
