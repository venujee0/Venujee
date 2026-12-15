// Global 18-Point & 1D/2D/3D Pattern Normalizer across ALL 100 chapters (Class 11 & Class 12)
// 1. Unwraps any nested/duplicate <div class="part-topic" data-part-complete="1"> blocks.
// 2. Ensures exactly one 8B (1D slot-1d), one 9 (2D slot-2d), and selective 10 (3D slot-3d only when keep3D is true).
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || {};
  var D3 = window.VENU_D3 || {};
  var keep3DRe = /vernier|screw|section-24|section-26|grad3d|vector|cross|projectile|pulley|incline|banked|loop|pendulum|spring|collision2d|torque3d|moi3d|rolling3d|gyro3d|orbit3d|kepler3d|bernoulli3d|capillary3d|wave3d|field3d|dipole3d|gauss3d|shielding3d|cap3d|circuit3d|galvo3d|helix3d|cyclotron3d|solenoid3d|magnet3d|emi3d|transformer3d|ac3d|emwave3d|optics3d|ydse3d|photo3d|bohr3d|atom3d|nuclei3d|semi3d|cft3d|mol3d|vsepr3d|orbital3d|mo3d|organic3d|crystal3d|conic3d|lab3_lab_|c12_/i;

  function findAllIndices(str, re) {
    var out = [], m;
    var r = new RegExp(re.source, re.flags.indexOf('g') === -1 ? re.flags + 'g' : re.flags);
    while ((m = r.exec(str)) !== null) {
      out.push({ index: m.index, text: m[0] });
    }
    return out;
  }

  function normalizeBody(html, isHi, own1D, own2D, keep3D) {
    if (!html || html.indexOf('data-part-complete="1"') === -1) return html;
    var s = html;

    // 1. Unwrap nested <div class="part-topic" data-part-complete="1"> wrappers
    var ptMatches = findAllIndices(s, /<div class="part-topic" data-part-complete="1">/g);
    if (ptMatches.length > 1) {
      var firstH2 = s.indexOf('<h3>2.');
      var introPart = firstH2 !== -1 ? s.slice(ptMatches[0].index + ptMatches[0].text.length, firstH2) : '';

      var h2Matches = findAllIndices(s, /<h3>2\.[^<]*<\/h3>/g);
      var lastH2 = h2Matches.length ? h2Matches[h2Matches.length - 1] : null;
      var coreConcept = '', defBox = '';
      if (lastH2) {
        var afterLastH2 = lastH2.index + lastH2.text.length;
        var firstH4 = s.indexOf('<h3>4.', afterLastH2);
        var firstDef = s.indexOf('<div class="def-box">', afterLastH2);
        var cutEnd = (firstDef !== -1 && (firstH4 === -1 || firstDef < firstH4)) ? firstDef : firstH4;
        if (cutEnd !== -1) {
          coreConcept = s.slice(afterLastH2, cutEnd).replace(/<\/?div class="part-topic"[^>]*>/g, '');
        }
        if (firstDef !== -1 && firstH4 !== -1 && firstDef < firstH4) {
          defBox = s.slice(firstDef, firstH4);
        }
      }

      var h4Matches = findAllIndices(s, /<h3>4\.[^<]*<\/h3>/g);
      var lastH4 = h4Matches.length ? h4Matches[h4Matches.length - 1] : null;
      var tail4to18 = '';
      if (lastH4) {
        tail4to18 = s.slice(lastH4.index).replace(/(<\/div>\s*)+$/, '</div>');
      }

      if (introPart && lastH4 && lastH2) {
        s = '<div class="part-topic" data-part-complete="1">' + introPart + lastH2.text + coreConcept + defBox + tail4to18;
      }
    }

    // 2. Ensure single 8B (1D slot-1d) right before <h3>9.
    s = s.replace(/<h3>8B\.[\s\S]*?<div class="slot-1d"><\/div>/g, '');
    s = s.replace(/<div class="slot-1d"><\/div>/g, '');
    if (own1D) {
      var b1d = isHi
        ? '<h3>8B. 1D आरेख एवं स्कीमैटिक्स (1D Diagrams &amp; Schematics)</h3><p>नीचे दिए गए विषय-आधारित 1D आरेख को देखें।</p><div class="slot-1d"></div>'
        : '<h3>8B. 1D Diagrams &amp; Schematics</h3><p>Refer to the topic-specific 1D schematic diagram below.</p><div class="slot-1d"></div>';
      s = s.replace(/(<h3>9\.[^<]*<\/h3>)/, b1d + '$1');
    }

    // 3. Ensure single <div class="slot-2d"></div> under <h3>9.
    if (own2D && s.indexOf('<div class="slot-2d"></div>') === -1) {
      s = s.replace(/(<h3>9\.[^<]*<\/h3>)/, '$1<div class="slot-2d"></div>');
    }

    // 4. Ensure <h3>10. ...</h3><div class="slot-3d"></div> ONLY when keep3D is true
    s = s.replace(/<h3>10\.[\s\S]*?(?=<h3>11\.)/g, '');
    s = s.replace(/<div class="slot-3d"><\/div>/g, '');
    if (keep3D) {
      var b3d = isHi
        ? '<h3>10. 3D मॉडल / एनिमेशन</h3><p>नीचे दिए गए इंटरैक्टिव 3D मॉडल को घुमाकर और ज़ूम करके देखें।</p><div class="slot-3d"></div>'
        : '<h3>10. 3D Model / Visualization</h3><p>Rotate and zoom the interactive 3D model below to inspect the spatial geometry.</p><div class="slot-3d"></div>';
      if (s.indexOf('<h3>11.') !== -1) {
        s = s.replace(/(<h3>11\.)/, b3d + '$1');
      } else if (s.indexOf('<div class="slot-2d"></div>') !== -1) {
        s = s.replace('<div class="slot-2d"></div>', '<div class="slot-2d"></div>' + b3d);
      }
    }

    return s;
  }

  function isPracticeOrDrill(hEn) {
    return /\b(practice|drill|challenge set|hard practice|40-question|30 hard|exercise|pyq|mock|question bank|answers and solutions)\b/i.test(hEn || '');
  }

  function hasTrue18Point(html) {
    if (!html) return false;
    var nums = {};
    var m, re = /<h3[^>]*>\s*(\d+)[.\–-]/gi;
    while ((m = re.exec(html)) !== null) nums[m[1]] = true;
    var count = Object.keys(nums).length;
    return !!(nums['1'] && nums['6'] && nums['11'] && nums['18'] && count >= 12);
  }


  function validateAndGuardPracticeQuestions(html, chId, secTitle) {
    if (!html || html.indexOf('practice-question') === -1) return html;
    var errors = window.__VENU_NORMALIZER_ERRORS__ = window.__VENU_NORMALIZER_ERRORS__ || [];
    return html.replace(/<article class="practice-question"[^>]*>[\s\S]*?<\/article>/g, function (block) {
      if (/<p>\s*(?:undefined|null)?\s*<\/p>/i.test(block)) {
        errors.push({ chapterId: chId || '', section: secTitle || '', reason: 'undefined-or-empty-question-field' });
        return '';
      }
      return block;
    });
  }

  function enforceCompletionTag(html, hEn) {
    if (!html || html.indexOf('data-part-complete') === -1) return html;
    if (isPracticeOrDrill(hEn) || !hasTrue18Point(html)) {
      return html.replace(/\s*data-part-complete=["']1["']/g, '');
    }
    return html;
  }

  CH.forEach(function (c) {
    if (!c || !Array.isArray(c.sections)) return;
    c.sections.forEach(function (sec) {
      if (!sec || !sec.body) return;
      var hEn = (sec.h && (sec.h.en || sec.h)) || '';
      var isPrac = isPracticeOrDrill(hEn);
      var own1D = !!(sec.d1 && DG[sec.d1]);
      var own2D = !!(sec.dg && DG[sec.dg]);
      var keep3D = !!(sec.d3 && ((D3[sec.d3] && D3[sec.d3].objectPicker) || keep3DRe.test(sec.d3)));
      if (typeof sec.body === 'object') {
        if (sec.body.en) {
          if (!isPrac) sec.body.en = normalizeBody(sec.body.en, false, own1D, own2D, keep3D);
          sec.body.en = validateAndGuardPracticeQuestions(enforceCompletionTag(sec.body.en, hEn), c.id, hEn);
        }
        if (sec.body.hi) {
          if (!isPrac) sec.body.hi = normalizeBody(sec.body.hi, true, own1D, own2D, keep3D);
          sec.body.hi = validateAndGuardPracticeQuestions(enforceCompletionTag(sec.body.hi, hEn), c.id, hEn);
        }
      } else if (typeof sec.body === 'string') {
        if (!isPrac) sec.body = normalizeBody(sec.body, false, own1D, own2D, keep3D);
        sec.body = validateAndGuardPracticeQuestions(enforceCompletionTag(sec.body, hEn), c.id, hEn);
      }
    });
  });
})();
