// Unified Topic-Specific 2D & 3D De-Duplication Upgrade for Class 11 & Class 12
// Eliminates every duplicated s.dg and s.d3 across all 100 chapters (Physics, Chemistry, Maths).
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  var chapters = window.VENU_CHAPTERS_DATA || [];
  if (!chapters.length) return;

  function cleanTitle(s) {
    return String(s || '')
      .replace(/^\s*(?:\d+(?:\.\d+)*\.?\s*|Supplement\s+[A-Z]\s*[—–-]\s*)/i, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractFormula(html) {
    if (!html) return '';
    var m = html.match(/<div class="fx"[^>]*>([\s\S]*?)<\/div>/i) ||
            html.match(/<td[^>]*class="[^"]*fx[^"]*"[^>]*>([\s\S]*?)<\/td>/i) ||
            html.match(/<code[^>]*>([\s\S]*?)<\/code>/i);
    if (!m) return '';
    return m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 110);
  }

  function classify2D(ch, s, tEn) {
    var tl = (tEn + ' ' + (ch.id || '') + ' ' + (s.dg || '')).toLowerCase();
    var subj = (ch.subject || '').toLowerCase();

    if (subj === 'physics') {
      if (/gauss|flux|gaussian/.test(tl)) {
        var gv = /cylinder|wire/.test(tl) ? 'cylinder' : (/sheet|plane|pillbox/.test(tl) ? 'pillbox' : 'sphere');
        return { kind: 'gauss_flux', variant: gv, p1: { label: 'q (μC)', min: 1, max: 12, step: 0.5, val: 5 }, p2: { label: 'R (cm)', min: 2, max: 7, step: 0.5, val: 4 } };
      }
      if (/dipole|torque.*dipole|bar magnet|magnetism-and-matter/.test(tl)) {
        return { kind: 'dipole_field', variant: 'dipole', p1: { label: 'p (C·m)', min: 1, max: 10, step: 0.5, val: 4 }, p2: { label: 'θ (°)', min: 0, max: 180, step: 5, val: 45 } };
      }
      if (/capacit|dielectric|shielding|electrostatic-potential/.test(tl)) {
        return { kind: 'capacitor_dielectric', variant: 'dielectric', p1: { label: 'Dielectric κ', min: 1, max: 8, step: 0.5, val: 3 }, p2: { label: 'Gap d (mm)', min: 1, max: 8, step: 0.5, val: 3 } };
      }
      if (/wheatstone|meter bridge|potentiometer|kirchhoff/.test(tl)) {
        return { kind: 'wheatstone_bridge', variant: 'bridge', p1: { label: 'R₁ (Ω)', min: 2, max: 30, step: 1, val: 10 }, p2: { label: 'R₃ (Ω)', min: 2, max: 30, step: 1, val: 15 } };
      }
      if (/rc|current-electricity|drift|ohm|cell|power|joule/.test(tl)) {
        return { kind: 'rc_circuit', variant: /discharg/.test(tl) ? 'discharge' : 'charge', p1: { label: 'R (kΩ)', min: 1, max: 10, step: 0.5, val: 4 }, p2: { label: 'C (μF)', min: 1, max: 10, step: 0.5, val: 3 } };
      }
      if (/lorentz|helix|cyclotron|moving-charges|biot|ampere|solenoid|galvo/.test(tl)) {
        return { kind: 'lorentz_helix', variant: 'helix', p1: { label: 'B (T)', min: 0.5, max: 4, step: 0.2, val: 1.6 }, p2: { label: 'Pitch θ (°)', min: 10, max: 85, step: 5, val: 55 } };
      }
      if (/lcr|resonance|alternating|phasor|induct|faraday|lenz|transformer|emi/.test(tl)) {
        return { kind: 'lcr_phasor', variant: 'resonance', p1: { label: 'ω (rad/s)', min: 1, max: 9.5, step: 0.2, val: 5 }, p2: { label: 'Q-factor', min: 1, max: 8, step: 0.5, val: 3 } };
      }
      if (/electromagnetic-wave|emw|displacement current|maxwell/.test(tl)) {
        return { kind: 'em_wave_2d', variant: 'transverse', p1: { label: 'λ (μm)', min: 1.5, max: 6, step: 0.5, val: 3 }, p2: { label: 'E₀ (V/m)', min: 1, max: 5, step: 0.5, val: 3.5 } };
      }
      if (/lens|mirror|prism|refraction|reflection|ray-optics|telescope|microscope/.test(tl)) {
        return { kind: 'lens_ray', variant: 'convex', p1: { label: '|u| (cm)', min: 12, max: 40, step: 2, val: 24 }, p2: { label: 'f (cm)', min: 6, max: 18, step: 1, val: 10 } };
      }
      if (/ydse|wavefront|huygens|interference|diffraction|polarisation|wave-optics/.test(tl)) {
        return { kind: 'ydse_fringe', variant: 'ydse', p1: { label: 'λ (×100nm)', min: 3.5, max: 7.5, step: 0.2, val: 5.5 }, p2: { label: 'Slit d (mm)', min: 0.5, max: 3, step: 0.2, val: 1.4 } };
      }
      if (/photoelectric|dual-nature|photon|de broglie|work function/.test(tl)) {
        return { kind: 'photoelectric_graph', variant: 'pe', p1: { label: 'ν (10¹⁴ Hz)', min: 2, max: 10, step: 0.5, val: 6.5 }, p2: { label: 'φ₀ (eV)', min: 1, max: 5, step: 0.5, val: 2.5 } };
      }
      if (/bohr|atom|spectrum|nuclei|binding|decay|half-life/.test(tl)) {
        return { kind: 'bohr_levels', variant: 'bohr', p1: { label: 'n_upper', min: 2, max: 5, step: 1, val: 4 }, p2: { label: 'n_lower', min: 1, max: 4, step: 1, val: 2 } };
      }
      if (/diode|p-n|pn|semi|rectifier|zener|logic|transistor/.test(tl)) {
        return { kind: 'pn_diode', variant: 'diode', p1: { label: 'V_bias (V)', min: -4, max: 4, step: 0.2, val: 1.5 }, p2: { label: 'V_knee (V)', min: 0.3, max: 1.5, step: 0.1, val: 0.7 } };
      }
      return { kind: 'generic_plot', xLabel: 'x / t', yLabel: 'f(x)', p1Label: 'Amp A', p2Label: 'Phase φ', p1: { label: 'Scale A', min: 1, max: 5, step: 0.2, val: 2.5 }, p2: { label: 'Shift φ', min: 0, max: 6, step: 0.5, val: 2 } };
    }

    if (subj === 'chemistry') {
      if (/vsepr|hybrid|bond angle|geometry|axe|bent|pyramidal|tetrahedral|octahedral|trigonal/.test(tl)) {
        var sv = /linear/.test(tl) ? 'linear' : (/trigonal planar|sp2/.test(tl) ? 'trigonal' : (/bipyramidal|tbp|sp3d\b/.test(tl) ? 'tbp' : (/octahedral|sp3d2/.test(tl) ? 'octahedral' : (/bent|angular|water/.test(tl) ? 'bent' : (/pyramid/.test(tl) ? 'pyramidal' : 'tetrahedral')))));
        return { kind: 'vsepr_shape', variant: sv, p1: { label: 'Steric No.', min: 2, max: 6, step: 1, val: 4 }, p2: { label: 'Bond Angle (°)', min: 90, max: 180, step: 0.5, val: 109.5 } };
      }
      if (/cft|crystal field|coordination|ligand|spectrochemical|spin/.test(tl)) {
        return { kind: 'cft_splitting', variant: /tetrahedral/.test(tl) ? 'tetrahedral' : 'octahedral', p1: { label: 'Δ₀ (kJ/mol)', min: 1, max: 10, step: 0.5, val: 6.5 }, p2: { label: 'Pairing P', min: 1, max: 10, step: 0.5, val: 4.5 } };
      }
      if (/raoult|solution|colligative|osmotic|boiling|freezing|henry|mole fraction/.test(tl)) {
        return { kind: 'raoult_law', variant: 'ideal', p1: { label: 'P°_A (mmHg)', min: 20, max: 100, step: 5, val: 60 }, p2: { label: 'P°_B (mmHg)', min: 20, max: 100, step: 5, val: 90 } };
      }
      if (/kinetic|order|rate law|half-life|arrhenius|collision|activation/.test(tl)) {
        return { kind: 'kinetics_order', variant: /zero/.test(tl) ? 'zero' : 'first', p1: { label: 'Rate k', min: 0.2, max: 3, step: 0.1, val: 1.0 }, p2: { label: '[A]₀ (M)', min: 1, max: 6, step: 0.5, val: 4 } };
      }
      if (/bohr|atom|orbital|quantum|spectrum/.test(tl)) {
        return { kind: 'bohr_levels', variant: 'atom', p1: { label: 'n₂', min: 2, max: 5, step: 1, val: 3 }, p2: { label: 'n₁', min: 1, max: 4, step: 1, val: 1 } };
      }
      if (/organic|goc|hydrocarbon|sn1|sn2|alcohol|phenol|carbonyl|aldehyde|amine|haloalkane|biomol|mechanism|reaction/.test(tl)) {
        return { kind: 'org_rxn_mech', variant: 'pathway', p1: { label: 'E_a (kJ/mol)', min: 2, max: 10, step: 0.5, val: 6 }, p2: { label: 'ΔH shift', min: -3, max: 5, step: 0.5, val: 0.5 } };
      }
      return { kind: 'generic_plot', xLabel: 'Coord', yLabel: 'Energy/Prop', p1Label: 'T / Conc', p2Label: 'Shift', p1: { label: 'Conc / T', min: 1, max: 5, step: 0.2, val: 2.5 }, p2: { label: 'Equil Shift', min: 0, max: 6, step: 0.5, val: 2 } };
    }

    // Mathematics
    if (/conic|circle|parabola|ellipse|hyperbola|eccentricity/.test(tl)) {
      var cv = /parabola/.test(tl) ? 'parabola' : (/hyperbola/.test(tl) ? 'hyperbola' : 'ellipse');
      var eDef = cv === 'parabola' ? 1.0 : (cv === 'hyperbola' ? 1.4 : 0.65);
      return { kind: 'conic_section', variant: cv, p1: { label: 'Semi-axis a', min: 1.5, max: 5, step: 0.5, val: 3 }, p2: { label: 'Eccentricity e', min: 0.2, max: 1.8, step: 0.05, val: eDef } };
    }
    if (/integral|area|definite|antiderivative|differential equation/.test(tl)) {
      return { kind: 'integral_area', variant: 'riemann', p1: { label: 'Lower a', min: 0, max: 3, step: 0.5, val: 1 }, p2: { label: 'Upper b', min: 2, max: 6, step: 0.5, val: 4.5 } };
    }
    if (/limit|continuity|differentiab|derivative|tangent|rolle|mean value|maxima|minima|calc/.test(tl)) {
      return { kind: 'deriv_tangent', variant: 'tangent', p1: { label: 'Point x₀', min: -3.5, max: 3.5, step: 0.5, val: 1.5 }, p2: { label: 'Slope coeff', min: -3, max: 3, step: 0.5, val: 1 } };
    }
    if (/trig|sine|cosine|inverse-trig|itf|angle|radian/.test(tl)) {
      return { kind: 'trig_unit', variant: 'unit', p1: { label: 'Angle θ (°)', min: 0, max: 360, step: 15, val: 45 }, p2: { label: 'Amplitude', min: 0.5, max: 1.5, step: 0.1, val: 1 } };
    }
    if (/set|venn|relation|function|domain|range/.test(tl)) {
      return { kind: 'venn_sets', variant: 'venn', p1: { label: 'n(A)', min: 10, max: 60, step: 5, val: 35 }, p2: { label: 'n(B)', min: 10, max: 60, step: 5, val: 30 } };
    }
    return { kind: 'generic_plot', xLabel: 'x', yLabel: 'f(x)', p1Label: 'Coeff a', p2Label: 'Shift b', p1: { label: 'Coeff a', min: 1, max: 5, step: 0.2, val: 2.5 }, p2: { label: 'Shift b', min: 0, max: 6, step: 0.5, val: 1.5 } };
  }

  function classify3D(ch, s, tEn) {
    var base = s.d3 || 'vector';
    var tl = (tEn + ' ' + (ch.id || '')).toLowerCase();
    var variant = 'default';
    if (base === 'gauss3d') variant = /cylinder|wire/.test(tl) ? 'cylinder' : (/sheet|plane|pillbox/.test(tl) ? 'pillbox' : 'sphere');
    else if (base === 'vsepr3d') variant = /linear/.test(tl) ? 'linear' : (/octa/.test(tl) ? 'octahedral' : (/bipyramidal|tbp/.test(tl) ? 'tbp' : 'tetrahedral'));
    else if (base === 'conic3d') variant = /parabola/.test(tl) ? 'parabola' : (/hyperbola/.test(tl) ? 'hyperbola' : 'ellipse');
    else if (base === 'optics3d') variant = /prism/.test(tl) ? 'prism' : (/concave/.test(tl) ? 'concave' : 'convex');
    else if (base === 'cft3d') variant = /tetra/.test(tl) ? 'tetrahedral' : 'octahedral';
    return { baseKind: base, variant: variant };
  }

  // Pass 1: count all dg and d3 keys across all chapters (Class 11 & Class 12)
  var dgCount = Object.create(null);
  var d3Count = Object.create(null);
  chapters.forEach(function (ch) {
    (ch.sections || []).forEach(function (s) {
      if (s.dg) dgCount[s.dg] = (dgCount[s.dg] || 0) + 1;
      if (s.d3) d3Count[s.d3] = (d3Count[s.d3] || 0) + 1;
    });
  });

  // Pass 2: assign unique topic-specific dg and d3 for every duplicated (or missing dg) section
  chapters.forEach(function (ch) {
    var secs = ch.sections || [];
    var cls = String(ch.cls || '11');
    var subj = String(ch.subject || 'science');
    var subjCap = subj.charAt(0).toUpperCase() + subj.slice(1);
    var badge = 'Class ' + cls + ' · ' + subjCap;

    secs.forEach(function (s, idx) {
      var rawEn = (s.h && s.h.en) || s.title || ('Topic ' + (idx + 1));
      var rawHi = (s.h && s.h.hi) || rawEn;
      var tEn = cleanTitle(rawEn);
      var tHi = cleanTitle(rawHi);

      // 2D upgrade if duplicated or missing
      if (!s.dg || dgCount[s.dg] > 1) {
        var uDg = 'dg_' + ch.id + '_s' + idx;
        var cfg2 = classify2D(ch, s, tEn);
        var fx = extractFormula(s.body && s.body.en);
        if (window.VENU_TOPIC_2D) {
          window.VENU_TOPIC_2D.register(uDg, {
            titleEn: tEn,
            titleHi: tHi,
            badge: badge,
            formula: fx,
            kind: cfg2.kind,
            variant: cfg2.variant,
            xLabel: cfg2.xLabel,
            yLabel: cfg2.yLabel,
            p1Label: cfg2.p1Label,
            p2Label: cfg2.p2Label,
            p1: cfg2.p1,
            p2: cfg2.p2
          });
        }
        s.dg = uDg;
        if (!s.cap) s.cap = { en: tEn + ' — interactive 2D diagram', hi: tHi + ' — इंटरैक्टिव 2D आरेख' };
      }

      // 3D upgrade if duplicated
      if (s.d3 && d3Count[s.d3] > 1) {
        var uD3 = 'd3_' + ch.id + '_s' + idx;
        var cfg3 = classify3D(ch, s, tEn);
        if (window.VENU_TOPIC_3D) {
          window.VENU_TOPIC_3D.register(uD3, {
            en: '3D · ' + tEn,
            hi: '3D · ' + tHi,
            baseKind: cfg3.baseKind,
            variant: cfg3.variant
          });
        }
        s.d3 = uD3;
        if (!s.cap3) s.cap3 = { en: tEn + ' — interactive 3D model', hi: tHi + ' — इंटरैक्टिव 3D मॉडल' };
      }
    });
  });
})();
