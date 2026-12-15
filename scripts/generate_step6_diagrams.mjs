import fs from 'fs';
import path from 'path';
import vm from 'vm';

const ROOT = process.cwd();
const loaderPath = path.join(ROOT, 'src/classes/class-11/content-loader.js');
const loaderSrc = fs.readFileSync(loaderPath, 'utf8');
const m = loaderSrc.match(/var files=(\[[\s\S]*?\]);/);
if (!m) throw new Error('Could not parse content-loader.js manifest');
const manifest = eval(m[1]).filter(
  f =>
    !f.includes('/diagrams/1D/') &&
    !f.includes('/diagrams/2D/') &&
    !f.includes('/diagrams/MindMap/') &&
    !f.includes('/diagrams/3D/') &&
    !f.includes('/diagrams/chapter-policy.js') &&
    f !== 'src/classes/topic-diagrams-dedup-upgrade.js'
);

const ctx = {
  window: null,
  document: {
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {},
    createElement: () => ({ style: {}, setAttribute: () => {}, appendChild: () => {}, getContext: () => null }),
    head: { appendChild: () => {} },
    body: { appendChild: () => {} },
    documentElement: null,
  },
  navigator: { userAgent: 'node' },
  location: { hash: '' },
  localStorage: { getItem: () => null, setItem: () => {} },
  sessionStorage: { getItem: () => null, setItem: () => {} },
  MutationObserver: function () { return { observe: () => {}, disconnect: () => {} }; },
  addEventListener: () => {},
  removeEventListener: () => {},
  console,
  setTimeout,
  clearTimeout,
  setInterval: () => 0,
  clearInterval: () => {},
  requestAnimationFrame: () => 0,
  URL,
  URLSearchParams,
};
ctx.window = ctx;
ctx.self = ctx;
ctx.globalThis = ctx;

const preScripts = [
  'src/visuals/engines/registry.js',
  'src/visuals/engines/interactive-2d.js',
  'src/visuals/diagrams/diagram-renderer.js',
  'src/visuals/diagrams/topic-specific-2d.js',
  'src/visuals/engines/topic-specific-3d.js',
];
for (const f of preScripts) {
  try {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  } catch {}
}
for (const f of manifest) {
  if (f === 'app.js' || f === 'mock-test-engine.js' || f.startsWith('src/features/books/navigation')) continue;
  try {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  } catch {}
}

const chapters = ctx.VENU_CHAPTERS_DATA || [];
const existingDG = ctx.VENU_DG || {};
const existingD3 = ctx.VENU_D3 || {};

