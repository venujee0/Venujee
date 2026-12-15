// Topic-Specific 3D Model Registry for Class 11 & Class 12
// Registers unique topic-specific VENU_D3 entries with tailored titles, parameters, and baseKind routing.
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  window.VENU_D3 = window.VENU_D3 || {};

  window.VENU_TOPIC_3D = {
    register: function (key, spec) {
      var base = (window.VENU_D3[spec.baseKind]) || {};
      window.VENU_D3[key] = {
        en: spec.en || base.en || key,
        hi: spec.hi || base.hi || spec.en || key,
        baseKind: spec.baseKind || 'vector',
        topicVariant: spec.variant || '',
        pro3d: true,
        h: base.h || 1.35,
        timeline: false,
        params: spec.params || base.params || [],
        frame: base.frame || function () {}
      };
    }
  };

  if (!window.VENU_D3.diborane) {
    window.VENU_D3.diborane = {
      en: 'Diborane (B₂H₆) · 3c–2e⁻ Banana Bonds',
      hi: 'डाइबोरेन (B₂H₆) · 3c–2e⁻ केला बंध',
      pro3d: true,
      h: 0.78,
      timeline: false,
      spin: true,
      view: { yaw: -0.58, pitch: 0.36, zoom: 1.08 },
      params: [
        { k: 'banana', en: '3c–2e⁻ Banana Lobes', hi: '3c–2e⁻ केला कक्षक', min: 0, max: 1, step: 1, val: 1 },
        { k: 'plane', en: 'Coplanar H_t Plane', hi: 'समतलीय H_t तल', min: 0, max: 1, step: 1, val: 1 },
        { k: 'labels', en: 'Bond Labels & Angles', hi: 'बंध नाम व कोण', min: 0, max: 1, step: 1, val: 1 }
      ],
      frame: function (S, t, P, l) {
        var showBanana = (P.banana === undefined ? 1 : P.banana) >= 0.5;
        var showPlane = (P.plane === undefined ? 1 : P.plane) >= 0.5;
        var showLabels = (P.labels === undefined ? 1 : P.labels) >= 0.5;

        // D2h geometry (scaled in Angstroms): B-B = 1.77 A, B-Ht = 1.19 A (120 deg), B-Hb = 1.33 A (97 deg)
        var b1 = [-0.885, 0, 0];
        var b2 = [0.885, 0, 0];
        var ht1 = [-1.48, 1.03, 0];
        var ht2 = [-1.48, -1.03, 0];
        var ht3 = [1.48, 1.03, 0];
        var ht4 = [1.48, -1.03, 0];
        var hb1 = [0, 0, 0.99];
        var hb2 = [0, 0, -0.99];

        // Subtle coplanar xy reference plane showing 2 B + 4 Ht are in one plane
        if (showPlane) {
          S.poly(
            [[-1.85, 1.32, 0], [1.85, 1.32, 0], [1.85, -1.32, 0], [-1.85, -1.32, 0]],
            'chem',
            0.08,
            'chem'
          );
        }

        // 4 Terminal 2c-2e- B-Ht covalent bonds
        S.rod(b1, ht1, 0.055, '#64748b');
        S.rod(b1, ht2, 0.055, '#64748b');
        S.rod(b2, ht3, 0.055, '#64748b');
        S.rod(b2, ht4, 0.055, '#64748b');

        // 2 Bridged 3c-2e- B-Hb-B bonds (dashed structural core + curved banana orbital lobes)
        S.line(b1, hb1, 'hi', 2.2, true);
        S.line(b2, hb1, 'hi', 2.2, true);
        S.line(b1, hb2, 'hi', 2.2, true);
        S.line(b2, hb2, 'hi', 2.2, true);

        if (showBanana) {
          var arcTop = [];
          var arcTopOuter = [];
          var arcBot = [];
          var arcBotOuter = [];
          var steps = 18;
          for (var i = 0; i <= steps; i++) {
            var u = i / steps;
            var x = -0.885 + 1.77 * u;
            var dome = Math.sin(Math.PI * u);
            arcTop.push([x, 0, 0.99 * dome]);
            arcTopOuter.push([x, 0, 1.24 * dome]);
            arcBot.push([x, 0, -0.99 * dome]);
            arcBotOuter.push([x, 0, -1.24 * dome]);
          }
          S.poly(arcTop.concat(arcTopOuter.slice().reverse()), 'gold', 0.22, 'hi');
          S.poly(arcBot.concat(arcBotOuter.slice().reverse()), 'gold', 0.22, 'hi');
          S.path(arcTop, 'hi', 2.4, false, false);
          S.path(arcBot, 'hi', 2.4, false, false);
        }

        // Boron atoms (sp3, pink/coral) and Hydrogen atoms (white/blue-tinted)
        S.sphere(b1, 0.27, '#e06c75', true);
        S.sphere(b2, 0.27, '#e06c75', true);
        [ht1, ht2, ht3, ht4].forEach(function (p) {
          S.sphere(p, 0.165, '#f1f5f9');
        });
        S.sphere(hb1, 0.175, '#f59e0b', true);
        S.sphere(hb2, 0.175, '#f59e0b', true);

        if (showLabels) {
          S.text([b1[0], b1[1] - 0.36, 0], 'B (sp³)', 'chem', 11, 'center', true);
          S.text([b2[0], b2[1] - 0.36, 0], 'B (sp³)', 'chem', 11, 'center', true);
          S.text([ht1[0] - 0.18, ht1[1] + 0.18, 0], 'H_t', 'ink', 10, 'center', true);
          S.text([ht2[0] - 0.18, ht2[1] - 0.18, 0], 'H_t', 'ink', 10, 'center', true);
          S.text([ht3[0] + 0.18, ht3[1] + 0.18, 0], 'H_t', 'ink', 10, 'center', true);
          S.text([ht4[0] + 0.18, ht4[1] - 0.18, 0], 'H_t', 'ink', 10, 'center', true);
          S.text([0, 0.18, 1.32], l === 'hi' ? 'H_b (3c–2e⁻)' : 'H_b (3c–2e⁻)', 'hi', 10.5, 'center', true);
          S.text([0, -0.18, -1.32], 'H_b (3c–2e⁻)', 'hi', 10.5, 'center', true);
          S.hud(
            0.03,
            0.08,
            l === 'hi'
              ? 'B₂H₆ (D₂ₕ): 4 अंतस्थ B–H_t (2c–2e⁻, 1.19 Å, ~120°) + 2 सेतु B–H_b–B (3c–2e⁻, 1.33 Å, ~97°)'
              : 'B₂H₆ (D₂ₕ): 4 terminal B–H_t (2c–2e⁻, 1.19 Å, ~120°) + 2 bridged B–H_b–B (3c–2e⁻, 1.33 Å, ~97°)',
            'ink',
            10.5,
            'left',
            true
          );
          S.hud(
            0.03,
            0.93,
            l === 'hi'
              ? 'दोनों H_b परमाणु 4 समतलीय H_t के लंबवत तल में स्थित हैं'
              : 'Both bridged H_b atoms lie perpendicular to the 4 coplanar terminal H_t atoms',
            'muted',
            10,
            'left',
            false
          );
        }
      }
    };
  }
})();
