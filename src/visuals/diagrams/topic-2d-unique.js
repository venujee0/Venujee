// Topic-Specific 2D Diagram Generator for All 100 Chapters (Class 11 & 12: Physics, Chemistry, Mathematics)
// Ensures every concept section has its own unique, topic-tailored, bilingual (EN/HI) 2D SVG diagram under Point 9.
(function () {
  'use strict';

  var CH = window.VENU_CHAPTERS_DATA || [];
  var DG = window.VENU_DG || (window.VENU_DG = {});

  function escXml(s) {
    return String(s || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanTitle(s) {
    return String(s || '')
      .replace(/^\d+(?:\.\d+)*\.?\s*/, '')
      .replace(/\s*—\s*अवधारणा$/, '')
      .trim();
  }

  function trunc(s, n) {
    s = escXml(s);
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }

  function extractFormula(bodyHtml) {
    if (!bodyHtml) return '';
    var m = bodyHtml.match(/<div class="fx">([\s\S]*?)<\/div>/i);
    if (m && m[1]) {
      var txt = escXml(m[1]).split(';')[0].trim();
      if (txt.length > 54) txt = txt.slice(0, 53) + '…';
      return txt;
    }
    return '';
  }

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  var PALETTES = [
    { bg: '#f8fafc', border: '#cbd5e1', pri: '#2563eb', sec: '#0d9488', acc: '#d97706', soft: '#dbeafe' },
    { bg: '#f8fafc', border: '#cbd5e1', pri: '#0d9488', sec: '#7c3aed', acc: '#dc2626', soft: '#ccfbf1' },
    { bg: '#f8fafc', border: '#cbd5e1', pri: '#4f46e5', sec: '#059669', acc: '#ea580c', soft: '#e0e7ff' },
    { bg: '#f8fafc', border: '#cbd5e1', pri: '#0284c7', sec: '#db2777', acc: '#ca8a04', soft: '#e0f2fe' }
  ];

  function wrapSvg(title, formula, pal, body, footer) {
    var fText = formula || (footer || '');
    return '<svg class="diagram2d" viewBox="0 0 680 290" role="img" aria-label="' + trunc(title, 80) + '" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="6" y="6" width="668" height="278" rx="14" fill="' + pal.bg + '" stroke="' + pal.border + '" stroke-width="1.6"/>'
      + '<rect x="16" y="14" width="648" height="30" rx="8" fill="' + pal.soft + '"/>'
      + '<text x="340" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">' + trunc(title, 62) + '</text>'
      + '<g font-family="system-ui, -apple-system, sans-serif">' + body + '</g>'
      + (fText ? '<rect x="30" y="246" width="620" height="28" rx="7" fill="#ffffff" stroke="' + pal.border + '" stroke-width="1.2"/>'
        + '<text x="340" y="265" text-anchor="middle" font-size="12.5" font-weight="600" fill="' + pal.pri + '">' + trunc(fText, 76) + '</text>' : '')
      + '</svg>';
  }

  // --- Domain-Specific 2D SVG Builders ---
  function drawAxes(ox, oy, w, h, xl, yl) {
    return '<path d="M' + (ox - 10) + ' ' + oy + 'H' + (ox + w) + 'M' + ox + ' ' + (oy + 10) + 'V' + (oy - h) + '" stroke="#475569" stroke-width="1.8" fill="none"/>'
      + '<polygon points="' + (ox + w) + ',' + oy + ' ' + (ox + w - 7) + ',' + (oy - 4) + ' ' + (ox + w - 7) + ',' + (oy + 4) + '" fill="#475569"/>'
      + '<polygon points="' + ox + ',' + (oy - h) + ' ' + (ox - 4) + ',' + (oy - h + 7) + ' ' + (ox + 4) + ',' + (oy - h + 7) + '" fill="#475569"/>'
      + '<text x="' + (ox + w - 4) + '" y="' + (oy + 16) + '" font-size="12" font-weight="600" fill="#334155">' + xl + '</text>'
      + '<text x="' + (ox + 8) + '" y="' + (oy - h + 10) + '" font-size="12" font-weight="600" fill="#334155">' + yl + '</text>';
  }

  function buildBody(cat, hi, pal, h) {
    var v = h % 3;
    var ang = 28 + (h % 25);
    switch (cat) {
      case 'vector': {
        var ax = 170 + (h % 30), ay = 195, bx = 340 + (h % 40), by = 115 - (h % 20);
        return drawAxes(110, 215, 470, 150, 'x', 'y')
          + '<line x1="110" y1="215" x2="' + bx + '" y2="215" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<line x1="110" y1="215" x2="' + ax + '" y2="' + by + '" stroke="' + pal.sec + '" stroke-width="3"/>'
          + '<line x1="110" y1="215" x2="' + (ax + bx - 110) + '" y2="' + by + '" stroke="' + pal.acc + '" stroke-width="3.2" stroke-dasharray="6 3"/>'
          + '<text x="235" y="230" font-size="12" fill="' + pal.pri + '" font-weight="700">A</text>'
          + '<text x="132" y="148" font-size="12" fill="' + pal.sec + '" font-weight="700">B</text>'
          + '<text x="' + (ax + bx - 140) + '" y="' + (by - 8) + '" font-size="12.5" fill="' + pal.acc + '" font-weight="700">' + (hi ? 'परिणामी R' : 'Resultant R') + '</text>'
          + '<path d="M150 215 A40 40 0 0 0 138 182" fill="none" stroke="#64748b" stroke-width="1.5"/>'
          + '<text x="158" y="198" font-size="11" fill="#334155">θ=' + ang + '°</text>';
      }
      case 'projectile': {
        var d = '';
        for (var i = 0; i <= 40; i++) {
          var t = i / 40, px = 110 + t * 440, py = 215 - 145 * 4 * t * (1 - t);
          d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1) + ' ';
        }
        return drawAxes(110, 215, 470, 155, 'x (R)', 'y (H)')
          + '<path d="' + d + '" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<line x1="330" y1="70" x2="330" y2="215" stroke="' + pal.sec + '" stroke-dasharray="4 4" stroke-width="1.6"/>'
          + '<circle cx="330" cy="70" r="5" fill="' + pal.acc + '"/>'
          + '<text x="338" y="68" font-size="12" font-weight="700" fill="' + pal.acc + '">H_max (v_y = 0)</text>'
          + '<text x="515" y="205" font-size="12" font-weight="700" fill="' + pal.pri + '">R</text>'
          + '<line x1="110" y1="215" x2="180" y2="145" stroke="' + pal.acc + '" stroke-width="2.4"/>'
          + '<text x="172" y="140" font-size="12" font-weight="700" fill="' + pal.acc + '">u, θ=' + ang + '°</text>';
      }
      case 'circular': {
        return '<circle cx="240" cy="145" r="72" fill="none" stroke="' + pal.pri + '" stroke-width="2.5" stroke-dasharray="5 3"/>'
          + '<circle cx="240" cy="145" r="5" fill="#0f172a"/>'
          + '<circle cx="298" cy="102" r="9" fill="' + pal.acc + '"/>'
          + '<line x1="298" y1="102" x2="255" y2="134" stroke="' + pal.sec + '" stroke-width="2.8"/>'
          + '<line x1="298" y1="102" x2="342" y2="155" stroke="' + pal.pri + '" stroke-width="2.6"/>'
          + '<text x="255" y="114" font-size="11.5" font-weight="700" fill="' + pal.sec + '">a_c = v²/r</text>'
          + '<text x="346" y="158" font-size="11.5" font-weight="700" fill="' + pal.pri + '">v = ωr</text>'
          + '<rect x="420" y="75" width="215" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="528" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'अभिकेंद्रीय बल' : 'Centripetal Dynamics') + '</text>'
          + '<text x="528" y="132" text-anchor="middle" font-size="12" fill="' + pal.pri + '">F_c = m v² / r = m ω² r</text>'
          + '<text x="528" y="160" text-anchor="middle" font-size="12" fill="' + pal.sec + '">a_t = dv/dt = α r</text>'
          + '<text x="528" y="188" text-anchor="middle" font-size="12" fill="' + pal.acc + '">a_net = √(a_c² + a_t²)</text>';
      }
      case 'fbd': {
        return '<polygon points="120,215 390,215 390,95" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>'
          + '<rect x="242" y="116" width="50" height="32" rx="4" transform="rotate(-24 267 132)" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2"/>'
          + '<line x1="267" y1="132" x2="267" y2="200" stroke="' + pal.acc + '" stroke-width="2.5"/>'
          + '<line x1="267" y1="132" x2="238" y2="68" stroke="' + pal.sec + '" stroke-width="2.5"/>'
          + '<line x1="267" y1="132" x2="325" y2="106" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<text x="275" y="198" font-size="12" font-weight="700" fill="' + pal.acc + '">mg</text>'
          + '<text x="225" y="66" font-size="12" font-weight="700" fill="' + pal.sec + '">N</text>'
          + '<text x="330" y="106" font-size="12" font-weight="700" fill="' + pal.pri + '">f / T</text>'
          + '<rect x="425" y="75" width="210" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="530" y="105" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'संतुलन व गति समीकरण' : 'Free Body Equations') + '</text>'
          + '<text x="530" y="135" text-anchor="middle" font-size="12" fill="' + pal.pri + '">N = mg cos θ</text>'
          + '<text x="530" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">mg sin θ − f = ma</text>'
          + '<text x="530" y="189" text-anchor="middle" font-size="12" fill="' + pal.acc + '">f_max = μ_s N</text>';
      }
      case 'workenergy': {
        return drawAxes(95, 215, 270, 150, 'x', 'F(x), U(x)')
          + '<path d="M115 215 L115 110 C175 95 250 155 320 120 L320 215 Z" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<text x="215" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + pal.pri + '">W = ∫ F·dx</text>'
          + '<rect x="405" y="72" width="235" height="150" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="522" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'कार्य-ऊर्जा प्रमेय' : 'Work-Energy Theorem') + '</text>'
          + '<text x="522" y="132" text-anchor="middle" font-size="12" fill="' + pal.pri + '">W_total = ΔK = K_f − K_i</text>'
          + '<text x="522" y="160" text-anchor="middle" font-size="12" fill="' + pal.sec + '">F_cons = −dU/dx</text>'
          + '<text x="522" y="188" text-anchor="middle" font-size="12" fill="' + pal.acc + '">K + U = Constant</text>';
      }
      case 'collision': {
        return '<rect x="85" y="65" width="510" height="75" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<circle cx="170" cy="102" r="20" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.2"/><text x="170" y="107" text-anchor="middle" font-size="12" font-weight="700">m₁</text>'
          + '<line x1="192" y1="102" x2="245" y2="102" stroke="' + pal.pri + '" stroke-width="2.5"/><text x="218" y="94" text-anchor="middle" font-size="11.5" fill="' + pal.pri + '">u₁</text>'
          + '<circle cx="380" cy="102" r="24" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2.2"/><text x="380" y="107" text-anchor="middle" font-size="12" font-weight="700">m₂</text>'
          + '<text x="510" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">' + (hi ? 'टक्कर से पहले' : 'Before Impact') + '</text>'
          + '<rect x="85" y="155" width="510" height="75" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<circle cx="230" cy="192" r="20" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.2"/><text x="230" y="197" text-anchor="middle" font-size="12" font-weight="700">m₁</text>'
          + '<circle cx="350" cy="192" r="24" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2.2"/><text x="350" y="197" text-anchor="middle" font-size="12" font-weight="700">m₂</text>'
          + '<line x1="376" y1="192" x2="438" y2="192" stroke="' + pal.sec + '" stroke-width="2.5"/><text x="406" y="184" text-anchor="middle" font-size="11.5" fill="' + pal.sec + '">v₂</text>'
          + '<text x="515" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.acc + '">e = (v₂−v₁)/(u₁−u₂)</text>';
      }
      case 'rotation': {
        return '<circle cx="220" cy="145" r="68" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<circle cx="220" cy="145" r="6" fill="#0f172a"/>'
          + '<line x1="220" y1="145" x2="288" y2="145" stroke="' + pal.sec + '" stroke-width="2.2"/>'
          + '<line x1="288" y1="145" x2="288" y2="85" stroke="' + pal.acc + '" stroke-width="2.8"/>'
          + '<text x="255" y="160" font-size="12" font-weight="700" fill="' + pal.sec + '">R</text>'
          + '<text x="296" y="96" font-size="12" font-weight="700" fill="' + pal.acc + '">F, v=ωR</text>'
          + '<path d="M180 98 A55 55 0 0 1 260 98" fill="none" stroke="' + pal.pri + '" stroke-width="2.2"/>'
          + '<text x="220" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.pri + '">ω, α</text>'
          + '<rect x="360" y="72" width="275" height="150" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="497" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'घूर्णन गतिकी' : 'Rotational Dynamics') + '</text>'
          + '<text x="497" y="130" text-anchor="middle" font-size="12" fill="' + pal.pri + '">τ = r × F = I α</text>'
          + '<text x="497" y="158" text-anchor="middle" font-size="12" fill="' + pal.sec + '">L = I ω = r × p</text>'
          + '<text x="497" y="186" text-anchor="middle" font-size="12" fill="' + pal.acc + '">K_roll = ½mv²(1 + k²/R²)</text>';
      }
      case 'gravitation': {
        return '<ellipse cx="260" cy="145" rx="150" ry="72" fill="none" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<circle cx="190" cy="145" r="18" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>'
          + '<circle cx="388" cy="105" r="9" fill="' + pal.sec + '"/>'
          + '<line x1="190" y1="145" x2="388" y2="105" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.6"/>'
          + '<text x="190" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">M (Focus)</text>'
          + '<text x="398" y="95" font-size="11.5" font-weight="700" fill="' + pal.sec + '">m, v_orb</text>'
          + '<rect x="440" y="75" width="205" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="542" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'गुरुत्वाकर्षण व कक्षा' : 'Orbital & Field Laws') + '</text>'
          + '<text x="542" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">F = G M m / r²</text>'
          + '<text x="542" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">v_esc = √(2GM/R)</text>'
          + '<text x="542" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">T² ∝ a³ (Kepler III)</text>';
      }
      case 'solids': {
        return drawAxes(95, 215, 260, 150, 'Strain (ε)', 'Stress (σ)')
          + '<path d="M95 215 L175 115 Q220 92 265 110 Q295 125 320 135" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<circle cx="175" cy="115" r="4.5" fill="' + pal.sec + '"/><text x="178" y="106" font-size="11" font-weight="700" fill="' + pal.sec + '">P (Yield)</text>'
          + '<circle cx="320" cy="135" r="4.5" fill="' + pal.acc + '"/><text x="305" y="153" font-size="11" font-weight="700" fill="' + pal.acc + '">Fracture</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'प्रत्यास्थता गुणांक' : 'Elastic Moduli') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">Y = (F/A) / (ΔL/L)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">B = −ΔP / (ΔV/V)</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">u = ½ σ ε = ½ Y ε²</text>';
      }
      case 'fluid': {
        return '<path d="M75 100 L210 100 L260 125 L340 125 L390 100 L530 100 L530 185 L390 185 L340 160 L260 160 L210 185 L75 185 Z" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<line x1="110" y1="142" x2="495" y2="142" stroke="' + pal.sec + '" stroke-dasharray="6 4" stroke-width="2"/>'
          + '<text x="145" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">A₁, P₁, v₁</text>'
          + '<text x="300" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.acc + '">A₂, v₂↑, P₂↓</text>'
          + '<text x="300" y="215" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + pal.pri + '">A₁v₁ = A₂v₂  |  P + ½ρv² + ρgh = Const</text>';
      }
      case 'thermal': {
        return drawAxes(95, 215, 270, 150, 'x / Q', 'T (K)')
          + '<path d="M105 195 L165 155 L220 155 L285 100 L335 100" fill="none" stroke="' + pal.acc + '" stroke-width="3"/>'
          + '<text x="192" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="' + pal.pri + '">mL_f</text>'
          + '<text x="310" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="' + pal.sec + '">mL_v</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'ऊष्मा एवं प्रसार' : 'Thermal Physics') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">dQ/dt = −kA (dT/dx)</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">ΔL = L α ΔT  ;  γ = 3α</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">E = σ e A T⁴ (Stefan)</text>';
      }
      case 'thermo_pv': {
        return drawAxes(95, 215, 270, 150, 'V', 'P')
          + '<path d="M125 85 Q185 160 325 185" fill="none" stroke="' + pal.pri + '" stroke-width="2.8"/>'
          + '<path d="M125 85 Q165 180 280 202" fill="none" stroke="' + pal.acc + '" stroke-width="2.8"/>'
          + '<text x="315" y="175" font-size="11.5" font-weight="700" fill="' + pal.pri + '">Isothermal</text>'
          + '<text x="275" y="210" font-size="11.5" font-weight="700" fill="' + pal.acc + '">Adiabatic</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'ऊष्मागतिकी चक्र' : 'Thermodynamics') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">ΔQ = ΔU + ΔW</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">W = ∫ P dV</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">η = 1 − T₂/T₁</text>';
      }
      case 'ktg': {
        return drawAxes(95, 215, 270, 150, 'v', 'f(v)')
          + '<path d="M100 215 Q165 75 215 110 Q270 165 345 210" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.8"/>'
          + '<line x1="175" y1="95" x2="175" y2="215" stroke="' + pal.acc + '" stroke-dasharray="4 3" stroke-width="1.8"/>'
          + '<text x="175" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="' + pal.acc + '">v_mp &lt; v_avg &lt; v_rms</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'अणुगति सिद्धांत' : 'Kinetic Theory') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">PV = ⅓ m N v²_rms</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">v_rms = √(3RT/M)</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">U = (f/2) n R T</text>';
      }
      case 'shm': {
        var wd = '';
        for (var j = 0; j <= 50; j++) {
          var sx = 95 + j * 5.4, sy = 145 - 52 * Math.sin((j / 50) * 2 * Math.PI + v);
          wd += (j ? 'L' : 'M') + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' ';
        }
        return drawAxes(95, 145, 285, 75, 't', 'x(t)')
          + '<path d="' + wd + '" fill="none" stroke="' + pal.pri + '" stroke-width="2.8"/>'
          + '<text x="125" y="84" font-size="11.5" font-weight="700" fill="' + pal.sec + '">+A</text>'
          + '<text x="125" y="210" font-size="11.5" font-weight="700" fill="' + pal.sec + '">−A</text>'
          + '<rect x="405" y="75" width="235" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="522" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'सरल आवर्त गति' : 'SHM & Oscillations') + '</text>'
          + '<text x="522" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">a = −ω² x ; T = 2π√(m/k)</text>'
          + '<text x="522" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">v = ω √(A² − x²)</text>'
          + '<text x="522" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">E = ½ k A² = K + U</text>';
      }
      case 'wave': {
        var w1 = '', w2 = '';
        for (var k = 0; k <= 50; k++) {
          var wx = 95 + k * 5.6, wy1 = 145 - 48 * Math.sin((k / 50) * 3 * Math.PI), wy2 = 145 + 48 * Math.sin((k / 50) * 3 * Math.PI);
          w1 += (k ? 'L' : 'M') + wx.toFixed(1) + ' ' + wy1.toFixed(1) + ' ';
          w2 += (k ? 'L' : 'M') + wx.toFixed(1) + ' ' + wy2.toFixed(1) + ' ';
        }
        return '<line x1="95" y1="145" x2="375" y2="145" stroke="#64748b" stroke-width="1.5"/>'
          + '<path d="' + w1 + '" fill="none" stroke="' + pal.pri + '" stroke-width="2.6"/>'
          + '<path d="' + w2 + '" fill="none" stroke="' + pal.sec + '" stroke-dasharray="4 3" stroke-width="2.2"/>'
          + '<text x="142" y="88" font-size="11.5" font-weight="700" fill="' + pal.acc + '">Antinode</text>'
          + '<text x="190" y="165" font-size="11.5" font-weight="700" fill="#0f172a">Node</text>'
          + '<rect x="405" y="75" width="235" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="522" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'तरंग एवं ध्वनि' : 'Waves & Acoustics') + '</text>'
          + '<text x="522" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">y = A sin(kx − ωt)</text>'
          + '<text x="522" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">v = f λ = √(T/μ)</text>'
          + '<text x="522" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">f_beat = |f₁ − f₂|</text>';
      }
      case 'electrostatics': {
        return '<circle cx="170" cy="145" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/><text x="170" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">+q</text>'
          + '<circle cx="330" cy="145" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="330" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">−q</text>'
          + '<line x1="188" y1="145" x2="312" y2="145" stroke="' + pal.acc + '" stroke-width="2.2"/>'
          + '<path d="M182 132 Q250 75 318 132" fill="none" stroke="' + pal.pri + '" stroke-width="1.8"/>'
          + '<path d="M182 158 Q250 215 318 158" fill="none" stroke="' + pal.pri + '" stroke-width="1.8"/>'
          + '<rect x="405" y="75" width="235" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="522" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'स्थिरवैद्युत क्षेत्र' : 'Electrostatics & Flux') + '</text>'
          + '<text x="522" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">E = kq / r²</text>'
          + '<text x="522" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">∮ E·dA = q_in / ε₀</text>'
          + '<text x="522" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">τ = p × E</text>';
      }
      case 'capacitor': {
        return '<line x1="95" y1="145" x2="185" y2="145" stroke="#334155" stroke-width="2.5"/>'
          + '<rect x="185" y="85" width="12" height="120" fill="' + pal.pri + '"/>'
          + '<rect x="255" y="85" width="12" height="120" fill="' + pal.sec + '"/>'
          + '<rect x="202" y="92" width="48" height="106" fill="' + pal.soft + '" stroke="' + pal.acc + '" stroke-dasharray="4 3"/>'
          + '<line x1="267" y1="145" x2="355" y2="145" stroke="#334155" stroke-width="2.5"/>'
          + '<text x="226" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.acc + '">K (d)</text>'
          + '<text x="172" y="96" font-size="12" font-weight="700" fill="' + pal.pri + '">+Q</text>'
          + '<text x="274" y="96" font-size="12" font-weight="700" fill="' + pal.sec + '">−Q</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'संधारित्र व विभव' : 'Potential & Capacitance') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">C = K ε₀ A / d</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">U = ½ C V² = Q²/(2C)</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">E = −dV/dr</text>';
      }
      case 'circuit': {
        return '<rect x="110" y="85" width="240" height="120" fill="none" stroke="#334155" stroke-width="2.4"/>'
          + '<rect x="180" y="74" width="60" height="22" rx="4" fill="#fff" stroke="' + pal.pri + '" stroke-width="2"/><text x="210" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.pri + '">R₁</text>'
          + '<rect x="180" y="194" width="60" height="22" rx="4" fill="#fff" stroke="' + pal.sec + '" stroke-width="2"/><text x="210" y="209" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.sec + '">R₂</text>'
          + '<line x1="96" y1="138" x2="124" y2="138" stroke="' + pal.acc + '" stroke-width="3.5"/><line x1="102" y1="150" x2="118" y2="150" stroke="' + pal.acc + '" stroke-width="2.5"/>'
          + '<text x="86" y="148" font-size="12" font-weight="700" fill="' + pal.acc + '">E</text>'
          + '<text x="360" y="148" font-size="12" font-weight="700" fill="' + pal.pri + '">I</text>'
          + '<rect x="405" y="75" width="235" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="522" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'विद्युत परिपथ नियम' : 'DC Circuit Laws') + '</text>'
          + '<text x="522" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">V = I R ; R = ρ L / A</text>'
          + '<text x="522" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">ΣI = 0 ; ΣΔV = 0 (KVL)</text>'
          + '<text x="522" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">P = I²R = V²/R</text>';
      }
      case 'magnetism': {
        return '<circle cx="220" cy="145" r="65" fill="none" stroke="' + pal.pri + '" stroke-width="2.6"/>'
          + '<circle cx="220" cy="145" r="4" fill="#0f172a"/>'
          + '<circle cx="285" cy="145" r="8" fill="' + pal.acc + '"/><text x="302" y="149" font-size="12" font-weight="700" fill="' + pal.acc + '">q, v</text>'
          + '<line x1="285" y1="145" x2="235" y2="145" stroke="' + pal.sec + '" stroke-width="2.5"/><text x="255" y="135" font-size="11.5" font-weight="700" fill="' + pal.sec + '">F_B</text>'
          + '<text x="150" y="100" font-size="13" font-weight="700" fill="' + pal.pri + '">⊗ B_in</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'चुंबकीय बल व क्षेत्र' : 'Magnetic Force & Field') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">F = q(v × B) = I(L × B)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">r = mv/(qB) ; T = 2πm/(qB)</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">∮ B·dl = μ₀ I_enc</text>';
      }
      case 'emi_ac': {
        return drawAxes(95, 195, 250, 120, 'R / ω', 'V / X')
          + '<line x1="95" y1="195" x2="265" y2="195" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<line x1="95" y1="195" x2="95" y2="95" stroke="' + pal.sec + '" stroke-width="3"/>'
          + '<line x1="95" y1="195" x2="265" y2="95" stroke="' + pal.acc + '" stroke-width="2.8" stroke-dasharray="5 3"/>'
          + '<text x="225" y="210" font-size="11.5" font-weight="700" fill="' + pal.pri + '">V_R (I·R)</text>'
          + '<text x="103" y="92" font-size="11.5" font-weight="700" fill="' + pal.sec + '">V_L − V_C</text>'
          + '<text x="225" y="106" font-size="11.5" font-weight="700" fill="' + pal.acc + '">V_net = I Z</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'प्रेरण व प्रत्यावर्ती धारा' : 'EMI & AC Phasor') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">ε = −dΦ_B/dt = −L dI/dt</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">Z = √(R² + (X_L − X_C)²)</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">ω₀ = 1/√(LC) ; cos φ = R/Z</text>';
      }
      case 'ray_optics': {
        return '<line x1="80" y1="145" x2="400" y2="145" stroke="#475569" stroke-width="1.6"/>'
          + '<ellipse cx="240" cy="145" rx="14" ry="70" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.2"/>'
          + '<line x1="130" y1="145" x2="130" y2="95" stroke="#0f172a" stroke-width="3"/>'
          + '<polyline points="130,95 240,95 365,175" fill="none" stroke="' + pal.acc + '" stroke-width="2.2"/>'
          + '<line x1="130" y1="95" x2="365" y2="175" stroke="' + pal.sec + '" stroke-width="2"/>'
          + '<line x1="365" y1="145" x2="365" y2="175" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<text x="125" y="162" font-size="11.5" font-weight="700">O</text><text x="295" y="162" font-size="11.5" font-weight="700">F</text><text x="362" y="138" font-size="11.5" font-weight="700">I</text>'
          + '<rect x="420" y="75" width="220" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="530" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'किरण प्रकाशिकी' : 'Ray Optics') + '</text>'
          + '<text x="530" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">1/f = 1/v − 1/u</text>'
          + '<text x="530" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">n₁ sin i = n₂ sin r</text>'
          + '<text x="530" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">m = h_i/h_o = v/u</text>';
      }
      case 'wave_optics': {
        return '<line x1="140" y1="70" x2="140" y2="128" stroke="#0f172a" stroke-width="4"/>'
          + '<line x1="140" y1="136" x2="140" y2="154" stroke="#0f172a" stroke-width="4"/>'
          + '<line x1="140" y1="162" x2="140" y2="220" stroke="#0f172a" stroke-width="4"/>'
          + '<line x1="340" y1="70" x2="340" y2="220" stroke="#334155" stroke-width="3"/>'
          + '<line x1="140" y1="132" x2="340" y2="105" stroke="' + pal.pri + '" stroke-width="2"/>'
          + '<line x1="140" y1="158" x2="340" y2="105" stroke="' + pal.sec + '" stroke-width="2"/>'
          + '<text x="115" y="135" font-size="11.5" font-weight="700">S₁</text><text x="115" y="162" font-size="11.5" font-weight="700">S₂</text>'
          + '<text x="348" y="109" font-size="11.5" font-weight="700" fill="' + pal.acc + '">P (Δx)</text>'
          + '<rect x="405" y="75" width="235" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="522" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'व्यतिकरण व विवर्तन' : 'Wave Optics') + '</text>'
          + '<text x="522" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">Δx = d sin θ = n λ</text>'
          + '<text x="522" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">β = λ D / d</text>'
          + '<text x="522" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">I = I₀ cos²(φ/2)</text>';
      }
      case 'modern': {
        return drawAxes(95, 205, 255, 130, 'ν / A', 'K_max / BE')
          + '<line x1="155" y1="205" x2="310" y2="85" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<circle cx="155" cy="205" r="4.5" fill="' + pal.acc + '"/>'
          + '<text x="155" y="222" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.acc + '">ν₀</text>'
          + '<text x="240" y="120" font-size="11.5" font-weight="700" fill="' + pal.pri + '">Slope = h</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'आधुनिक भौतिकी' : 'Quantum & Nuclear') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">K_max = hν − φ₀</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">λ = h / p ; E_n = −13.6/n² eV</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">N = N₀ e^(−λt)</text>';
      }
      case 'semi': {
        return drawAxes(185, 155, 145, 85, 'V', 'I')
          + '<line x1="75" y1="155" x2="185" y2="155" stroke="#475569" stroke-width="1.6"/>'
          + '<line x1="185" y1="155" x2="185" y2="215" stroke="#475569" stroke-width="1.6"/>'
          + '<path d="M185 155 L220 154 Q245 148 265 85" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<path d="M185 155 L110 158 L95 208" fill="none" stroke="' + pal.acc + '" stroke-width="2.6"/>'
          + '<text x="268" y="88" font-size="11.5" font-weight="700" fill="' + pal.pri + '">Forward</text>'
          + '<text x="102" y="212" font-size="11.5" font-weight="700" fill="' + pal.acc + '">V_Z</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'अर्धचालक इलेक्ट्रॉनिकी' : 'Semiconductors & Gates') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">n_e n_h = n_i²</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">I = I₀(e^(V/ηV_T) − 1)</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">AND · OR · NOT · NAND</text>';
      }
      case 'chem_mole': {
        return '<circle cx="225" cy="95" r="32" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.2"/><text x="225" y="99" text-anchor="middle" font-size="12" font-weight="700">Mass (g)</text>'
          + '<circle cx="135" cy="190" r="32" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2.2"/><text x="135" y="194" text-anchor="middle" font-size="12" font-weight="700">Moles (n)</text>'
          + '<circle cx="315" cy="190" r="32" fill="#fef3c7" stroke="' + pal.acc + '" stroke-width="2.2"/><text x="315" y="194" text-anchor="middle" font-size="12" font-weight="700">N (N_A)</text>'
          + '<line x1="202" y1="118" x2="158" y2="165" stroke="#475569" stroke-width="2"/>'
          + '<line x1="248" y1="118" x2="292" y2="165" stroke="#475569" stroke-width="2"/>'
          + '<line x1="167" y1="190" x2="283" y2="190" stroke="#475569" stroke-width="2"/>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'मोल एवं रससमीकरणमिति' : 'Mole & Stoichiometry') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">n = w / M = N / N_A</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">M₁V₁ = M₂V₂ ; X_i = n_i/Σn</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">ΔT_b = i K_b m</text>';
      }
      case 'chem_atom': {
        return '<circle cx="215" cy="145" r="70" fill="none" stroke="' + pal.pri + '" stroke-dasharray="4 3" stroke-width="2"/>'
          + '<circle cx="215" cy="145" r="46" fill="none" stroke="' + pal.sec + '" stroke-width="2"/>'
          + '<circle cx="215" cy="145" r="22" fill="none" stroke="' + pal.acc + '" stroke-width="2"/>'
          + '<circle cx="215" cy="145" r="6" fill="#dc2626"/>'
          + '<circle cx="285" cy="145" r="5" fill="' + pal.pri + '"/>'
          + '<line x1="261" y1="145" x2="237" y2="145" stroke="#dc2626" stroke-width="2.2"/>'
          + '<text x="288" y="135" font-size="11.5" font-weight="700" fill="' + pal.pri + '">n=3→2</text>'
          + '<rect x="385" y="75" width="255" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="512" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'परमाणु संरचना व कक्षक' : 'Atomic Structure & Orbitals') + '</text>'
          + '<text x="512" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">E_n = −13.6 Z²/n² eV</text>'
          + '<text x="512" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">r_n = 0.529 n²/Z Å</text>'
          + '<text x="512" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">Nodes = n − 1 (Radial: n−l−1)</text>';
      }
      case 'chem_periodicity': {
        return '<rect x="85" y="75" width="275" height="145" rx="10" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2"/>'
          + '<line x1="115" y1="108" x2="330" y2="108" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<polygon points="335,108 325,103 325,113" fill="' + pal.pri + '"/>'
          + '<text x="222" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.pri + '">Across Period: IE↑, EN↑, r↓</text>'
          + '<line x1="120" y1="125" x2="120" y2="200" stroke="' + pal.sec + '" stroke-width="3"/>'
          + '<polygon points="120,205 115,195 125,195" fill="' + pal.sec + '"/>'
          + '<text x="235" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.sec + '">Down Group: r↑, IE↓, Metallic↑</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'आवर्त सारणी के गुणधर्म' : 'Periodic Trends') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">Z_eff = Z − σ (Slater)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">IE: Be &gt; B , N &gt; O</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">EA: Cl &gt; F &gt; Br &gt; I</text>';
      }
      case 'chem_bonding': {
        return '<circle cx="220" cy="145" r="22" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.4"/><text x="220" y="150" text-anchor="middle" font-size="13" font-weight="700">A</text>'
          + '<line x1="220" y1="123" x2="220" y2="82" stroke="#334155" stroke-width="2.5"/>'
          + '<line x1="201" y1="158" x2="155" y2="195" stroke="#334155" stroke-width="2.5"/>'
          + '<line x1="239" y1="158" x2="285" y2="195" stroke="#334155" stroke-width="2.5"/>'
          + '<circle cx="220" cy="76" r="11" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2"/><text x="220" y="80" text-anchor="middle" font-size="11" font-weight="700">B</text>'
          + '<circle cx="150" cy="200" r="11" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2"/><text x="150" y="204" text-anchor="middle" font-size="11" font-weight="700">B</text>'
          + '<circle cx="290" cy="200" r="11" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2"/><text x="290" y="204" text-anchor="middle" font-size="11" font-weight="700">B</text>'
          + '<text x="256" y="138" font-size="11.5" font-weight="700" fill="' + pal.acc + '">109.5°/120°</text>'
          + '<rect x="385" y="75" width="255" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="512" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'आबंधन, VSEPR व MOT' : 'Bonding, VSEPR & MOT') + '</text>'
          + '<text x="512" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">SN = ½(V + M − C + A)</text>'
          + '<text x="512" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">BO = ½(N_b − N_a)</text>'
          + '<text x="512" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">μ = q × d (Debye)</text>';
      }
      case 'chem_thermo': {
        return drawAxes(95, 215, 270, 150, 'Reaction Coord', 'H / G')
          + '<path d="M105 170 L165 170 Q215 70 265 195 L345 195" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<line x1="165" y1="170" x2="265" y2="170" stroke="#64748b" stroke-dasharray="4 3"/>'
          + '<text x="215" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="' + pal.acc + '">E_a</text>'
          + '<text x="285" y="186" font-size="11" font-weight="700" fill="' + pal.sec + '">ΔH &lt; 0</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'रासायनिक ऊष्मागतिकी' : 'Chem Thermodynamics') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">ΔG = ΔH − T ΔS</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">ΔH = ΔU + Δn_g R T</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">ΔG° = −RT ln K</text>';
      }
      case 'chem_eq': {
        return drawAxes(95, 215, 270, 150, 'V_base (mL)', 'pH')
          + '<path d="M105 195 Q185 188 215 140 Q235 85 335 80" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<circle cx="220" cy="130" r="5" fill="' + pal.acc + '"/>'
          + '<text x="232" y="134" font-size="11" font-weight="700" fill="' + pal.acc + '">Eq. Pt</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'रासायनिक व आयनिक साम्य' : 'Equilibrium & pH') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">K_p = K_c (RT)^Δn_g</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">pH = pK_a + log([A⁻]/[HA])</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">K_sp = x^x y^y S^(x+y)</text>';
      }
      case 'chem_redox_echem': {
        return '<rect x="85" y="95" width="90" height="105" rx="8" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2"/>'
          + '<rect x="245" y="95" width="90" height="105" rx="8" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2"/>'
          + '<path d="M155 120 L155 75 L265 75 L265 120" fill="none" stroke="' + pal.acc + '" stroke-width="3"/>'
          + '<line x1="115" y1="110" x2="115" y2="185" stroke="#475569" stroke-width="6"/>'
          + '<line x1="305" y1="110" x2="305" y2="185" stroke="#b45309" stroke-width="6"/>'
          + '<text x="130" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.pri + '">Anode (−)</text>'
          + '<text x="290" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.sec + '">Cathode (+)</text>'
          + '<text x="210" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="' + pal.acc + '">Salt Bridge</text>'
          + '<rect x="385" y="75" width="255" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="512" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'विद्युत रसायन व रेडॉक्स' : 'Redox & Electrochemistry') + '</text>'
          + '<text x="512" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">E = E° − (0.0591/n) log Q</text>'
          + '<text x="512" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">ΔG° = −n F E°_cell</text>'
          + '<text x="512" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">Λ°_m = ν₊λ°₊ + ν₋λ°₋</text>';
      }
      case 'chem_kinetics': {
        return drawAxes(95, 215, 270, 150, 't / (1/T)', '[A] / ln k')
          + '<path d="M105 90 Q175 165 340 205" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<line x1="105" y1="100" x2="320" y2="195" stroke="' + pal.acc + '" stroke-dasharray="5 3" stroke-width="2.2"/>'
          + '<text x="225" y="128" font-size="11.5" font-weight="700" fill="' + pal.pri + '">[A] = [A]₀ e^(−kt)</text>'
          + '<rect x="400" y="75" width="240" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="520" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'रासायनिक बलगतिकी' : 'Chemical Kinetics') + '</text>'
          + '<text x="520" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">k = (2.303/t) log([A]₀/[A])</text>'
          + '<text x="520" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">t_1/2 = 0.693 / k (1st)</text>'
          + '<text x="520" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">k = A e^(−E_a/RT)</text>';
      }
      case 'chem_coord': {
        return '<line x1="100" y1="145" x2="175" y2="145" stroke="#334155" stroke-width="2.5"/>'
          + '<line x1="230" y1="95" x2="325" y2="95" stroke="' + pal.acc + '" stroke-width="2.8"/>'
          + '<line x1="230" y1="195" x2="325" y2="195" stroke="' + pal.pri + '" stroke-width="2.8"/>'
          + '<line x1="175" y1="145" x2="230" y2="95" stroke="#94a3b8" stroke-dasharray="4 3"/>'
          + '<line x1="175" y1="145" x2="230" y2="195" stroke="#94a3b8" stroke-dasharray="4 3"/>'
          + '<text x="278" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.acc + '">e_g (+0.6 Δ_o)</text>'
          + '<text x="278" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.pri + '">t_2g (−0.4 Δ_o)</text>'
          + '<rect x="385" y="75" width="255" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="512" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'उपसहसंयोजन यौगिक (CFT)' : 'Coordination & CFT') + '</text>'
          + '<text x="512" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">Δ_t ≈ (4/9) Δ_o</text>'
          + '<text x="512" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">CFSE = (−0.4 n_t2g + 0.6 n_eg)Δ_o</text>'
          + '<text x="512" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">μ = √(n(n+2)) BM</text>';
      }
      case 'chem_organic': {
        return '<polygon points="150,95 195,120 195,170 150,195 105,170 105,120" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<circle cx="150" cy="145" r="24" fill="none" stroke="' + pal.pri + '" stroke-dasharray="4 3" stroke-width="2"/>'
          + '<path d="M210 145 L285 145" stroke="' + pal.acc + '" stroke-width="2.8"/>'
          + '<polygon points="292,145 282,140 282,150" fill="' + pal.acc + '"/>'
          + '<text x="248" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.acc + '">Nu⁻ / E⁺</text>'
          + '<rect x="305" y="110" width="65" height="70" rx="8" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2"/>'
          + '<text x="337" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="' + pal.sec + '">Product</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'कार्बनिक क्रियाविधि' : 'Organic Mechanism') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">Stability: 3° &gt; 2° &gt; 1° (C⁺)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">+M / +I / Hyperconjugation</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">SN1 (Racemic) vs SN2 (Inversion)</text>';
      }
      case 'math_sets': {
        return '<rect x="85" y="75" width="270" height="145" rx="10" fill="#fff" stroke="#475569" stroke-width="2"/>'
          + '<circle cx="190" cy="148" r="52" fill="' + pal.soft + '" fill-opacity="0.7" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<circle cx="255" cy="148" r="52" fill="#ccfbf1" fill-opacity="0.65" stroke="' + pal.sec + '" stroke-width="2.5"/>'
          + '<text x="158" y="152" font-size="13" font-weight="700" fill="' + pal.pri + '">A</text>'
          + '<text x="282" y="152" font-size="13" font-weight="700" fill="' + pal.sec + '">B</text>'
          + '<text x="222" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">A∩B</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'समुच्चय व संबंध' : 'Sets, Relations & Functions') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">n(A∪B) = n(A)+n(B)−n(A∩B)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">n(P(A)) = 2ⁿ</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">(A ∪ B)′ = A′ ∩ B′</text>';
      }
      case 'math_trig': {
        return '<circle cx="205" cy="145" r="65" fill="none" stroke="' + pal.pri + '" stroke-width="2.4"/>'
          + '<line x1="125" y1="145" x2="285" y2="145" stroke="#64748b" stroke-width="1.5"/>'
          + '<line x1="205" y1="65" x2="205" y2="225" stroke="#64748b" stroke-width="1.5"/>'
          + '<line x1="205" y1="145" x2="255" y2="103" stroke="' + pal.acc + '" stroke-width="2.5"/>'
          + '<line x1="255" y1="103" x2="255" y2="145" stroke="' + pal.sec + '" stroke-dasharray="4 3" stroke-width="2"/>'
          + '<circle cx="255" cy="103" r="4.5" fill="' + pal.acc + '"/>'
          + '<text x="262" y="98" font-size="11.5" font-weight="700" fill="' + pal.acc + '">(cos θ, sin θ)</text>'
          + '<rect x="385" y="75" width="255" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="512" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'त्रिकोणमिति व प्रतिलोम' : 'Trigonometry & ITF') + '</text>'
          + '<text x="512" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">sin²θ + cos²θ = 1</text>'
          + '<text x="512" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">sin(A±B) = sinA cosB ± cosA sinB</text>'
          + '<text x="512" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">sin⁻¹x + cos⁻¹x = π/2</text>';
      }
      case 'math_complex': {
        return drawAxes(165, 195, 190, 125, 'Re(z)', 'Im(z)')
          + '<line x1="165" y1="195" x2="295" y2="105" stroke="' + pal.pri + '" stroke-width="2.8"/>'
          + '<line x1="295" y1="105" x2="295" y2="195" stroke="' + pal.sec + '" stroke-dasharray="4 3" stroke-width="2"/>'
          + '<circle cx="295" cy="105" r="5" fill="' + pal.acc + '"/>'
          + '<text x="302" y="102" font-size="12" font-weight="700" fill="' + pal.acc + '">z = x + iy</text>'
          + '<text x="220" y="142" font-size="11.5" font-weight="700" fill="' + pal.pri + '">r=|z|</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'सम्मिश्र संख्या व द्विघात' : 'Complex & Quadratic') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">z = r(cos θ + i sin θ) = r e^(iθ)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">z·z̄ = |z|² = x² + y²</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">x = (−b ± √D)/(2a)</text>';
      }
      case 'math_lpp': {
        return drawAxes(95, 215, 250, 145, 'x', 'y')
          + '<polygon points="95,215 95,120 195,105 265,165 265,215" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2.2"/>'
          + '<circle cx="195" cy="105" r="5" fill="' + pal.acc + '"/>'
          + '<text x="205" y="102" font-size="11.5" font-weight="700" fill="' + pal.acc + '">Optimal (x*, y*)</text>'
          + '<text x="175" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + pal.pri + '">Feasible</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'असमिकाएँ व रैखिक प्रोग्रामन' : 'Inequalities & LPP') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">Z = ax + by (Max/Min)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">Corner Point Theorem</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">Wavy Curve Sign Scheme</text>';
      }
      case 'math_perm_prob': {
        return '<circle cx="135" cy="145" r="14" fill="' + pal.soft + '" stroke="' + pal.pri + '" stroke-width="2"/><text x="135" y="149" text-anchor="middle" font-size="11.5" font-weight="700">S</text>'
          + '<line x1="149" y1="140" x2="225" y2="105" stroke="' + pal.pri + '" stroke-width="2"/>'
          + '<line x1="149" y1="150" x2="225" y2="185" stroke="' + pal.sec + '" stroke-width="2"/>'
          + '<circle cx="240" cy="105" r="14" fill="#ccfbf1" stroke="' + pal.sec + '" stroke-width="2"/><text x="240" y="109" text-anchor="middle" font-size="11.5" font-weight="700">E₁</text>'
          + '<circle cx="240" cy="185" r="14" fill="#fef3c7" stroke="' + pal.acc + '" stroke-width="2"/><text x="240" y="189" text-anchor="middle" font-size="11.5" font-weight="700">E₂</text>'
          + '<line x1="254" y1="105" x2="325" y2="85" stroke="' + pal.pri + '" stroke-width="1.8"/>'
          + '<line x1="254" y1="105" x2="325" y2="125" stroke="' + pal.pri + '" stroke-width="1.8"/>'
          + '<text x="335" y="90" font-size="11.5" font-weight="700">A</text><text x="335" y="128" font-size="11.5" font-weight="700">A′</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'क्रमचय, संचय व प्रायिकता' : 'P&C, Binomial & Probability') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">ⁿC_r = n! / (r!(n−r)!)</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">P(A|B) = P(A∩B)/P(B)</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">T_{r+1} = ⁿC_r x^{n−r} y^r</text>';
      }
      case 'math_conic': {
        return drawAxes(165, 145, 190, 75, 'x', 'y')
          + '<path d="M275 85 Q165 145 275 205" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<circle cx="245" cy="145" r="5" fill="' + pal.acc + '"/>'
          + '<line x1="185" y1="75" x2="185" y2="215" stroke="' + pal.sec + '" stroke-dasharray="4 3" stroke-width="2"/>'
          + '<text x="252" y="137" font-size="11.5" font-weight="700" fill="' + pal.acc + '">Focus S</text>'
          + '<text x="155" y="92" font-size="11" font-weight="700" fill="' + pal.sec + '">Directrix</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'सरल रेखा व शांकव परिच्छेद' : 'Lines & Conic Sections') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">SP = e · PM</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">y² = 4ax ; x²/a² ± y²/b² = 1</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">T = 0 (Tangent)</text>';
      }
      case 'math_calculus': {
        return drawAxes(95, 215, 265, 145, 'x', 'y = f(x)')
          + '<path d="M105 195 Q175 75 245 145 T345 95" fill="none" stroke="' + pal.pri + '" stroke-width="3"/>'
          + '<line x1="130" y1="115" x2="235" y2="115" stroke="' + pal.acc + '" stroke-width="2.2"/>'
          + '<circle cx="182" cy="115" r="4.5" fill="' + pal.acc + '"/>'
          + '<text x="182" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="' + pal.acc + '">f′(c) = 0</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'सीमा, अवकलन व समाकलन' : 'Calculus & Differential Eq') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">f′(x) = lim (f(x+h)−f(x))/h</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">∫_a^b f(x)dx = F(b) − F(a)</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">dy/dx + Py = Q</text>';
      }
      case 'math_matrix': {
        return '<rect x="115" y="85" width="160" height="125" rx="8" fill="#fff" stroke="' + pal.pri + '" stroke-width="2.5"/>'
          + '<text x="195" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">a₁₁   a₁₂   a₁₃</text>'
          + '<text x="195" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="' + pal.pri + '">a₂₁   a₂₂   a₂₃</text>'
          + '<text x="195" y="184" text-anchor="middle" font-size="14" font-weight="700" fill="' + pal.sec + '">a₃₁   a₃₂   a₃₃</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'आव्यूह व सारणिक' : 'Matrices & Determinants') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">A · adj(A) = |A| I</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">A⁻¹ = adj(A) / |A|</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">|AB| = |A| |B|</text>';
      }
      case 'math_3d': {
        return '<line x1="195" y1="165" x2="325" y2="165" stroke="#475569" stroke-width="2"/>'
          + '<line x1="195" y1="165" x2="195" y2="68" stroke="#475569" stroke-width="2"/>'
          + '<line x1="195" y1="165" x2="120" y2="215" stroke="#475569" stroke-width="2"/>'
          + '<text x="330" y="169" font-size="12" font-weight="700">Y</text><text x="200" y="74" font-size="12" font-weight="700">Z</text><text x="108" y="218" font-size="12" font-weight="700">X</text>'
          + '<line x1="195" y1="165" x2="295" y2="95" stroke="' + pal.pri + '" stroke-width="2.8"/>'
          + '<circle cx="295" cy="95" r="5" fill="' + pal.acc + '"/>'
          + '<text x="302" y="92" font-size="12" font-weight="700" fill="' + pal.acc + '">P(x,y,z)</text>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'सदिश एवं त्रिविमीय ज्यामिति' : 'Vectors & 3D Geometry') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">l² + m² + n² = 1</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">r = a + λ b</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">d = |(a₂−a₁)·(b₁×b₂)|/|b₁×b₂|</text>';
      }
      default: {
        // Sequences / Statistics / General Quantitative Curve
        return drawAxes(95, 215, 265, 145, 'n / x', 'a_n / f(x)')
          + '<rect x="125" y="175" width="26" height="40" fill="' + pal.soft + '" stroke="' + pal.pri + '"/>'
          + '<rect x="170" y="145" width="26" height="70" fill="' + pal.soft + '" stroke="' + pal.pri + '"/>'
          + '<rect x="215" y="105" width="26" height="110" fill="' + pal.soft + '" stroke="' + pal.pri + '"/>'
          + '<rect x="260" y="135" width="26" height="80" fill="' + pal.soft + '" stroke="' + pal.pri + '"/>'
          + '<rect x="305" y="165" width="26" height="50" fill="' + pal.soft + '" stroke="' + pal.pri + '"/>'
          + '<rect x="395" y="75" width="245" height="145" rx="10" fill="#fff" stroke="' + pal.border + '"/>'
          + '<text x="517" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + (hi ? 'संख्यात्मक विश्लेषण' : 'Analytical Relation') + '</text>'
          + '<text x="517" y="134" text-anchor="middle" font-size="12" fill="' + pal.pri + '">x̄ = Σf_i x_i / Σf_i</text>'
          + '<text x="517" y="162" text-anchor="middle" font-size="12" fill="' + pal.sec + '">σ² = (Σx_i²/n) − x̄²</text>'
          + '<text x="517" y="190" text-anchor="middle" font-size="12" fill="' + pal.acc + '">AM ≥ GM ≥ HM</text>';
      }
    }
  }

  function classify(chId, subj, titleEn) {
    var t = (chId + ' ' + titleEn).toLowerCase();
    if (subj === 'chemistry' || /^chemistry-/.test(chId)) {
      if (/coord|crystal field|cft|ligand|werner|isomerism.*complex/i.test(t)) return 'chem_coord';
      if (/kinetics|rate|order|arrhenius|half-life|collision theory/i.test(t)) return 'chem_kinetics';
      if (/redox|electrochem|nernst|galvanic|conduct|faraday|kohlrausch|latimer/i.test(t)) return 'chem_redox_echem';
      if (/equilib|ph|buffer|solubility|ksp|le chatelier|titration|henderson/i.test(t)) return 'chem_eq';
      if (/thermo|enthalpy|entropy|gibbs|hess|calorimet/i.test(t)) return 'chem_thermo';
      if (/bond|vsepr|hybrid|mot|molecular orbital|dipole|hydrogen bond|fajan/i.test(t)) return 'chem_bonding';
      if (/period|ioniz|electroneg|electron gain|atomic radi/i.test(t)) return 'chem_periodicity';
      if (/atom|bohr|quantum|orbital|schrodinger|photoelectric|de broglie|heisenberg/i.test(t)) return 'chem_atom';
      if (/organic|hydrocarbon|alkane|alkene|alkyne|benzene|halo|alcohol|phenol|ether|aldehyde|ketone|carboxyl|amine|biomolec|polymer|isomer|resonance|inductive|sn1|sn2/i.test(t)) return 'chem_organic';
      return 'chem_mole';
    }
    if (subj === 'maths' || /^maths-/.test(chId)) {
      if (/vector|three-dim|3d|direction cosine|plane|skew|shortest distance/i.test(t)) return 'math_3d';
      if (/matrix|matrices|determinant|adjoint|inverse.*matrix|cramer/i.test(t)) return 'math_matrix';
      if (/limit|contin|differen|deriv|tangent|maxima|minima|rolle|lagrange|integral|area under|differential eq/i.test(t)) return 'math_calculus';
      if (/straight line|circle|parabola|ellipse|hyperbola|conic|slope|locus/i.test(t)) return 'math_conic';
      if (/permut|combin|binomial|pascal|probab|bayes|bernoulli|random variable/i.test(t)) return 'math_perm_prob';
      if (/inequal|linear program|lpp|feasible|objective|simplex/i.test(t)) return 'math_lpp';
      if (/complex|argand|de moivre|quadratic|root|discriminant/i.test(t)) return 'math_complex';
      if (/trig|inverse trig|sin|cos|tan|radian|angle/i.test(t)) return 'math_trig';
      if (/set|venn|relation|function|domain|range|biject/i.test(t)) return 'math_sets';
      return 'math_seq_stat';
    }
    // Physics
    if (/semiconductor|diode|p-n|zener|transistor|logic gate|band/i.test(t)) return 'semi';
    if (/dual nature|photoelectric|de broglie|atom|bohr|nuclei|binding energy|radioactiv|half-life/i.test(t)) return 'modern';
    if (/wave optics|ydse|interfer|diffract|polariz|huygen/i.test(t)) return 'wave_optics';
    if (/ray optics|mirror|lens|prism|refract|tir|microscope|telescope/i.test(t)) return 'ray_optics';
    if (/emi|faraday|lenz|induct|alternating|ac|lcr|phasor|transformer|em wave|maxwell/i.test(t)) return 'emi_ac';
    if (/magnet|biot|ampere|cyclotron|galvanometer|hysteresis|solenoid|lorentz/i.test(t)) return 'magnetism';
    if (/circuit|kirchhoff|wheatstone|potentiometer|ohm|resist|drift|current/i.test(t)) return 'circuit';
    if (/capacit|dielectric|potential|equipotential/i.test(t)) return 'capacitor';
    if (/electrostat|coulomb|gauss|electric field|dipole|flux/i.test(t)) return 'electrostatics';
    if (/wave|standing|doppler|beat|organ pipe|sound|string/i.test(t)) return 'wave';
    if (/shm|oscillat|pendulum|spring|resonance|damped/i.test(t)) return 'shm';
    if (/kinetic theory|ktg|maxwell.*speed|degrees of freedom|mean free/i.test(t)) return 'ktg';
    if (/thermodynamic|carnot|isothermal|adiabatic|entropy|first law|second law/i.test(t)) return 'thermo_pv';
    if (/thermal|heat|conduction|convection|radiation|stefan|wien|calorimet|expansion/i.test(t)) return 'thermal';
    if (/fluid|bernoulli|pascal|archimedes|viscos|stokes|surface tension|capillar/i.test(t)) return 'fluid';
    if (/solid|elastic|stress|strain|hooke|young|bulk|shear|poisson/i.test(t)) return 'solids';
    if (/gravitation|kepler|orbit|escape|satellite/i.test(t)) return 'gravitation';
    if (/rotat|torque|moment of inertia|angular momentum|rolling|centre of mass|center of mass/i.test(t)) return 'rotation';
    if (/collision|impulse|momentum/i.test(t)) return 'collision';
    if (/work|energy|power|potential energy/i.test(t)) return 'workenergy';
    if (/newton|law|friction|pulley|atwood|incline|tension|free body/i.test(t)) return 'fbd';
    if (/circular|centripetal|banking/i.test(t)) return 'circular';
    if (/projectile|trajectory|range|river|rain/i.test(t)) return 'projectile';
    return 'vector';
  }

  // Map (chapterId, subject, topicTitle) -> interactive 2D simulator key in interactive-2d.js
  function pickI2d(cid, subj, title) {
    var t = (title + ' ' + cid).toLowerCase();
    if (subj === 'chemistry') {
      if (/organic|hydrocarbon|haloalkane|alcohol|phenol|ether|aldehyde|ketone|carboxylic|amine|biomolecule|polymer|everyday|isomer|sn1|sn2|aldol|carbocation|aromatic|benzene|alkane|alkene|alkyne|stereochem|nomenclature|goc|inductive|resonance|hyperconjugation/.test(t)) return 'organic_rxn_2d';
      if (/ellingham|metallurg|s-block|p-block|d-and-f|hydrogen|periodic|ioniz|electroneg|atomic radius|qualitative|environmental|inorganic/.test(t)) return 'inorganic_trend_2d';
      if (/crystal field|cft|coordination|ligand|chelate|werner/.test(t)) return 'cft_2d';
      if (/kinetics|rate|arrhenius|order|half-life|activation/.test(t)) return 'kinetics_2d';
      if (/nernst|electrochem|cell|conductance|kohlrausch|faraday|electrode|redox|galvanic|batter/.test(t)) return 'nernst_2d';
      if (/raoult|solution|colligative|osmotic|boiling|freezing|henry|molarity|molality/.test(t)) return 'raoult_2d';
      if (/vsepr|hybrid|bond|molecular orbital|mot|dipole|lewis|shape/.test(t)) return 'vsepr_2d';
      if (/equilibrium|ph|buffer|acid|base|solubility|ksp|le chatelier|titration|ionic/.test(t)) return 'chem_ph_eq_2d';
      if (/thermo|enthalpy|entropy|gibbs|hess|calorim/.test(t)) return 'chem_thermo_2d';
      if (/bohr|atom|quantum|orbital|spectrum|de broglie|photoelectric/.test(t)) return 'chem_bohr_2d';
      if (/gas|ideal|real|van der waals|compressibility|boyle|charles/.test(t)) return 'chem_ideal_real_2d';
      if (/limiting|reagent/.test(t)) return 'limit_reagent_2d';
      if (/concentration|dilution|strength/.test(t)) return 'conc_2d';
      return 'chem_stoich_2d';
    }
    if (subj === 'maths') {
      if (/number theory|modular|gcd|euclid|circle|chord|cyclic|triangle|polygon/.test(t)) return 'number_geo_2d';
      if (/3d|three-dimensional|direction cosine|plane|skew|shortest distance/.test(t)) return 'geom3d_proj_2d';
      if (/straight line|slope|intercept|perpendicular distance|collinear|pair of lines/.test(t)) return 'line_2d';
      if (/inverse trig/.test(t)) return 'itf_graph_2d';
      if (/trig|sin|cos|tan|radian|angle|height/.test(t)) return 'trig_circle_2d';
      if (/matrix|matrices|determinant|cramer|adjoint|inverse of matrix/.test(t)) return 'matrix_det_2d';
      if (/complex|argand|modulus|polar|de moivre/.test(t)) return 'complex_argand_2d';
      if (/conic|parabola|ellipse|hyperbola|circle|focus|eccentricity/.test(t)) return 'conic_2d';
      if (/inequal|linear programming|lpp|feasible|simplex|objective/.test(t)) return 'lpp_2d';
      if (/integral|area under|definite|indefinite/.test(t)) return 'integral_area_2d';
      if (/limit|deriv|continuity|differentiab|tangent|normal|maxima|minima|increasing|monoton|differential eq/.test(t)) return 'diff_aod_2d';
      if (/probab|bayes|conditional|random variable|bernoulli|binomial dist/.test(t)) return 'bayes_2d';
      if (/vector|dot product|cross product|scalar triple/.test(t)) return 'vec_add';
      return 'math_venn_2d';
    }
    // Physics
    if (/semiconductor|diode|p-n|zener|rectifier|transistor|logic gate|band/.test(t)) return 'diode_2d';
    if (/photoelectric|dual nature|de broglie|work function|stopping potential/.test(t)) return 'photoelectric_2d';
    if (/bohr|atom|hydrogen spectrum|rydberg/.test(t)) return 'bohr_2d';
    if (/nucle|decay|half-life|radioactiv|binding energy|fission|fusion/.test(t)) return 'decay_2d';
    if (/ydse|wave optics|interfer|diffract|polariz|brewster|fringe/.test(t)) return 'ydse_2d';
    if (/lens|mirror|prism|refract|tir|optical|microscope|telescope|focal/.test(t)) return 'lens_2d';
    if (/em wave|electromagnetic wave|maxwell|poynting|displacement current/.test(t)) return 'em_wave_2d';
    if (/alternating|ac|lcr|impedance|resonance|phasor|power factor|transformer/.test(t)) return 'lcr_ac_2d';
    if (/emi|faraday|lenz|induct|motional emf|lr circuit/.test(t)) return 'emi_lr_2d';
    if (/hysteresis|magnetism and matter|diamag|paramag|ferromag|curie/.test(t)) return 'hysteresis_2d';
    if (/lorentz|cyclotron|biot|ampere|moving charge|solenoid|galvanometer|magnetic/.test(t)) return 'lorentz_helix_2d';
    if (/metre bridge|wheatstone|potentiometer/.test(t)) return 'metre_bridge_2d';
    if (/current|ohm|kirchhoff|rc circuit|resist|drift|cell|internal/.test(t)) return 'rc_circuit_2d';
    if (/capacitor|capacitance|dielectric|energy stored/.test(t)) return 'capacitor_2d';
    if (/coulomb|gauss|electric field|dipole|flux|potential|equipotential/.test(t)) return 'coulomb_dipole_2d';
    if (/wave|standing|doppler|beat|organ pipe|sound|string|harmonics/.test(t)) return 'standing_wave_2d';
    if (/shm|oscillat|pendulum|spring-mass|simple harmonic/.test(t)) return 'shm_2d';
    if (/kinetic theory|ktg|maxwell.*speed|degrees of freedom|mean free|rms/.test(t)) return 'maxwell_2d';
    if (/thermodynamic|carnot|isothermal|adiabatic|entropy|first law|second law|pv/.test(t)) return 'pv_thermo_2d';
    if (/thermal|heat|conduction|radiation|stefan|wien|calorim|expansion/.test(t)) return 'thermal_cond_2d';
    if (/fluid|bernoulli|pascal|archimedes|viscos|stokes|surface tension|capillar|torricelli/.test(t)) return 'bernoulli_2d';
    if (/solid|elastic|stress|strain|hooke|young|bulk|shear|poisson/.test(t)) return 'stress_strain_2d';
    if (/kepler|areal velocity/.test(t)) return 'kepler_2d';
    if (/orbit|escape|satellite|geo/.test(t)) return 'orbit_2d';
    if (/gravitation.*potential|potential energy.*grav/.test(t)) return 'grav_pot';
    if (/gravitation|gravity|acceleration due to g/.test(t)) return 'grav_g_var';
    if (/rolling|inclined.*sphere|cylinder|disc|ring/.test(t)) return 'rolling_race';
    if (/moment of inertia|parallel axis|perpendicular axis/.test(t)) return 'moi_2d';
    if (/torque|angular momentum/.test(t)) return 'torque_2d';
    if (/centre of mass|center of mass|rotat/.test(t)) return 'com_2d';
    if (/collision|impulse|restitution/.test(t)) return 'collision_1d';
    if (/potential energy curve|equilibrium.*curve/.test(t)) return 'pe_curve';
    if (/spring/.test(t)) return 'spring_pe';
    if (/work|energy|power/.test(t)) return 'work_fx';
    if (/banked|banking/.test(t)) return 'banked_2d';
    if (/incline|wedge/.test(t)) return 'incline_2d';
    if (/friction/.test(t)) return 'friction_2d';
    if (/atwood|pulley|newton|law|tension|fbd|free body|constraint/.test(t)) return 'atwood_2d';
    if (/circular|centripetal/.test(t)) return 'circ_2d';
    if (/river|boat|rain|relative.*2d/.test(t)) return 'river_boat';
    if (/projectile|trajectory|range/.test(t)) return 'proj_2d';
    if (/vector|dot|cross|parallelogram|triangle law/.test(t)) return 'vec_add';
    if (/relative/.test(t)) return 'rel_motion_1d';
    if (/kinematic|motion in a straight|velocity-time|position-time|free fall|equation of motion/.test(t)) return 'kin_graphs';
    if (/error|vernier|screw/.test(t)) return 'error_prop';
    if (/significant/.test(t)) return 'sig_figs';
    if (/dimension|homogeneity|unit/.test(t)) return 'dim_homogeneity';
    if (/integrat/.test(t)) return 'integ_area';
    if (/differentiat|slope/.test(t)) return 'diff_slope';
    if (/binom/.test(t)) return 'binom_approx';
    if (/trig/.test(t)) return 'trig_approx';
    return 'kin_graphs';
  }

  // Upgrade all 100 chapters cleanly:
  // 1) Preserve existing static SVG (or generate unique topic SVG) into s.d1 (1D Labelled Diagram) under 8B
  // 2) Ensure Point 9 (s.dg) is ALWAYS an interactive 2D simulator (<div class="i2d" data-i2d="..."></div>)
  // 3) Keep Point 10 (slot-3d) and all lesson text/examples/questions untouched.
  CH.forEach(function (c) {
    if (!c || !Array.isArray(c.sections)) return;
    c.sections.forEach(function (s, idx) {
      if (!s || !s.h) return;
      var enBody = (s.body && s.body.en) || '';
      var hiBody = (s.body && s.body.hi) || enBody;
      if (enBody.indexOf('slot-2d') === -1) return; // e.g., 30-question practice bank

      var enT = cleanTitle(s.h.en || '');
      var hiT = cleanTitle(s.h.hi || enT);
      var formula = extractFormula(enBody);
      var cat = classify(c.id, c.subject, enT);
      var h = hashStr(c.id + ':' + idx + ':' + enT);
      var pal = PALETTES[h % PALETTES.length];

      // 1. Check what s.dg currently holds
      var curDgOut = '';
      if (s.dg && DG[s.dg]) {
        curDgOut = typeof DG[s.dg] === 'function' ? String(DG[s.dg]('en')) : String(DG[s.dg]);
      }
      var isAlreadyI2d = curDgOut.indexOf('data-i2d=') !== -1;

      // 2. Store static SVG as 1D (s.d1)
      var key1d = 'u1d_' + c.id.replace(/[^a-z0-9_]/gi, '_') + '_' + idx;
      if (!isAlreadyI2d && s.dg && DG[s.dg] && curDgOut.indexOf('<svg') !== -1) {
        // Reuse existing custom static SVG as 1D
        s.d1 = s.dg;
        s.cap1 = s.cap || { en: '1D Schematic: ' + enT, hi: '1D आरेख: ' + hiT };
      } else {
        DG[key1d] = function (lang) {
          var isHi = lang === 'hi';
          return wrapSvg(
            isHi ? hiT : enT,
            formula,
            pal,
            buildBody(cat, isHi, pal, h),
            isHi ? 'विषय-विशिष्ट 1D आरेख' : 'Topic-Specific 1D Schematic'
          );
        };
        s.d1 = key1d;
        s.cap1 = {
          en: '1D Schematic: ' + enT,
          hi: '1D आरेख: ' + hiT
        };
      }

      // 3. Inject 1D section right before <h3>9. if not already present
      var inject1D = function (html, isHi) {
        if (!html || html.indexOf('slot-1d') !== -1) return html;
        var block = isHi
          ? '<h3>8B. 1D आरेख एवं मुख्य चित्र (1D Diagrams)</h3><p>नीचे दिए गए विषय-विशिष्ट 1D नामांकित आरेख को देखें।</p><div class="slot-1d"></div>'
          : '<h3>8B. 1D Diagrams &amp; Schematics</h3><p>Refer to the topic-specific 1D schematic diagram below.</p><div class="slot-1d"></div>';
        if (/<h3>\s*9\./i.test(html)) {
          return html.replace(/(<h3>\s*9\.)/i, block + '$1');
        }
        return html.replace('<div class="slot-2d"></div>', block + '<div class="slot-2d"></div>');
      };
      s.body.en = inject1D(enBody, false);
      s.body.hi = inject1D(hiBody, true);

      // 4. Ensure Point 9 (s.dg) is an interactive 2D simulator
      if (!isAlreadyI2d) {
        var simKey = pickI2d(c.id, c.subject, enT);
        var dgI2dKey = 'i2d_' + simKey;
        if (!DG[dgI2dKey]) {
          DG[dgI2dKey] = '<div class="i2d" data-i2d="' + simKey + '"></div>';
        }
        s.dg = dgI2dKey;
        s.cap = {
          en: '2D Interactive Simulator: Adjust sliders to test live values for ' + enT + '.',
          hi: '2D इंटरैक्टिव सिमुलेटर: ' + hiT + ' के लिए स्लाइडर घटा-बढ़ाकर लाइव मान देखें।'
        };
      }
    });
  });
})();