const usedDirs = new Set();
function resolveChapterDir(ch) {
  const clsDir = `class-${ch.cls}`;
  const subjDir = ch.subject === 'maths' ? 'mathematics' : ch.subject;
  const base = path.join(ROOT, 'src/classes', clsDir, subjDir);
  if (fs.existsSync(base)) {
    const dirs = fs.readdirSync(base, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
    const idSlug = String(ch.id || '').replace(/^(physics|chemistry|maths)-/, '');
    const exact = dirs.find(d => !usedDirs.has(`${clsDir}/${subjDir}/${d}`) && d.replace(/^chapter-\d+-/, '') === idSlug);
    if (exact) {
      usedDirs.add(`${clsDir}/${subjDir}/${exact}`);
      return path.join('src/classes', clsDir, subjDir, exact);
    }
    const match = dirs.find(
      d => !usedDirs.has(`${clsDir}/${subjDir}/${d}`) && (d.includes(idSlug) || idSlug.includes(d.replace(/^chapter-\d+-/, '')))
    );
    if (match) {
      usedDirs.add(`${clsDir}/${subjDir}/${match}`);
      return path.join('src/classes', clsDir, subjDir, match);
    }
  }
  return path.join('src/classes', clsDir, subjDir, String(ch.id));
}

function cleanTitle(s) {
  return String(s || '')
    .replace(/^\s*(?:\d+(?:\.\d+)*\.?\s*|Supplement\s+[A-Z]\s*[—–-]\s*)/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractFormula(html) {
  if (!html) return '';
  const fm = html.match(/<div class="fx"[^>]*>([\s\S]*?)<\/div>/i) || html.match(/<code[^>]*>([\s\S]*?)<\/code>/i);
  if (!fm) return '';
  return stripTags(fm[1]).slice(0, 90);
}

function extractKeyTerms(html, fallbackTitle) {
  const terms = [];
  const seen = new Set();
  const str = String(html || '');
  const re = /<(?:b|strong|h3|h4)[^>]*>([\s\S]*?)<\/(?:b|strong|h3|h4)>/gi;
  let match;
  while ((match = re.exec(str)) !== null) {
    const t = stripTags(match[1]).replace(/[:：]+$/, '').trim();
    if (t.length >= 3 && t.length <= 26 && !/^(note|example|tip|hint|jee|ncert|step \d+)$/i.test(t) && !seen.has(t.toLowerCase())) {
      seen.add(t.toLowerCase());
      terms.push(t);
      if (terms.length >= 4) break;
    }
  }
  if (terms.length < 2) {
    const liRe = /<li[^>]*>([\s\S]*?)<\/li>/gi;
    while ((match = liRe.exec(str)) !== null) {
      const t = stripTags(match[1]).split(/[:–—.;]/)[0].trim();
      if (t.length >= 3 && t.length <= 24 && !seen.has(t.toLowerCase())) {
        seen.add(t.toLowerCase());
        terms.push(t);
        if (terms.length >= 4) break;
      }
    }
  }
  if (terms.length === 0 && fallbackTitle) {
    const words = fallbackTitle.split(/\s+/).filter(w => w.length > 2);
    terms.push(words.slice(0, 2).join(' ') || fallbackTitle.slice(0, 18));
  }
  return terms;
}

function isPracticeOrIntro(titleEn, titleHi) {
  const t = `${titleEn} ${titleHi}`.toLowerCase();
  if (/practice|exercise|question bank|challenge|pyq|mock test|अभ्यास|प्रश्न बैंक|चुनौती/.test(t)) {
    return 'Practice/exercise question bank — 2D interactive plot not applicable (1D concept map provided)';
  }
  if (/^(introduction|overview|summary|syllabus|scope|historical|परिचय|सारांश)$/i.test(titleEn.trim())) {
    return 'Purely conceptual introduction/summary — 2D interactive plot not applicable (1D concept diagram provided)';
  }
  return null;
}

function hasBespokeI2D(dgKey) {
  if (!dgKey || !existingDG[dgKey]) return false;
  const out = typeof existingDG[dgKey] === 'function' ? String(existingDG[dgKey]('en') || '') : String(existingDG[dgKey] || '');
  const km = out.match(/data-i2d="([^"]+)"/);
  return !!(km && km[1] && km[1] !== 'topic_2d_custom');
}

const NODE_COLS = ['#2563eb', '#0d9488', '#d97706', '#7c3aed', '#dc2626'];

// Mandatory 100% Topic-Specific 1D Generator (0 missing across all 2,932 topics)
function classify1D(ch, s, tEn, tHi, fxEn, fxHi, termsEn, termsHi, hash) {
  const tl = `${tEn} ${ch.id}`.toLowerCase();
  const subj = ch.subject;
  const subEn = fxEn || cleanTitle(ch.title?.en || '').slice(0, 48);
  const subHi = fxHi || cleanTitle(ch.title?.hi || ch.title?.en || '').slice(0, 48);
  const f1 = 0.14 + ((hash % 23) / 100);
  const f2 = 0.62 + (((hash >> 4) % 28) / 100);

  // Practice / Challenge / Question Bank topics -> topic-specific 1D problem-solving progression
  if (/practice|exercise|question bank|challenge|pyq|mock test/.test(tEn.toLowerCase())) {
    const chShort = cleanTitle(ch.title?.en || ch.id).slice(0, 18);
    const k1 = termsEn[0] || chShort;
    const k2 = termsEn[1] || 'Core Laws';
    return {
      kind: 'sequence_chain_1d',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      nodes: [
        { top: 'L1 · Concept', label: k1.slice(0, 17), labelHi: (termsHi[0] || k1).slice(0, 17), col: '#2563eb' },
        { top: 'L2 · Formula', label: (fxEn ? fxEn.slice(0, 16) : k2.slice(0, 16)), col: '#0d9488' },
        { top: 'L3 · JEE Main', label: 'Multi-step', labelHi: 'बहु-चरणीय', col: '#d97706' },
        { top: 'L4 · JEE Adv', label: 'Edge & Limits', labelHi: 'सीमा व विश्लेषण', col: '#dc2626' },
      ],
      noteEn: `1D Problem-Solving Progression: ${chShort}`,
      noteHi: `1D प्रश्न-समाधान क्रम: ${cleanTitle(ch.title?.hi || chShort).slice(0, 28)}`,
    };
  }

  // PHYSICS 1D
  if (subj === 'physics') {
    if (/motion-straight-line|distance|displacement|speed|velocity|acceleration|free fall|relative velocity|\b1d\b|kinematic/.test(tl)) {
      const isVert = /free fall|vertical|gravity|height|drop/.test(tl);
      const isVel = /velocity|speed|acceleration/.test(tl);
      return {
        kind: 'motion_axis',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        axisLabel: isVert ? '+y' : (isVel ? 't' : '+x'),
        unit: isVert ? 'm' : (isVel ? 's' : 'm'),
        ticks: isVert ? ['0', 'h/4', 'h/2', '3h/4', 'h_max'] : [-2, 0, 2, 4, 6, 8].map(v => v + (hash % 3)),
        p1Frac: f1,
        p2Frac: f2,
        vecEn: fxEn ? fxEn.slice(0, 28) : (isVert ? 'g = 9.8 m/s² ↓' : 'Δx = x₂ − x₁'),
        vecHi: fxHi ? fxHi.slice(0, 28) : (isVert ? 'g = 9.8 m/s² ↓' : 'Δx = x₂ − x₁'),
        p1En: termsEn[0] ? termsEn[0].slice(0, 15) : 'x₁ (t₁)',
        p1Hi: termsHi[0] ? termsHi[0].slice(0, 15) : 'x₁ (t₁)',
        p2En: termsEn[1] ? termsEn[1].slice(0, 15) : 'x₂ (t₂)',
        p2Hi: termsHi[1] ? termsHi[1].slice(0, 15) : 'x₂ (t₂)',
        noteEn: `${tEn.slice(0, 40)} along 1D axis`,
        noteHi: `1D अक्ष पर ${tHi.slice(0, 36)}`,
      };
    }
    if (/standing|organ pipe|sound|doppler|beat|longitudinal|wave|shm|oscillation|resonance|harmonic/.test(tl)) {
      const nCount = 2 + (hash % 4);
      return {
        kind: 'wave_1d',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        nodesCount: nCount,
        noteEn: `${tEn.slice(0, 32)} · ${nCount} Nodes · λ/2 spacing`,
        noteHi: `${tHi.slice(0, 28)} · ${nCount} निस्पंद · λ/2 अंतराल`,
      };
    }
    if (/bohr|energy level|spectrum|lyman|balmer|band|semiconductor|diode|nuclear|binding|photoelectric|work function|photon/.test(tl)) {
      const isSemi = /semiconductor|band|diode|pn|zener|transistor|rectifier/.test(tl);
      const isNuc = /nuclear|binding|fission|fusion|radioact|decay/.test(tl);
      return {
        kind: 'energy_ladder',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        axisLabel: isNuc ? 'BE/A' : 'E (eV)',
        upward: /excitation|absorption|photoelectric|ioniz/.test(tl),
        levels: isSemi
          ? [
              { y: 154, label: 'Valence Band (E_v)', col: '#1d4ed8' },
              { y: 122, label: 'Fermi Level (E_F)', col: '#0d9488' },
              { y: 88, label: 'Band Gap E_g', col: '#d97706' },
              { y: 62, label: 'Conduction Band (E_c)', col: '#dc2626' },
            ]
          : isNuc
          ? [
              { y: 154, label: 'Unbound Nucleons', col: '#64748b' },
              { y: 118, label: 'Light Nuclei (²H, ⁴He)', col: '#0284c7' },
              { y: 88, label: 'Peak: ⁵⁶Fe (8.8 MeV)', col: '#059669' },
              { y: 62, label: 'Heavy Nuclei (²³⁵U)', col: '#d97706' },
            ]
          : [
              { y: 154, label: `n=1 (${termsEn[0]?.slice(0, 14) || '-13.6 eV'})`, col: '#1d4ed8' },
              { y: 122, label: 'n=2 (-3.4 eV)', col: '#0284c7' },
              { y: 92, label: 'n=3 (-1.51 eV)', col: '#0d9488' },
              { y: 64, label: 'n=∞ (0 eV, Ionized)', col: '#64748b' },
            ],
        transEn: fxEn ? fxEn.slice(0, 22) : 'ΔE = hν',
        transHi: fxHi ? fxHi.slice(0, 22) : 'ΔE = hν',
        noteEn: `${tEn.slice(0, 48)}`,
        noteHi: `${tHi.slice(0, 48)}`,
      };
    }
    if (/electromagnetic-wave|emw|visible|wavelength|frequency|optics|dispersion|prism|color|colour/.test(tl)) {
      const activeIdx = hash % 5;
      return {
        kind: 'spectrum_strip',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        activeIdx,
        bands: [
          { label: 'Radio', sub: '> 1 mm', col: '#64748b' },
          { label: 'IR', sub: '1mm–700nm', col: '#dc2626' },
          { label: 'Visible', sub: '700–400nm', col: '#16a34a' },
          { label: 'UV', sub: '400–1nm', col: '#7c3aed' },
          { label: 'X / γ', sub: '< 1 nm', col: '#1d4ed8' },
        ],
        noteEn: `${tEn.slice(0, 36)} · c = νλ`,
        noteHi: `${tHi.slice(0, 36)} · c = νλ`,
      };
    }
    if (/thermal|conduction|temperature|thermometer|heat|entropy|carnot|calorimet|radiation|stefan|wien/.test(tl)) {
      return {
        kind: 'thermal_bar_1d',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        leftVal: 'T₁ (Hot)',
        rightVal: 'T₂ (Cold)',
        flowLabel: fxEn ? fxEn.slice(0, 30) : 'dQ/dt = −kA(dT/dx)',
        noteEn: `${tEn.slice(0, 38)} · 1D Thermal Gradient`,
        noteHi: `${tHi.slice(0, 36)} · 1D तापीय प्रवणता`,
      };
    }
    if (/current|ohm|drift|resistor|wheatstone|potentiometer|kirchhoff|rc|lcr|capacitor|inductor|circuit/.test(tl)) {
      return {
        kind: 'circuit_1d',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        flowLabel: /capacit/.test(tl) ? 'q →' : 'I →',
        comps: [
          { label: termsEn[0]?.slice(0, 10) || 'Node A', val: 'V_A', col: '#2563eb' },
          { label: /capacit/.test(tl) ? 'C' : (/induct/.test(tl) ? 'L' : 'R_eq'), val: fxEn ? fxEn.slice(0, 12) : 'ΔV', col: '#0d9488' },
          { label: termsEn[1]?.slice(0, 10) || 'Node B', val: 'V_B', col: '#dc2626' },
        ],
        noteEn: `${tEn.slice(0, 38)} · 1D Branch Profile`,
        noteHi: `${tHi.slice(0, 36)} · 1D परिपथ प्रोफ़ाइल`,
      };
    }
    if (/force|newton|friction|tension|pulley|momentum|impulse|collision|vector|torque|electric field|magnetic|lorentz|gravitation/.test(tl)) {
      return {
        kind: 'vector_1d',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        rightLen: 120 + (hash % 75),
        leftLen: 75 + ((hash >> 3) % 75),
        rightEn: termsEn[0] ? `+${termsEn[0].slice(0, 18)}` : '+F_applied',
        rightHi: termsHi[0] ? `+${termsHi[0].slice(0, 18)}` : '+F_applied',
        leftEn: termsEn[1] ? `−${termsEn[1].slice(0, 18)}` : '−F_opposing',
        leftHi: termsHi[1] ? `−${termsHi[1].slice(0, 18)}` : '−F_opposing',
        netEn: fxEn ? `Net: ${fxEn.slice(0, 36)}` : `Resultant along 1D line of action`,
        netHi: fxHi ? `परिणामी: ${fxHi.slice(0, 34)}` : `क्रिया-रेखा के अनुदिश परिणामी`,
      };
    }
    if (/unit|dimension|error|vernier|screw|significant|measurement|accuracy|precision/.test(tl)) {
      return {
        kind: 'scale_strip',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        activeIdx: hash % 4,
        bands: [
          { label: '10⁻³ (milli)', sub: 'mm / mg', col: '#64748b' },
          { label: 'SI Base', sub: 'M L T I Θ N J', col: '#2563eb' },
          { label: 'Derived', sub: fxEn ? fxEn.slice(0, 12) : '[MLT⁻²]', col: '#0d9488' },
          { label: 'Error ±Δx', sub: 'ΔZ/Z sum', col: '#d97706' },
        ],
        noteEn: `${tEn.slice(0, 42)} · Scale & Precision`,
        noteHi: `${tHi.slice(0, 40)} · पैमाना एवं यथार्थता`,
      };
    }
    // General Physics 1D conceptual chain using topic's extracted key terms
    return {
      kind: 'sequence_chain_1d',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      nodes: [
        { top: '1 · State', label: (termsEn[0] || 'Given').slice(0, 16), labelHi: (termsHi[0] || 'प्रारंभ').slice(0, 16), col: '#2563eb' },
        { top: '2 · Law', label: (termsEn[1] || 'Principle').slice(0, 16), labelHi: (termsHi[1] || 'नियम').slice(0, 16), col: '#0d9488' },
        { top: '3 · Relation', label: (fxEn ? fxEn.slice(0, 16) : (termsEn[2] || 'Equation').slice(0, 16)), col: '#d97706' },
      ],
      noteEn: `${tEn.slice(0, 48)}`,
      noteHi: `${tHi.slice(0, 48)}`,
    };
  }

  // CHEMISTRY 1D
  if (subj === 'chemistry') {
    if (/\bph\b|acid|base|buffer|indicator|ionic equilibrium|hydrolysis|salt/.test(tl)) {
      return {
        kind: 'scale_strip',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        activeIdx: /strong acid/.test(tl) ? 0 : (/weak acid|buffer/.test(tl) ? 1 : (/base/.test(tl) ? 3 : 2)),
        bands: [
          { label: 'pH 0–3', sub: 'Strong Acid', col: '#dc2626' },
          { label: 'pH 4–6', sub: 'Weak Acid', col: '#f59e0b' },
          { label: 'pH 7', sub: 'Neutral', col: '#10b981' },
          { label: 'pH 8–10', sub: 'Weak Base', col: '#0284c7' },
          { label: 'pH 11–14', sub: 'Strong Base', col: '#4f46e5' },
        ],
        noteEn: `${tEn.slice(0, 36)} · pH + pOH = 14 (298 K)`,
        noteHi: `${tHi.slice(0, 36)} · pH + pOH = 14 (298 K)`,
      };
    }
    if (/spectrochemical|cft|crystal field|ligand|splitting|coordination/.test(tl)) {
      return {
        kind: 'spectrum_strip',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        activeIdx: hash % 5,
        bands: [
          { label: 'I⁻ < Br⁻', sub: 'Weak π-donor', col: '#64748b' },
          { label: 'F⁻ < OH⁻', sub: 'Weak', col: '#0284c7' },
          { label: 'H₂O < NH₃', sub: 'Moderate', col: '#16a34a' },
          { label: 'en < NO₂⁻', sub: 'Strong', col: '#d97706' },
          { label: 'CN⁻ < CO', sub: 'Strong π-acc', col: '#dc2626' },
        ],
        noteEn: `${tEn.slice(0, 36)} · Increasing Δ₀ →`,
        noteHi: `${tHi.slice(0, 36)} · बढ़ती Δ₀ प्रबलता →`,
      };
    }
    if (/electrochem|nernst|electrode potential|reduction potential|galvanic|redox|oxidation|conductance|kohlrausch/.test(tl)) {
      return {
        kind: 'scale_strip',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        activeIdx: hash % 5,
        bands: [
          { label: 'Li⁺/Li', sub: '−3.05 V', col: '#dc2626' },
          { label: 'Zn²⁺/Zn', sub: '−0.76 V', col: '#f59e0b' },
          { label: 'H⁺/H₂', sub: '0.00 V (SHE)', col: '#10b981' },
          { label: 'Cu²⁺/Cu', sub: '+0.34 V', col: '#0284c7' },
          { label: 'F₂/F⁻', sub: '+2.87 V', col: '#4f46e5' },
        ],
        noteEn: `${tEn.slice(0, 34)} · E°_red Increasing →`,
        noteHi: `${tHi.slice(0, 34)} · बढ़ता मानक अपचयन विभव E° →`,
      };
    }
    if (/periodic|radius|ionization|ionisation|electronegativity|electron gain|s-block|p-block|d-and-f|trend/.test(tl)) {
      return {
        kind: 'scale_strip',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        activeIdx: hash % 4,
        bands: [
          { label: 'Group 1–2', sub: 's-block (Low IE)', col: '#ef4444' },
          { label: 'Group 3–12', sub: 'd-block', col: '#f59e0b' },
          { label: 'Group 13–17', sub: 'p-block (High EN)', col: '#0284c7' },
          { label: 'Group 18', sub: 'Noble (Closed)', col: '#6366f1' },
        ],
        noteEn: `${tEn.slice(0, 34)} · Z_eff ↑ across period →`,
        noteHi: `${tHi.slice(0, 34)} · आवर्त में Z_eff ↑ →`,
      };
    }
    if (/bohr|hydrogen spectrum|atomic spectrum|energy level|orbital|quantum|aufbau|hund|pauli/.test(tl)) {
      return {
        kind: 'energy_ladder',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        axisLabel: 'E',
        upward: true,
        levels: [
          { y: 154, label: '1s (n+l = 1)', col: '#1d4ed8' },
          { y: 124, label: '2s < 2p (n=2)', col: '#0284c7' },
          { y: 94, label: '3s < 3p < 4s', col: '#0d9488' },
          { y: 64, label: '3d < 4p (Aufbau)', col: '#d97706' },
        ],
        transEn: fxEn ? fxEn.slice(0, 22) : 'n + l Rule',
        transHi: fxHi ? fxHi.slice(0, 22) : 'n + l नियम',
        noteEn: `${tEn.slice(0, 44)}`,
        noteHi: `${tHi.slice(0, 44)}`,
      };
    }
    if (/mole|stoich|limiting|molarity|molality|percentage|empirical|concentration|raoult|solution|colligative/.test(tl)) {
      const fA = 0.25 + ((hash % 45) / 100);
      return {
        kind: 'proportion_bar_1d',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        segments: [
          { frac: fA, label: `${(termsEn[0] || 'Solute / A').slice(0, 14)} (${Math.round(fA * 100)}%)`, col: '#2563eb' },
          { frac: 1 - fA, label: `${(termsEn[1] || 'Solvent / B').slice(0, 14)} (${Math.round((1 - fA) * 100)}%)`, col: '#0d9488' },
        ],
        totalEn: fxEn ? fxEn.slice(0, 44) : 'χ_A + χ_B = 1 (Conservation of Mass/Moles)',
        totalHi: fxHi ? fxHi.slice(0, 44) : 'χ_A + χ_B = 1 (द्रव्यमान/मोल संरक्षण)',
        noteEn: `${tEn.slice(0, 46)}`,
        noteHi: `${tHi.slice(0, 46)}`,
      };
    }
    if (/thermodynamic|enthalpy|entropy|gibbs|hess|kinetic|activation|arrhenius/.test(tl)) {
      return {
        kind: 'energy_ladder',
        titleEn: tEn,
        titleHi: tHi,
        subEn,
        subHi,
        axisLabel: 'H / G',
        upward: /endotherm|activation/.test(tl),
        levels: [
          { y: 150, label: `Products (${termsEn[1]?.slice(0, 12) || 'P'})`, col: '#059669' },
          { y: 108, label: `Reactants (${termsEn[0]?.slice(0, 12) || 'R'})`, col: '#2563eb' },
          { y: 66, label: 'Transition State (E_a)', col: '#dc2626' },
        ],
        transEn: fxEn ? fxEn.slice(0, 22) : 'ΔG = ΔH − TΔS',
        transHi: fxHi ? fxHi.slice(0, 22) : 'ΔG = ΔH − TΔS',
        noteEn: `${tEn.slice(0, 44)}`,
        noteHi: `${tHi.slice(0, 44)}`,
      };
    }
    // Organic / Inorganic / Biomolecules / Solid State / General Chemistry 1D Reaction/Concept Chain
    return {
      kind: 'sequence_chain_1d',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      nodes: [
        { top: '1 · Species', label: (termsEn[0] || tEn.split(' ')[0]).slice(0, 16), labelHi: (termsHi[0] || tHi.split(' ')[0]).slice(0, 16), col: '#2563eb' },
        { top: '2 · Condition', label: (termsEn[1] || 'Reagent / T,P').slice(0, 16), labelHi: (termsHi[1] || 'अभिकर्मक').slice(0, 16), col: '#0d9488' },
        { top: '3 · Outcome', label: (fxEn ? fxEn.slice(0, 16) : (termsEn[2] || 'Product / Law').slice(0, 16)), col: '#d97706' },
      ],
      noteEn: `${tEn.slice(0, 48)}`,
      noteHi: `${tHi.slice(0, 48)}`,
    };
  }

  // MATHEMATICS 1D
  if (/interval|inequalit|wavy|number line|modulus|domain|range|sign|real|rational|irrational|root/.test(tl)) {
    const r1 = -((hash % 5) + 1);
    const r2 = ((hash >> 3) % 6) + 1;
    return {
      kind: 'number_line',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      shadeIdx: hash % 2,
      points: [
        { f: f1, label: `x₁ = ${r1}`, open: (hash % 2 === 0), sign: '+' },
        { f: f2, label: `x₂ = ${r2}`, open: (hash % 3 === 0), sign: '−' },
      ],
      noteEn: `${tEn.slice(0, 36)} · Real Number Line`,
      noteHi: `${tHi.slice(0, 34)} · वास्तविक संख्या रेखा`,
    };
  }
  if (/sequence|series|progression|\bap\b|\bgp\b|\bhp\b|binomial|permutation|combination|factorial/.test(tl)) {
    const d = (hash % 4) + 2;
    return {
      kind: 'sequence_chain_1d',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      nodes: [
        { top: 'T₁', label: termsEn[0]?.slice(0, 14) || 'a', col: '#2563eb' },
        { top: 'T₂', label: /gp/.test(tl) ? `ar (r=${d})` : `a + ${d}`, col: '#0d9488' },
        { top: 'T₃', label: /gp/.test(tl) ? `ar²` : `a + ${2 * d}`, col: '#d97706' },
        { top: 'T_n', label: fxEn ? fxEn.slice(0, 14) : 'General Term', col: '#7c3aed' },
      ],
      noteEn: `${tEn.slice(0, 44)}`,
      noteHi: `${tHi.slice(0, 44)}`,
    };
  }
  if (/probab|bayes|set|venn|sample space|event|statistics|variance|mean|median|mode/.test(tl)) {
    const p = 0.25 + ((hash % 50) / 100);
    return {
      kind: 'proportion_bar_1d',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      segments: [
        { frac: p, label: `${(termsEn[0] || 'Event A').slice(0, 13)} (${p.toFixed(2)})`, col: '#2563eb' },
        { frac: 1 - p, label: `${(termsEn[1] || 'Complement').slice(0, 13)} (${(1 - p).toFixed(2)})`, col: '#64748b' },
      ],
      totalEn: fxEn ? fxEn.slice(0, 44) : 'Sample Space S · Total = 1',
      totalHi: fxHi ? fxHi.slice(0, 44) : 'प्रतिदर्श समष्टि S · कुल = 1',
      noteEn: `${tEn.slice(0, 46)}`,
      noteHi: `${tHi.slice(0, 46)}`,
    };
  }
  if (/vector|line|plane|3d|three-dimensional|direction cosine|projection|distance/.test(tl)) {
    return {
      kind: 'motion_axis',
      titleEn: tEn,
      titleHi: tHi,
      subEn,
      subHi,
      axisLabel: 'n̂',
      unit: 'units',
      ticks: ['-2d', '-d', '0', '+d', '+2d'],
      p1Frac: f1,
      p2Frac: f2,
      vecEn: fxEn ? fxEn.slice(0, 28) : 'Projection = a·b̂',
      vecHi: fxHi ? fxHi.slice(0, 28) : 'प्रक्षेप = a·b̂',
      p1En: termsEn[0]?.slice(0, 14) || 'Origin O',
      p1Hi: termsHi[0]?.slice(0, 14) || 'मूल बिंदु O',
      p2En: termsEn[1]?.slice(0, 14) || 'Point P',
      p2Hi: termsHi[1]?.slice(0, 14) || 'बिंदु P',
      noteEn: `${tEn.slice(0, 44)}`,
      noteHi: `${tHi.slice(0, 44)}`,
    };
  }
  // Calculus, Trig, Conics, Matrices, Determinants, Complex Numbers -> 1D transformation / derivative / number-line chain
  return {
    kind: 'sequence_chain_1d',
    titleEn: tEn,
    titleHi: tHi,
    subEn,
    subHi,
    nodes: [
      { top: 'Input', label: (termsEn[0] || 'Domain x').slice(0, 16), labelHi: (termsHi[0] || 'प्रांत x').slice(0, 16), col: '#2563eb' },
      { top: 'Operator', label: (termsEn[1] || cleanTitle(ch.title?.en || '').slice(0, 16)).slice(0, 16), col: '#0d9488' },
      { top: 'Output', label: (fxEn ? fxEn.slice(0, 16) : (termsEn[2] || 'f(x)').slice(0, 16)), col: '#7c3aed' },
    ],
    noteEn: `${tEn.slice(0, 48)}`,
    noteHi: `${tHi.slice(0, 48)}`,
  };
}

// Strict, Domain-Accurate 2D Classifier (NO blind fallbacks, NO generic_plot)
function classify2D(ch, s, tEn, hash) {
  const tl = `${tEn} ${ch.id}`.toLowerCase();
  const subj = ch.subject;
  const h1 = (hash % 5) + 1;

  if (subj === 'physics') {
    if (/projectile|trajectory|range|max height/.test(tl)) return { kind: 'projectile_2d', p1: { label: 'u (m/s)', min: 10, max: 50, step: 2, val: 24 + h1 * 2 }, p2: { label: 'θ (°)', min: 15, max: 75, step: 5, val: 35 + h1 * 5 } };
    if (/vector|dot product|cross product|resolution|parallelogram law|triangle law/.test(tl)) return { kind: 'vector_resolve', p1: { label: '|A|', min: 2, max: 12, step: 0.5, val: 5 + h1 * 0.5 }, p2: { label: 'θ (°)', min: 0, max: 180, step: 5, val: 40 + h1 * 5 } };
    if (/kinematic|motion-straight-line|velocity-time|position-time|acceleration|free fall|relative velocity/.test(tl)) return { kind: 'kinematics_motion', p1: { label: 'u (m/s)', min: 0, max: 20, step: 1, val: 4 + h1 }, p2: { label: 'a (m/s²)', min: -5, max: 8, step: 0.5, val: 2.0 } };
    if (/friction|incline|fbd|newton|laws-of-motion|pulley|tension|pseudo|banked/.test(tl)) return { kind: 'fbd_incline', p1: { label: 'θ (°)', min: 10, max: 60, step: 2, val: 25 + h1 * 3 }, p2: { label: 'μ', min: 0, max: 0.8, step: 0.05, val: 0.25 } };
    if (/collision|momentum|impulse|restitution/.test(tl)) return { kind: 'collision_2d', p1: { label: 'e (restitution)', min: 0, max: 1, step: 0.05, val: 0.8 }, p2: { label: 'u₁ (m/s)', min: 2, max: 12, step: 0.5, val: 6 + h1 * 0.5 } };
    if (/work|spring|potential energy|elastic|solids|hooke|young|stress|strain/.test(tl)) return { kind: 'work_spring', p1: { label: 'k (N/m)', min: 5, max: 40, step: 1, val: 15 + h1 * 2 }, p2: { label: 'x (m)', min: 0.5, max: 4.5, step: 0.2, val: 2.5 } };
    if (/rotat|torque|moment of inertia|angular|rolling|gyro/.test(tl)) return { kind: 'rotation_moi', p1: { label: 'τ (N·m)', min: 2, max: 25, step: 1, val: 8 + h1 * 2 }, p2: { label: 'I (kg·m²)', min: 1, max: 10, step: 0.5, val: 3.5 } };
    if (/gravitation|orbit|kepler|escape|satellite/.test(tl)) return { kind: 'gravitation_orbit', p1: { label: 'r / R_E', min: 0.2, max: 4.5, step: 0.1, val: 1.5 }, p2: { label: 'e (ecc)', min: 0, max: 0.8, step: 0.05, val: 0.3 } };
    if (/fluid|bernoulli|venturi|viscos|reynold|pascal|archimedes|surface tension|capillary/.test(tl)) return { kind: 'fluid_bernoulli', p1: { label: 'v₁ (m/s)', min: 1, max: 8, step: 0.5, val: 2.5 }, p2: { label: 'A₁/A₂', min: 1.2, max: 4, step: 0.2, val: 2.4 } };
    if (/thermodynamic|carnot|isothermal|adiabatic|\bpv\b|entropy|kinetic-theory|ideal gas/.test(tl)) return { kind: 'thermo_pv', p1: { label: 'nRT (L·atm)', min: 2, max: 12, step: 0.5, val: 6 }, p2: { label: 'V₂ (L)', min: 2, max: 6, step: 0.2, val: 4.2 } };
    if (/shm|oscillation|pendulum|\bwave\b|waves|doppler|standing|beat|superposition/.test(tl)) return { kind: 'shm_wave', p1: { label: 'A (cm)', min: 1, max: 4, step: 0.2, val: 2.4 }, p2: { label: 'ω (rad/s)', min: 1, max: 6, step: 0.2, val: 2.8 } };
    if (/gauss|flux|electric-charges/.test(tl)) return { kind: 'gauss_flux', p1: { label: 'q (μC)', min: 1, max: 12, step: 0.5, val: 5 }, p2: { label: 'R (cm)', min: 2, max: 7, step: 0.5, val: 4 } };
    if (/dipole/.test(tl)) return { kind: 'dipole_field', p1: { label: 'p (C·m)', min: 1, max: 10, step: 0.5, val: 4 }, p2: { label: 'θ (°)', min: 0, max: 180, step: 5, val: 45 } };
    if (/capacit|dielectric|electrostatic potential/.test(tl)) return { kind: 'capacitor_dielectric', p1: { label: 'κ', min: 1, max: 8, step: 0.5, val: 3 }, p2: { label: 'd (mm)', min: 1, max: 8, step: 0.5, val: 3 } };
    if (/wheatstone|meter bridge|potentiometer|kirchhoff/.test(tl)) return { kind: 'wheatstone_bridge', p1: { label: 'R₁ (Ω)', min: 2, max: 30, step: 1, val: 10 }, p2: { label: 'R₃ (Ω)', min: 2, max: 30, step: 1, val: 15 } };
    if (/current|ohm|drift|\brc\b|resistor/.test(tl)) return { kind: 'rc_circuit', p1: { label: 'R (kΩ)', min: 1, max: 10, step: 0.5, val: 4 }, p2: { label: 'C (μF)', min: 1, max: 10, step: 0.5, val: 3 } };
    if (/magnet|lorentz|helix|cyclotron|solenoid|biot|ampere/.test(tl)) return { kind: 'lorentz_helix', p1: { label: 'B (T)', min: 0.5, max: 4, step: 0.2, val: 1.6 }, p2: { label: 'θ (°)', min: 10, max: 85, step: 5, val: 55 } };
    if (/alternating|lcr|phasor|induct|faraday|lenz|transformer|\bemi\b/.test(tl)) return { kind: 'lcr_phasor', p1: { label: 'ω (rad/s)', min: 1, max: 9.5, step: 0.2, val: 5 }, p2: { label: 'Q-factor', min: 1, max: 8, step: 0.5, val: 3 } };
    if (/electromagnetic-wave|\bemw\b|maxwell/.test(tl)) return { kind: 'em_wave_2d', p1: { label: 'λ (μm)', min: 1.5, max: 6, step: 0.5, val: 3 }, p2: { label: 'E₀ (V/m)', min: 1, max: 5, step: 0.5, val: 3.5 } };
    if (/ray-optics|lens|mirror|prism|refract|reflect|telescope|microscope/.test(tl)) return { kind: 'lens_ray', p1: { label: '|u| (cm)', min: 12, max: 40, step: 2, val: 24 }, p2: { label: 'f (cm)', min: 6, max: 18, step: 1, val: 10 } };
    if (/wave-optics|ydse|interference|diffraction|polarisation|huygens/.test(tl)) return { kind: 'ydse_fringe', p1: { label: 'λ (×100nm)', min: 3.5, max: 7.5, step: 0.2, val: 5.5 }, p2: { label: 'd (mm)', min: 0.5, max: 3, step: 0.2, val: 1.4 } };
    if (/photoelectric|dual-nature|photon|de broglie/.test(tl)) return { kind: 'photoelectric_graph', p1: { label: 'ν (10¹⁴ Hz)', min: 2, max: 10, step: 0.5, val: 6.5 }, p2: { label: 'φ₀ (eV)', min: 1, max: 5, step: 0.5, val: 2.5 } };
    if (/\batom\b|atoms|bohr|nuclei|decay|binding/.test(tl)) return { kind: 'bohr_levels', p1: { label: 'n_upper', min: 2, max: 5, step: 1, val: 4 }, p2: { label: 'n_lower', min: 1, max: 4, step: 1, val: 2 } };
    if (/semiconductor|diode|\bpn\b|rectifier|zener|transistor|logic gate/.test(tl)) return { kind: 'pn_diode', p1: { label: 'V_bias (V)', min: -4, max: 4, step: 0.2, val: 1.5 }, p2: { label: 'V_knee (V)', min: 0.3, max: 1.5, step: 0.1, val: 0.7 } };
    return null;
  }

  if (subj === 'chemistry') {
    if (/mole|stoich|limiting|molarity|molality|equivalent|dilution/.test(tl)) return { kind: 'mole_stoich', p1: { label: 'n_A (mol)', min: 1, max: 8, step: 0.5, val: 4 }, p2: { label: 'n_B (mol)', min: 1, max: 10, step: 0.5, val: 6 } };
    if (/periodic|radius|ionization|ionisation|electronegativity|electron gain/.test(tl)) return { kind: 'periodic_trend', p1: { label: 'Atomic No. Z', min: 3, max: 10, step: 1, val: 6 }, p2: { label: 'Scale', min: 1, max: 3, step: 0.2, val: 2 } };
    if (/vsepr|hybrid|bond angle|molecular geometry|molecular orbital/.test(tl)) {
      const sv = /linear/.test(tl) ? 'linear' : (/trigonal planar|sp2/.test(tl) ? 'trigonal' : (/octahedral|sp3d2/.test(tl) ? 'octahedral' : (/bent|angular|water/.test(tl) ? 'bent' : 'tetrahedral')));
      return { kind: 'vsepr_shape', variant: sv, p1: { label: 'Steric No.', min: 2, max: 6, step: 1, val: 4 }, p2: { label: 'Angle (°)', min: 90, max: 180, step: 0.5, val: 109.5 } };
    }
    if (/\bcft\b|crystal field|coordination|ligand|splitting/.test(tl)) return { kind: 'cft_splitting', variant: /tetrahedral/.test(tl) ? 'tetrahedral' : 'octahedral', p1: { label: 'Δ₀ (kJ/mol)', min: 1, max: 10, step: 0.5, val: 6.5 }, p2: { label: 'Pairing P', min: 1, max: 10, step: 0.5, val: 4.5 } };
    if (/gibbs|enthalpy|entropy|thermodynamic|hess/.test(tl)) return { kind: 'thermo_gibbs', p1: { label: 'ΔH (kJ)', min: -100, max: 100, step: 10, val: -40 }, p2: { label: 'ΔS (J/K)', min: -200, max: 200, step: 20, val: 80 } };
    if (/titration|\bph\b|buffer|indicator|acid-base/.test(tl)) return { kind: 'titration_ph', p1: { label: 'V_base (mL)', min: 0, max: 44, step: 1, val: 22 }, p2: { label: 'pK_a', min: 2, max: 8, step: 0.5, val: 4.8 } };
    if (/equilibrium|le chatelier|solubility|ksp/.test(tl)) return { kind: 'chem_eq_lechatelier', p1: { label: 'K_c', min: 1, max: 10, step: 0.5, val: 5 }, p2: { label: 'Initial Q', min: 0.5, max: 10, step: 0.5, val: 2 } };
    if (/electrochem|nernst|galvanic|redox|conductance/.test(tl)) return { kind: 'electrochem_nernst', p1: { label: 'E°_cell (V)', min: 0.2, max: 2.5, step: 0.1, val: 1.1 }, p2: { label: 'log Q', min: -2, max: 6, step: 0.5, val: 1 } };
    if (/raoult|solution|colligative|osmotic|boiling|freezing|henry/.test(tl)) return { kind: 'raoult_law', p1: { label: 'P°_A (mmHg)', min: 20, max: 100, step: 5, val: 60 }, p2: { label: 'P°_B (mmHg)', min: 20, max: 100, step: 5, val: 90 } };
    if (/kinetic|order of reaction|rate law|half-life|arrhenius|activation/.test(tl)) return { kind: 'kinetics_order', p1: { label: 'Rate k', min: 0.2, max: 3, step: 0.1, val: 1.0 }, p2: { label: '[A]₀ (M)', min: 1, max: 6, step: 0.5, val: 4 } };
    if (/bohr|orbital|quantum|atomic spectrum|hydrogen spectrum/.test(tl)) return { kind: 'bohr_levels', p1: { label: 'n₂', min: 2, max: 5, step: 1, val: 3 }, p2: { label: 'n₁', min: 1, max: 4, step: 1, val: 1 } };
    if (/mechanism|sn1|sn2|e1|e2|electrophilic|nucleophilic|substitution|elimination|addition|reaction|hydrocarbon|alkene|alkyne|haloalkane|alcohol|aldehyde|ketone|amine/.test(tl)) {
      return { kind: 'org_rxn_mech', p1: { label: 'E_a (kJ/mol)', min: 2, max: 10, step: 0.5, val: 6 }, p2: { label: 'ΔH shift', min: -3, max: 5, step: 0.5, val: 0.5 } };
    }
    return null;
  }

  // Mathematics
  if (/complex|argand|de moivre/.test(tl)) return { kind: 'complex_argand', p1: { label: '|z|', min: 1, max: 6, step: 0.5, val: 3.5 }, p2: { label: 'arg(z) (°)', min: 0, max: 360, step: 15, val: 45 } };
  if (/conic|parabola|ellipse|hyperbola|circle|eccentricity/.test(tl)) {
    const cv = /parabola/.test(tl) ? 'parabola' : (/hyperbola/.test(tl) ? 'hyperbola' : 'ellipse');
    return { kind: 'conic_section', variant: cv, p1: { label: 'Semi-axis a', min: 1.5, max: 5, step: 0.5, val: 3 }, p2: { label: 'e', min: 0.2, max: 1.8, step: 0.05, val: cv === 'parabola' ? 1.0 : (cv === 'hyperbola' ? 1.4 : 0.65) } };
  }
  if (/integral|area|differential equation/.test(tl)) return { kind: 'integral_area', p1: { label: 'Lower a', min: 0, max: 3, step: 0.5, val: 1 }, p2: { label: 'Upper b', min: 2, max: 6, step: 0.5, val: 4.5 } };
  if (/limit|continuity|differentiab|derivative|tangent|maxima|minima|rolle|mean value/.test(tl)) return { kind: 'deriv_tangent', p1: { label: 'Point x₀', min: -3.5, max: 3.5, step: 0.5, val: 1.5 }, p2: { label: 'Coeff', min: -3, max: 3, step: 0.5, val: 1 } };
  if (/trig|sine|cosine|inverse-trig/.test(tl)) return { kind: 'trig_unit', p1: { label: 'θ (°)', min: 0, max: 360, step: 15, val: 45 }, p2: { label: 'Amp', min: 0.5, max: 1.5, step: 0.1, val: 1 } };
  if (/straight-line|slope|intercept|locus|pair of lines/.test(tl)) return { kind: 'straight_line_2d', p1: { label: 'Slope m', min: -4, max: 4, step: 0.5, val: 1.5 }, p2: { label: 'Intercept c', min: -4, max: 4, step: 0.5, val: 1 } };
  if (/sequence|series|progression|\bap\b|\bgp\b|\bhp\b/.test(tl)) return { kind: 'sequence_ap_gp', p1: { label: 'First a₁', min: 1, max: 10, step: 1, val: 2 }, p2: { label: 'Diff d', min: 1, max: 6, step: 0.5, val: 3 } };
  if (/probab|bayes|binomial dist|random|bernoulli|statist|variance|mean/.test(tl)) return { kind: 'probability_dist', p1: { label: 'p (×0.1)', min: 1, max: 9, step: 0.5, val: 5 }, p2: { label: 'Trials n', min: 4, max: 10, step: 1, val: 8 } };
  if (/linear programming|lpp|feasible/.test(tl)) return { kind: 'lpp_feasible', p1: { label: 'c₁', min: 1, max: 10, step: 1, val: 4 }, p2: { label: 'c₂', min: 1, max: 10, step: 1, val: 3 } };
  if (/matri|determinant/.test(tl)) return { kind: 'matrix_transform', p1: { label: 'a₁₁', min: 0.5, max: 3, step: 0.2, val: 1.6 }, p2: { label: 'a₂₂', min: 0.5, max: 3, step: 0.2, val: 1.4 } };
  if (/inequalit|wavy/.test(tl)) return { kind: 'inequality_wavy', p1: { label: 'Root r₁', min: -4, max: 0, step: 0.5, val: -2 }, p2: { label: 'Root r₂', min: 0.5, max: 4, step: 0.5, val: 2 } };
  if (/\bset\b|sets|venn|relation|function/.test(tl)) return { kind: 'venn_sets', p1: { label: 'n(A)', min: 10, max: 60, step: 5, val: 35 }, p2: { label: 'n(B)', min: 10, max: 60, step: 5, val: 30 } };
  return null;
}

function classifyMindMap(ch, s, tEn, tHi, fxEn, termsEn, termsHi) {
  const tl = `${tEn} ${ch.id}`.toLowerCase();
  if (/classif|types|kinds|overview|pathway|mechanism|synthesis|preparation|reactions of|properties|hierarchy|rules|steps|methods|qualitative|metallurgy/.test(tl)) {
    const mode = /pathway|mechanism|synthesis|preparation|steps|methods|derivation/.test(tl) ? 'flow' : 'tree';
    const items = [
      { en: termsEn[0] || tEn.slice(0, 22), hi: termsHi[0] || tHi.slice(0, 22), sub: cleanTitle(ch.title?.en || '').slice(0, 20) },
      { en: termsEn[1] || 'Core Principle', hi: termsHi[1] || 'मुख्य नियम', sub: fxEn ? fxEn.slice(0, 20) : 'Key relation' },
      { en: termsEn[2] || 'Conditions / Cases', hi: termsHi[2] || 'शर्तें / स्थितियाँ', sub: 'Limits & constraints' },
      { en: termsEn[3] || 'Result / Outcome', hi: termsHi[3] || 'परिणाम / उपयोग', sub: 'JEE & NCERT focus' },
    ];
    return { mode, titleEn: tEn, titleHi: tHi, items };
  }
  return null;
}

function needs3DModel(ch, s, tEn) {
  const tl = `${tEn} ${ch.id}`.toLowerCase();
  const subj = ch.subject;
  if (subj === 'physics') {
    return /vector|cross product|projectile|pulley|atwood|incline|banked|circular|loop|pendulum|spring|collision|torque|moment of inertia|rolling|gyro|orbit|kepler|bernoulli|capillary|wave|dipole|field|gauss|capacitor|galvo|helix|cyclotron|solenoid|magnet|faraday|transformer|\bac\b|emw|optics|lens|prism|ydse|bohr|atom|nuclei|vernier|screw|car|motion-straight-line/.test(tl);
  }
  if (subj === 'chemistry') {
    return /vsepr|hybrid|orbital|molecular geometry|crystal|lattice|unit cell|\bcft\b|octahedral|tetrahedral|coordination|conformation|isomer|stereochem|titration|galvanic|electrochemical cell/.test(tl);
  }
  if (subj === 'maths') {
    return /three-dimensional|\b3d\b|vector|plane|line in space|conic|sphere|skew/.test(tl);
  }
  return false;
}

const audit = {
  totalChapters: chapters.length,
  totalTopics: 0,
  bySubject: {},
  counts: { d1: 0, d1Missing: 0, d2: 0, d2SkippedNotApplicable: 0, mm: 0, d3: 0, genericPlotCount: 0 },
  filesCreated: [],
  chapters: [],
};

const generatedFilesForLoader = [];
const dgPreCount = Object.create(null);
for (const ch of chapters) {
  for (const s of (ch.sections || [])) {
    if (s.dg) dgPreCount[s.dg] = (dgPreCount[s.dg] || 0) + 1;
  }
}

for (const ch of chapters) {
  const chDirRel = resolveChapterDir(ch);
  const chDirAbs = path.join(ROOT, chDirRel);
  const secs = ch.sections || [];

  const mod1D = [];
  const mod2D = [];
  const modMM = [];
  const mod3D = [];

  const chKey = `Class ${ch.cls} ${ch.subject}`;
  if (!audit.bySubject[chKey]) {
    audit.bySubject[chKey] = { chapters: 0, topics: 0, d1: 0, d1Missing: 0, d2: 0, d2NotApplicable: 0, mm: 0, d3: 0 };
  }
  audit.bySubject[chKey].chapters++;

  const chAudit = { id: ch.id, cls: ch.cls, subject: ch.subject, dir: chDirRel, topics: [] };

  secs.forEach((s, idx) => {
    audit.totalTopics++;
    audit.bySubject[chKey].topics++;

    const rawEn = (s.h && s.h.en) || `Topic ${idx + 1}`;
    const rawHi = (s.h && s.h.hi) || rawEn;
    const tEn = cleanTitle(rawEn);
    const tHi = cleanTitle(rawHi);
    const fxEn = extractFormula(s.body && s.body.en);
    const fxHi = extractFormula(s.body && s.body.hi) || fxEn;
    const termsEn = extractKeyTerms(s.body && s.body.en, tEn);
    const termsHi = extractKeyTerms(s.body && s.body.hi, tHi);
    const practiceOrIntroReason = isPracticeOrIntro(tEn, tHi);

    let hash = 2166136261;
    for (let i = 0; i < `${ch.id}:${tEn}:${idx}`.length; i++) {
      hash ^= `${ch.id}:${tEn}:${idx}`.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    hash = hash >>> 0;

    // 1. MANDATORY 1D DIAGRAM FOR EVERY TOPIC (0 missing)
    const cfg1 = classify1D(ch, s, tEn, tHi, fxEn, fxHi, termsEn, termsHi, hash);
    const k1 = `d1_${ch.id}_s${idx}`;
    mod1D.push({ key: k1, spec: cfg1 });
    s.d1 = k1;
    audit.counts.d1++;
    audit.bySubject[chKey].d1++;

    // 2. 2D INTERACTIVE (preserve bespoke i2d; assign only domain-accurate 2D; never force unrelated 2D)
    let d2Status = 'assigned';
    let d2SkipReason = null;
    if (dgPreCount[s.dg] === 1 && hasBespokeI2D(s.dg)) {
      audit.counts.d2++;
      audit.bySubject[chKey].d2++;
      d2Status = 'bespoke_preserved';
    } else if (practiceOrIntroReason) {
      s.dg = null;
      audit.counts.d2SkippedNotApplicable++;
      audit.bySubject[chKey].d2NotApplicable++;
      d2Status = 'not_applicable';
      d2SkipReason = practiceOrIntroReason;
    } else {
      const cfg2 = classify2D(ch, s, tEn, hash);
      if (cfg2) {
        const k2 = `dg_${ch.id}_s${idx}`;
        mod2D.push({
          key: k2,
          spec: {
            titleEn: tEn,
            titleHi: tHi,
            badge: `Class ${ch.cls} · ${ch.subject.toUpperCase()}`,
            formula: fxEn,
            kind: cfg2.kind,
            variant: cfg2.variant || 'default',
            p1: cfg2.p1,
            p2: cfg2.p2,
          },
        });
        s.dg = k2;
        audit.counts.d2++;
        audit.bySubject[chKey].d2++;
      } else {
        s.dg = null;
        audit.counts.d2SkippedNotApplicable++;
        audit.bySubject[chKey].d2NotApplicable++;
        d2Status = 'not_applicable';
        d2SkipReason = 'Purely conceptual/qualitative topic — 2D interactive plot not applicable (topic-specific 1D diagram provided)';
      }
    }

    // 3. MIND-MAP / FLOWCHART
    const cfgMM = practiceOrIntroReason ? null : classifyMindMap(ch, s, tEn, tHi, fxEn, termsEn, termsHi);
    if (cfgMM) {
      const kmm = `dm_${ch.id}_s${idx}`;
      modMM.push({ key: kmm, spec: cfgMM });
      s.dm = kmm;
      audit.counts.mm++;
      audit.bySubject[chKey].mm++;
    } else {
      s.dm = null;
    }

    // 4. 3D PBR (strictly spatial/molecular/apparatus + preserve Ch2 Car/Bike/Man Model)
    if (!practiceOrIntroReason && s.d3 && needs3DModel(ch, s, tEn)) {
      const base = (existingD3[s.d3] && existingD3[s.d3].baseKind) || s.d3;
      if (existingD3[s.d3] && existingD3[s.d3].objectPicker) {
        // Preserve Class 11 Physics Ch 2 Car/Bike/Man model untouched!
      } else {
        const k3 = `d3_${ch.id}_s${idx}`;
        mod3D.push({ key: k3, spec: { en: `3D · ${tEn}`, hi: `3D · ${tHi}`, baseKind: base, variant: 'default' } });
        s.d3 = k3;
      }
      audit.counts.d3++;
      audit.bySubject[chKey].d3++;
    } else {
      s.d3 = null;
    }

    chAudit.topics.push({
      idx,
      title: tEn,
      d1: !!s.d1,
      d1Kind: cfg1.kind,
      d2: !!s.dg,
      d2Status,
      d2SkipReason,
      mm: !!s.dm,
      d3: !!s.d3,
    });
  });

  if (mod1D.length) {
    const dir = path.join(chDirAbs, 'diagrams/1D');
    fs.mkdirSync(dir, { recursive: true });
    const fp = path.join(dir, 'chapter-1d.js');
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    const lines = mod1D.map(it => `  if(window.VENU_1D)window.VENU_1D.register(${JSON.stringify(it.key)},${JSON.stringify(it.spec)});`).join('\n');
    const secPatch = mod1D
      .map(it => {
        const idx = Number(it.key.split('_s').pop());
        return `  if(ch&&ch.sections&&ch.sections[${idx}])ch.sections[${idx}].d1=${JSON.stringify(it.key)};`;
      })
      .join('\n');
    fs.writeFileSync(fp, `(function(){\n'use strict';\n${lines}\n  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id===${JSON.stringify(ch.id)};});\n${secPatch}\n})();\n`);
    generatedFilesForLoader.push(rel);
    audit.filesCreated.push(rel);
  }

  if (mod2D.length) {
    const dir = path.join(chDirAbs, 'diagrams/2D');
    fs.mkdirSync(dir, { recursive: true });
    const fp = path.join(dir, 'chapter-2d.js');
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    const lines = mod2D.map(it => `  if(window.VENU_TOPIC_2D)window.VENU_TOPIC_2D.register(${JSON.stringify(it.key)},${JSON.stringify(it.spec)});`).join('\n');
    const secPatch = mod2D
      .map(it => {
        const idx = Number(it.key.split('_s').pop());
        return `  if(ch&&ch.sections&&ch.sections[${idx}])ch.sections[${idx}].dg=${JSON.stringify(it.key)};`;
      })
      .join('\n');
    fs.writeFileSync(fp, `(function(){\n'use strict';\n${lines}\n  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id===${JSON.stringify(ch.id)};});\n${secPatch}\n})();\n`);
    generatedFilesForLoader.push(rel);
    audit.filesCreated.push(rel);
  }

  if (modMM.length) {
    const dir = path.join(chDirAbs, 'diagrams/MindMap');
    fs.mkdirSync(dir, { recursive: true });
    const fp = path.join(dir, 'chapter-mindmap.js');
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    const lines = modMM.map(it => `  if(window.VENU_MINDMAP)window.VENU_MINDMAP.register(${JSON.stringify(it.key)},${JSON.stringify(it.spec)});`).join('\n');
    const secPatch = modMM
      .map(it => {
        const idx = Number(it.key.split('_s').pop());
        return `  if(ch&&ch.sections&&ch.sections[${idx}])ch.sections[${idx}].dm=${JSON.stringify(it.key)};`;
      })
      .join('\n');
    fs.writeFileSync(fp, `(function(){\n'use strict';\n${lines}\n  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id===${JSON.stringify(ch.id)};});\n${secPatch}\n})();\n`);
    generatedFilesForLoader.push(rel);
    audit.filesCreated.push(rel);
  }

  if (mod3D.length) {
    const dir = path.join(chDirAbs, 'diagrams/3D');
    fs.mkdirSync(dir, { recursive: true });
    const fp = path.join(dir, 'chapter-3d.js');
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    const lines = mod3D.map(it => `  if(window.VENU_TOPIC_3D)window.VENU_TOPIC_3D.register(${JSON.stringify(it.key)},${JSON.stringify(it.spec)});`).join('\n');
    const secPatch = mod3D
      .map(it => {
        const idx = Number(it.key.split('_s').pop());
        return `  if(ch&&ch.sections&&ch.sections[${idx}])ch.sections[${idx}].d3=${JSON.stringify(it.key)};`;
      })
      .join('\n');
    fs.writeFileSync(fp, `(function(){\n'use strict';\n${lines}\n  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id===${JSON.stringify(ch.id)};});\n${secPatch}\n})();\n`);
    generatedFilesForLoader.push(rel);
    audit.filesCreated.push(rel);
  }

  // Clear s.dg / s.d3 / s.dm where intentionally omitted so legacy defaults never leak through
  const non2dIdxs = chAudit.topics.filter(t => !t.d2).map(t => t.idx);
  const non3dIdxs = chAudit.topics.filter(t => !t.d3).map(t => t.idx);
  const nonMmIdxs = chAudit.topics.filter(t => !t.mm).map(t => t.idx);
  if (non2dIdxs.length || non3dIdxs.length || nonMmIdxs.length) {
    const dir = path.join(chDirAbs, 'diagrams');
    fs.mkdirSync(dir, { recursive: true });
    const fp = path.join(dir, 'chapter-policy.js');
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    fs.writeFileSync(
      fp,
      `(function(){\n'use strict';\n  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id===${JSON.stringify(ch.id)};});\n  if(!ch||!ch.sections)return;\n  ${JSON.stringify(non2dIdxs)}.forEach(function(i){var s=ch.sections[i];if(s){s.dg=null;}});\n  ${JSON.stringify(nonMmIdxs)}.forEach(function(i){var s=ch.sections[i];if(s){s.dm=null;}});\n  ${JSON.stringify(non3dIdxs)}.forEach(function(i){var s=ch.sections[i];if(s){s.d3=null;}});\n})();\n`
    );
    generatedFilesForLoader.push(rel);
    audit.filesCreated.push(rel);
  }

  audit.chapters.push(chAudit);
}

const newManifest = [...manifest, ...generatedFilesForLoader];
const newLoaderSrc = loaderSrc.replace(/var files=\[[\s\S]*?\];/, `var files=${JSON.stringify(newManifest, null, 2)};`);
fs.writeFileSync(loaderPath, newLoaderSrc, 'utf8');

fs.writeFileSync(path.join(ROOT, 'docs/step6_audit_data.json'), JSON.stringify(audit, null, 2));
console.log('STEP 6 Final Correction Generation Complete!');
console.log('Total Chapters:', audit.totalChapters, 'Total Topics:', audit.totalTopics);
console.log('Counts:', audit.counts);
console.log('By Subject:', audit.bySubject);
console.log('Diagram Files Created:', audit.filesCreated.length);
console.log('New Manifest Length:', newManifest.length);
