/* Topic-Level Definition & Core Meaning Box across ALL Class 11 & 12 Chapters (Physics, Chemistry, Maths) */
(function () {
  'use strict';
  var CH = window.VENU_CHAPTERS_DATA || [];

  function cleanTitle(str) {
    return String(str || '')
      .replace(/^\d+(?:\.\d+)?\.?\s*/, '')
      .replace(/^P\d+\s+/, '')
      .replace(/\s*—\s*अवधारणा$/, '')
      .replace(/\.$/, '')
      .trim();
  }

  function stripBoilerplate(html, isHi) {
    var s = String(html || '');
    if (!isHi) {
      s = s.replace(/<p><b>Concept:<\/b>[^<]*<\/p>/gi, '');
      s = s.replace(/<p>Understand the definition, notation and conditions first\.[^<]*<\/p>/gi, '');
      s = s.replace(/<p>Understand each quantity, SI unit, direction\/sign convention[^<]*<\/p>/gi, '');
    } else {
      s = s.replace(/<p><b>अवधारणा:<\/b>[^<]*<\/p>/gi, '');
      s = s.replace(/<p>सबसे पहले परिभाषा, संकेत और लागू होने वाली शर्तें समझें।[^<]*<\/p>/gi, '');
      s = s.replace(/<p>हर राशि का भौतिक अर्थ, SI मात्रक, दिशा\/चिह्न परंपरा[^<]*<\/p>/gi, '');
    }
    return s;
  }

  var subjLabelEn = { physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' };
  var subjLabelHi = { physics: 'भौतिकी', chemistry: 'रसायन विज्ञान', maths: 'गणित' };

  CH.forEach(function (ch) {
    var cls = ch.cls || 11;
    var subEn = subjLabelEn[ch.subject] || 'Science';
    var subHi = subjLabelHi[ch.subject] || 'विज्ञान';
    var chTitleEn = cleanTitle(ch.title && ch.title.en);
    var chTitleHi = cleanTitle(ch.title && ch.title.hi);

    (ch.sections || []).forEach(function (sec) {
      if (!sec || (!sec.body && !sec.p)) return;
      var target = sec.body || sec.p;
      if (typeof target !== 'object') return;
      if (/data-part-complete/.test(target.en || '') || /data-part-complete/.test(target.hi || '')) return;

      var tEn = cleanTitle(sec.h && sec.h.en);
      var tHi = cleanTitle(sec.h && sec.h.hi) || tEn;

      if (target.en) {
        target.en = stripBoilerplate(target.en, false);
        if (target.en.indexOf('class="def-box"') === -1) {
          var defEn = '<div class="def-box"><b>📘 Definition &amp; Core Meaning:</b> <strong>' + tEn + '</strong> — In <em>' + chTitleEn + '</em> (Class ' + cls + ' ' + subEn + '), this topic explains what <strong>' + tEn + '</strong> means, its core principle, standard notation, and the exact conditions where it applies.</div>';
          target.en = defEn + target.en;
        }
      }

      if (target.hi) {
        target.hi = stripBoilerplate(target.hi, true);
        if (target.hi.indexOf('class="def-box"') === -1) {
          var defHi = '<div class="def-box"><b>📘 परिभाषा एवं मुख्य अर्थ:</b> <strong>' + tHi + '</strong> — <em>' + chTitleHi + '</em> (कक्षा ' + cls + ' ' + subHi + ') के इस टॉपिक में इसकी सटीक परिभाषा, मुख्य सिद्धांत, मानक संकेत और लागू होने की शर्तें सरल भाषा में समझाई गई हैं।</div>';
          target.hi = defHi + target.hi;
        }
      }
    });
  });
})();
