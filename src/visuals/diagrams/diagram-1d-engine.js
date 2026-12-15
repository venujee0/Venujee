// Textbook-Quality 1D Scientific SVG Diagram Engine (Class 11 & 12: Physics, Chemistry, Maths)
// Renders crisp, static, proportion-accurate 1D illustrations with clear axes, arrows, units, dimensions, and bilingual labels.
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function trunc(s, n) {
    s = String(s == null ? '' : s).trim();
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }

  function render1D(spec, lang) {
    var hi = lang === 'hi';
    var title = esc(trunc(hi ? (spec.titleHi || spec.titleEn) : (spec.titleEn || spec.titleHi), 64));
    var sub = esc(trunc(hi ? (spec.subHi || spec.subEn || '') : (spec.subEn || spec.subHi || ''), 78));
    var unit = esc(spec.unit || '');
    var kind = spec.kind || 'motion_axis';
    var body = '';

    if (kind === 'motion_axis') {
      var ticks = Array.isArray(spec.ticks) && spec.ticks.length >= 2 ? spec.ticks : [-4, -2, 0, 2, 4, 6];
      var x0 = 56, w = 528, y = 112;
      body += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + w) + '" y2="' + y + '" stroke="#334155" stroke-width="2.6"/>';
      body += '<polygon points="' + (x0 + w + 9) + ',' + y + ' ' + (x0 + w - 4) + ',' + (y - 5) + ' ' + (x0 + w - 4) + ',' + (y + 5) + '" fill="#334155"/>';
      body += '<text x="' + (x0 + w + 13) + '" y="' + (y + 4) + '" font-size="11.5" font-weight="700" fill="#0f172a">' + esc(trunc(spec.axisLabel || '+x', 12)) + (unit ? ' (' + unit + ')' : '') + '</text>';
      ticks.forEach(function (tv, idx) {
        var tx = x0 + 28 + (idx / Math.max(1, ticks.length - 1)) * (w - 56);
        body += '<line x1="' + tx.toFixed(1) + '" y1="' + (y - 7) + '" x2="' + tx.toFixed(1) + '" y2="' + (y + 7) + '" stroke="#475569" stroke-width="1.8"/>';
        body += '<text x="' + tx.toFixed(1) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">' + esc(trunc(tv, 10)) + '</text>';
      });
      var f1 = spec.p1Frac != null ? Math.max(0.05, Math.min(0.9, spec.p1Frac)) : 0.22;
      var f2 = spec.p2Frac != null ? Math.max(0.08, Math.min(0.95, spec.p2Frac)) : 0.78;
      if (Math.abs(f2 - f1) < 0.18) f2 = Math.min(0.95, f1 + 0.35);
      var p1x = x0 + 28 + f1 * (w - 56);
      var p2x = x0 + 28 + f2 * (w - 56);
      body += '<circle cx="' + p1x.toFixed(1) + '" cy="' + y + '" r="7.5" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>';
      body += '<circle cx="' + p2x.toFixed(1) + '" cy="' + y + '" r="7.5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>';
      body += '<path d="M' + p1x.toFixed(1) + ' ' + (y - 25) + 'H' + p2x.toFixed(1) + '" stroke="#0d9488" stroke-width="2.8" fill="none"/>';
      var dir = p2x >= p1x ? -7 : 7;
      body += '<polygon points="' + p2x.toFixed(1) + ',' + (y - 25) + ' ' + (p2x + dir).toFixed(1) + ',' + (y - 30) + ' ' + (p2x + dir).toFixed(1) + ',' + (y - 20) + '" fill="#0d9488"/>';
      body += '<text x="' + ((p1x + p2x) / 2).toFixed(1) + '" y="' + (y - 34) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">' + esc(trunc(hi ? (spec.vecHi || spec.vecEn || 'Δx') : (spec.vecEn || 'Δx'), 32)) + '</text>';
      body += '<text x="' + p1x.toFixed(1) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">' + esc(trunc(hi ? (spec.p1Hi || spec.p1En || 'Initial') : (spec.p1En || 'Initial'), 18)) + '</text>';
      body += '<text x="' + p2x.toFixed(1) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">' + esc(trunc(hi ? (spec.p2Hi || spec.p2En || 'Final') : (spec.p2En || 'Final'), 18)) + '</text>';
      if (spec.noteEn || spec.noteHi) {
        body += '<text x="330" y="172" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn) : (spec.noteEn || spec.noteHi), 68)) + '</text>';
      }
    } else if (kind === 'number_line') {
      var x0 = 55, w = 550, y = 108;
      body += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + w) + '" y2="' + y + '" stroke="#334155" stroke-width="2.4"/>';
      body += '<polygon points="' + x0 + ',' + y + ' ' + (x0 + 9) + ',' + (y - 4.5) + ' ' + (x0 + 9) + ',' + (y + 4.5) + '" fill="#334155"/>';
      body += '<polygon points="' + (x0 + w) + ',' + y + ' ' + (x0 + w - 9) + ',' + (y - 4.5) + ' ' + (x0 + w - 9) + ',' + (y + 4.5) + '" fill="#334155"/>';
      body += '<text x="' + (x0 - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#64748b">−∞</text>';
      body += '<text x="' + (x0 + w + 8) + '" y="' + (y + 4) + '" text-anchor="start" font-size="10.5" font-weight="700" fill="#64748b">+∞</text>';
      var pts = Array.isArray(spec.points) && spec.points.length ? spec.points : [{ f: 0.25, label: 'a', open: true, sign: '+' }, { f: 0.72, label: 'b', open: false, sign: '−' }];
      if (pts.length >= 2) {
        var sIdx = spec.shadeIdx != null ? spec.shadeIdx : 0;
        var sx1 = x0 + 40 + pts[sIdx].f * (w - 80), sx2 = x0 + 40 + pts[Math.min(pts.length - 1, sIdx + 1)].f * (w - 80);
        body += '<line x1="' + sx1.toFixed(1) + '" y1="' + y + '" x2="' + sx2.toFixed(1) + '" y2="' + y + '" stroke="#2563eb" stroke-width="6.5" opacity="0.75"/>';
      }
      pts.forEach(function (pt) {
        var px = x0 + 40 + pt.f * (w - 80);
        body += '<circle cx="' + px.toFixed(1) + '" cy="' + y + '" r="6.5" fill="' + (pt.open ? '#ffffff' : '#2563eb') + '" stroke="#2563eb" stroke-width="2.5"/>';
        body += '<text x="' + px.toFixed(1) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">' + esc(trunc(pt.label, 14)) + '</text>';
        if (pt.sign) {
          body += '<text x="' + (px - 28).toFixed(1) + '" y="' + (y - 16) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (pt.sign === '+' ? '#059669' : '#dc2626') + '">' + esc(pt.sign) + '</text>';
        }
      });
      body += '<text x="330" y="160" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn || '') : (spec.noteEn || ''), 70)) + '</text>';
    } else if (kind === 'energy_ladder') {
      var lvls = Array.isArray(spec.levels) && spec.levels.length >= 2 ? spec.levels : [
        { y: 155, label: 'E₁ (Ground)', col: '#1d4ed8' },
        { y: 120, label: 'E₂ (Excited)', col: '#0284c7' },
        { y: 88, label: 'E₃', col: '#0d9488' },
        { y: 64, label: 'E_∞ = 0', col: '#64748b' }
      ];
      // Vertical energy axis on left
      body += '<line x1="78" y1="162" x2="78" y2="58" stroke="#334155" stroke-width="2"/>';
      body += '<polygon points="78,52 73,62 83,62" fill="#334155"/>';
      body += '<text x="72" y="56" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f172a">' + esc(spec.axisLabel || 'E') + '</text>';
      lvls.forEach(function (lv, idx) {
        var ly = lv.y != null ? lv.y : (156 - idx * Math.floor(92 / Math.max(1, lvls.length - 1)));
        body += '<line x1="105" y1="' + ly + '" x2="395" y2="' + ly + '" stroke="' + (lv.col || '#2563eb') + '" stroke-width="2.6"/>';
        body += '<text x="408" y="' + (ly + 4) + '" font-size="11" font-weight="700" fill="#0f172a">' + esc(trunc(lv.label, 28)) + '</text>';
      });
      var yFrom = lvls[lvls.length - 2].y != null ? lvls[lvls.length - 2].y : (156 - (lvls.length - 2) * Math.floor(92 / Math.max(1, lvls.length - 1)));
      var yTo = lvls[0].y != null ? lvls[0].y : 156;
      var upArrow = !!spec.upward;
      if (upArrow) {
        body += '<line x1="230" y1="' + yTo + '" x2="230" y2="' + (yFrom + 6) + '" stroke="#059669" stroke-width="2.4"/>';
        body += '<polygon points="230,' + yFrom + ' 225,' + (yFrom + 9) + ' 235,' + (yFrom + 9) + '" fill="#059669"/>';
      } else {
        body += '<line x1="230" y1="' + yFrom + '" x2="230" y2="' + (yTo - 6) + '" stroke="#dc2626" stroke-width="2.4"/>';
        body += '<polygon points="230,' + yTo + ' 225,' + (yTo - 9) + ' 235,' + (yTo - 9) + '" fill="#dc2626"/>';
      }
      body += '<text x="242" y="' + ((yFrom + yTo) / 2 + 3) + '" font-size="11" font-weight="700" fill="' + (upArrow ? '#047857' : '#b91c1c') + '">' + esc(trunc(hi ? (spec.transHi || spec.transEn || 'ΔE = hν') : (spec.transEn || 'ΔE = hν'), 24)) + '</text>';
      if (spec.noteEn || spec.noteHi) {
        body += '<text x="330" y="174" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn) : (spec.noteEn || spec.noteHi), 68)) + '</text>';
      }
    } else if (kind === 'scale_strip' || kind === 'spectrum_strip') {
      var bands = Array.isArray(spec.bands) && spec.bands.length >= 2 ? spec.bands : [
        { label: 'Low', col: '#ef4444' },
        { label: 'Mid', col: '#10b981' },
        { label: 'High', col: '#3b82f6' }
      ];
      var sx = 52, sw = 556, bw = sw / bands.length;
      bands.forEach(function (b, idx) {
        var bx = sx + idx * bw;
        var active = spec.activeIdx === idx;
        body += '<rect x="' + bx.toFixed(1) + '" y="84" width="' + (bw - 3).toFixed(1) + '" height="34" rx="5" fill="' + (b.col || '#2563eb') + '" opacity="' + (active ? '1' : '0.84') + '"' + (active ? ' stroke="#0f172a" stroke-width="2.2"' : '') + '/>';
        body += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="105" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">' + esc(trunc(b.label, 14)) + '</text>';
        if (b.sub) {
          body += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="136" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">' + esc(trunc(b.sub, 15)) + '</text>';
        }
        if (active) {
          var mx = bx + bw / 2;
          body += '<polygon points="' + mx.toFixed(1) + ',81 ' + (mx - 6).toFixed(1) + ',71 ' + (mx + 6).toFixed(1) + ',71" fill="#0f172a"/>';
        }
      });
      body += '<line x1="60" y1="150" x2="600" y2="150" stroke="#94a3b8" stroke-width="1.6"/>';
      body += '<polygon points="605,150 596,146 596,154" fill="#94a3b8"/>';
      body += '<text x="330" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn || '') : (spec.noteEn || ''), 70)) + '</text>';
    } else if (kind === 'vector_1d') {
      var cy = 104;
      var rLen = spec.rightLen != null ? Math.max(55, Math.min(200, spec.rightLen)) : 165;
      var lLen = spec.leftLen != null ? Math.max(45, Math.min(180, spec.leftLen)) : 120;
      body += '<line x1="55" y1="' + cy + '" x2="605" y2="' + cy + '" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>';
      body += '<circle cx="300" cy="' + cy + '" r="9" fill="#0f172a"/>';
      body += '<line x1="300" y1="' + cy + '" x2="' + (300 + rLen) + '" y2="' + cy + '" stroke="#2563eb" stroke-width="3.8"/>';
      body += '<polygon points="' + (308 + rLen) + ',' + cy + ' ' + (296 + rLen) + ',' + (cy - 6) + ' ' + (296 + rLen) + ',' + (cy + 6) + '" fill="#2563eb"/>';
      body += '<line x1="300" y1="' + cy + '" x2="' + (300 - lLen) + '" y2="' + cy + '" stroke="#dc2626" stroke-width="3.8"/>';
      body += '<polygon points="' + (292 - lLen) + ',' + cy + ' ' + (304 - lLen) + ',' + (cy - 6) + ' ' + (304 - lLen) + ',' + (cy + 6) + '" fill="#dc2626"/>';
      body += '<text x="' + (300 + rLen / 2) + '" y="' + (cy - 16) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">' + esc(trunc(hi ? (spec.rightHi || spec.rightEn || '+F₁') : (spec.rightEn || '+F₁'), 24)) + '</text>';
      body += '<text x="' + (300 - lLen / 2) + '" y="' + (cy - 16) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">' + esc(trunc(hi ? (spec.leftHi || spec.leftEn || '−F₂') : (spec.leftEn || '−F₂'), 24)) + '</text>';
      body += '<text x="330" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">' + esc(trunc(hi ? (spec.netHi || spec.netEn || 'Net = F₁ − F₂') : (spec.netEn || 'Net = F₁ − F₂'), 58)) + '</text>';
    } else if (kind === 'sequence_chain_1d') {
      var nodes = Array.isArray(spec.nodes) && spec.nodes.length >= 2 ? spec.nodes.slice(0, 5) : [
        { top: '1', label: 'Start', col: '#2563eb' },
        { top: '2', label: 'Process', col: '#0d9488' },
        { top: '3', label: 'Result', col: '#d97706' }
      ];
      var n = nodes.length;
      var boxW = n <= 3 ? 150 : (n === 4 ? 124 : 102);
      var gap = n <= 3 ? 36 : (n === 4 ? 22 : 14);
      var totalW = n * boxW + (n - 1) * gap;
      var startX = (660 - totalW) / 2;
      var by = 82, bh = 54;
      nodes.forEach(function (nd, idx) {
        var bx = startX + idx * (boxW + gap);
        var col = nd.col || '#2563eb';
        if (idx > 0) {
          var px = bx - gap;
          body += '<line x1="' + px.toFixed(1) + '" y1="' + (by + bh / 2) + '" x2="' + (bx - 5).toFixed(1) + '" y2="' + (by + bh / 2) + '" stroke="#475569" stroke-width="2.2"/>';
          body += '<polygon points="' + bx.toFixed(1) + ',' + (by + bh / 2) + ' ' + (bx - 7).toFixed(1) + ',' + (by + bh / 2 - 4.5) + ' ' + (bx - 7).toFixed(1) + ',' + (by + bh / 2 + 4.5) + '" fill="#475569"/>';
        }
        body += '<rect x="' + bx.toFixed(1) + '" y="' + by + '" width="' + boxW + '" height="' + bh + '" rx="8" fill="#f1f5f9" stroke="' + col + '" stroke-width="2.2"/>';
        body += '<rect x="' + bx.toFixed(1) + '" y="' + by + '" width="' + boxW + '" height="18" rx="6" fill="' + col + '"/>';
        body += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="' + (by + 12.5) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">' + esc(trunc(nd.top || String(idx + 1), 16)) + '</text>';
        body += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="' + (by + 39) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">' + esc(trunc(hi ? (nd.labelHi || nd.label) : nd.label, 18)) + '</text>';
      });
      body += '<text x="330" y="162" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn || '') : (spec.noteEn || ''), 70)) + '</text>';
    } else if (kind === 'proportion_bar_1d') {
      var segs = Array.isArray(spec.segments) && spec.segments.length >= 2 ? spec.segments : [
        { frac: 0.4, label: 'Part A (40%)', col: '#2563eb' },
        { frac: 0.6, label: 'Part B (60%)', col: '#0d9488' }
      ];
      var sx = 65, sw = 530, sy = 84, sh = 36;
      var curX = sx;
      segs.forEach(function (sg) {
        var wSeg = Math.max(45, sw * (sg.frac || (1 / segs.length)));
        if (curX + wSeg > sx + sw) wSeg = sx + sw - curX;
        body += '<rect x="' + curX.toFixed(1) + '" y="' + sy + '" width="' + wSeg.toFixed(1) + '" height="' + sh + '" fill="' + (sg.col || '#2563eb') + '" stroke="#ffffff" stroke-width="2"/>';
        body += '<text x="' + (curX + wSeg / 2).toFixed(1) + '" y="' + (sy + 22) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + esc(trunc(hi ? (sg.labelHi || sg.label) : sg.label, 20)) + '</text>';
        curX += wSeg;
      });
      // Dimension bracket below
      body += '<line x1="' + sx + '" y1="136" x2="' + (sx + sw) + '" y2="136" stroke="#475569" stroke-width="1.6"/>';
      body += '<line x1="' + sx + '" y1="130" x2="' + sx + '" y2="142" stroke="#475569" stroke-width="1.6"/>';
      body += '<line x1="' + (sx + sw) + '" y1="130" x2="' + (sx + sw) + '" y2="142" stroke="#475569" stroke-width="1.6"/>';
      body += '<text x="330" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(trunc(hi ? (spec.totalHi || spec.totalEn || 'Total = 100%') : (spec.totalEn || 'Total = 100%'), 48)) + '</text>';
      if (spec.noteEn || spec.noteHi) {
        body += '<text x="330" y="170" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn) : (spec.noteEn || spec.noteHi), 68)) + '</text>';
      }
    } else if (kind === 'wave_1d') {
      var cy = 106, x0 = 65, w = 530;
      var nodesCount = spec.nodesCount || 4;
      body += '<line x1="' + x0 + '" y1="' + cy + '" x2="' + (x0 + w) + '" y2="' + cy + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 4"/>';
      var path1 = 'M' + x0 + ' ' + cy;
      var path2 = 'M' + x0 + ' ' + cy;
      for (var i = 0; i <= 120; i++) {
        var t = i / 120;
        var x = x0 + t * w;
        var env = Math.sin(t * Math.PI * (nodesCount - 1));
        var y1 = cy - 26 * env;
        var y2 = cy + 26 * env;
        path1 += ' L' + x.toFixed(1) + ' ' + y1.toFixed(1);
        path2 += ' L' + x.toFixed(1) + ' ' + y2.toFixed(1);
      }
      body += '<path d="' + path1 + '" fill="none" stroke="#2563eb" stroke-width="2.6"/>';
      body += '<path d="' + path2 + '" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>';
      for (var nIdx = 0; nIdx < nodesCount; nIdx++) {
        var nx = x0 + (nIdx / Math.max(1, nodesCount - 1)) * w;
        body += '<circle cx="' + nx.toFixed(1) + '" cy="' + cy + '" r="4.5" fill="#0f172a"/>';
        body += '<text x="' + nx.toFixed(1) + '" y="' + (cy + 40) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">N' + (nIdx + 1) + '</text>';
      }
      body += '<text x="330" y="166" text-anchor="middle" font-size="11" font-weight="600" fill="#0f766e">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn || '1D Wave Nodes & Wavelength λ') : (spec.noteEn || '1D Wave Nodes & Wavelength λ'), 68)) + '</text>';
    } else if (kind === 'circuit_1d') {
      var cy = 104;
      body += '<line x1="65" y1="' + cy + '" x2="595" y2="' + cy + '" stroke="#334155" stroke-width="2.6"/>';
      var comps = Array.isArray(spec.comps) && spec.comps.length >= 2 ? spec.comps.slice(0, 3) : [
        { label: 'R₁', val: 'V₁', col: '#2563eb' },
        { label: 'R₂', val: 'V₂', col: '#dc2626' }
      ];
      comps.forEach(function (cp, idx) {
        var cx = 175 + idx * (310 / Math.max(1, comps.length - 1));
        if (comps.length === 2) cx = idx === 0 ? 215 : 445;
        body += '<rect x="' + (cx - 42) + '" y="' + (cy - 18) + '" width="84" height="36" rx="6" fill="#eff6ff" stroke="' + (cp.col || '#2563eb') + '" stroke-width="2.2"/>';
        body += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">' + esc(trunc(cp.label, 12)) + '</text>';
        body += '<text x="' + cx + '" y="' + (cy + 34) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">' + esc(trunc(cp.val || '', 14)) + '</text>';
      });
      body += '<polygon points="120,' + cy + ' 108,' + (cy - 5) + ' 108,' + (cy + 5) + '" fill="#059669"/>';
      body += '<text x="112" y="' + (cy - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">' + esc(spec.flowLabel || 'I →') + '</text>';
      body += '<text x="330" y="166" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn || '') : (spec.noteEn || ''), 68)) + '</text>';
    } else {
      // thermal_bar_1d
      body += '<rect x="90" y="84" width="480" height="36" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
      body += '<rect x="90" y="84" width="90" height="36" rx="4" fill="#ef4444" opacity="0.85"/>';
      body += '<rect x="480" y="84" width="90" height="36" rx="4" fill="#3b82f6" opacity="0.85"/>';
      body += '<line x1="198" y1="102" x2="462" y2="102" stroke="#d97706" stroke-width="3"/>';
      body += '<polygon points="472,102 459,96 459,108" fill="#d97706"/>';
      body += '<text x="135" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">' + esc(trunc(spec.leftVal || 'T₁', 12)) + '</text>';
      body += '<text x="525" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">' + esc(trunc(spec.rightVal || 'T₂', 12)) + '</text>';
      body += '<text x="330" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">' + esc(trunc(spec.flowLabel || 'Gradient / Flux →', 34)) + '</text>';
      body += '<text x="330" y="156" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">' + esc(trunc(hi ? (spec.noteHi || spec.noteEn || '') : (spec.noteEn || ''), 70)) + '</text>';
    }

    return '<div class="d1-box" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;margin:8px 0">'
      + '<svg class="diagram1d" viewBox="0 0 660 185" style="width:100%;max-width:660px;height:auto;display:block;margin:0 auto" role="img" aria-label="' + title + '" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="4" y="4" width="652" height="177" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.4"/>'
      + '<text x="330" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">' + title + '</text>'
      + (sub ? '<text x="330" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">' + sub + '</text>' : '')
      + body
      + '</svg></div>';
  }

  window.VENU_1D = {
    register: function (key, spec) {
      window.VENU_DG = window.VENU_DG || {};
      window.VENU_DG[key] = function (lang) {
        return render1D(spec, lang || (window.VENU_RUNTIME && window.VENU_RUNTIME.lang) || 'en');
      };
    },
    render: render1D
  };
})();
