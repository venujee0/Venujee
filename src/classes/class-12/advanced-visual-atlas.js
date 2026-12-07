/* Advanced Class XII visual atlas.
 * Replaces broad family placeholders with syllabus-aware concept diagrams and models.
 * Every lesson keeps its own registry key; the geometry is selected by its actual concept.
 */
(function(w){
'use strict';
var chapters=w.VENU_CHAPTERS_DATA||[],DG=w.VENU_DG||(w.VENU_DG={}),D3=w.VENU_D3||(w.VENU_D3={});
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function type(subject,title){
 var t=String(title||'').toLowerCase();
 if(subject==='physics'){
  if(/semiconductor|diode|transistor|logic gate|rectifier/.test(t))return 'semiconductor';
  if(/photoelectric|de broglie|photon|matter wave/.test(t))return 'photoelectric';
  if(/nuclear|radioactiv|decay|binding energy|fission|fusion/.test(t))return 'nucleus';
  if(/bohr|atom|hydrogen spectrum|energy level/.test(t))return 'atom';
  if(/interference|diffraction|polarisation|polarization|wave optics|young|fringe/.test(t))return 'interference';
  if(/ray optics|lens|mirror|refraction|prism|microscope|telescope|optical instrument/.test(t))return 'optics';
  if(/electromagnetic wave|displacement current|spectrum/.test(t))return 'emwave';
  if(/alternating|rms|reactance|impedance|resonance|transformer/.test(t))return 'ac';
  if(/induct|faraday|lenz|eddy current|magnetic flux/.test(t))return 'induction';
  if(/magnet|lorentz|biot|ampere|cyclotron|solenoid|moving charge/.test(t))return 'magnet';
  if(/current|resistance|resistivity|kirchhoff|wheatstone|potentiometer|cell|emf|drift|ohm/.test(t))return 'current';
  if(/capacitor|capacitance|dielectric|equipotential|potential energy|electric potential/.test(t))return 'capacitor';
  if(/gauss|electric flux|field line|electric field/.test(t))return 'field';
  if(/dipole/.test(t))return 'dipole';
  if(/charge|coulomb|superposition/.test(t))return 'charge';
  return 'mechanics';
 }
 if(subject==='chemistry'){
  if(/biomolecule|protein|carbohydrate|glucose|amino acid|nucleic|vitamin/.test(t))return 'biomolecule';
  if(/amine|diazonium|carbylamine|basicity/.test(t))return 'amine';
  if(/aldehyde|ketone|carboxylic|carbonyl|tollens|aldol|cannizzaro/.test(t))return 'carbonyl';
  if(/alcohol|phenol|ether|williamson|dehydration/.test(t))return 'alcohol';
  if(/haloalkane|haloarene|sn1|sn2|nucleophilic|elimination|substitution/.test(t))return 'substitution';
  if(/coordination|ligand|complex|crystal field|isomerism/.test(t))return 'coordination';
  if(/d-block|f-block|transition metal|lanthanoid|actinoid/.test(t))return 'dblock';
  if(/kinetic|rate|order|half.life|activation|arrhenius|catalyst/.test(t))return 'kinetics';
  if(/electrochem|cell|electrode|redox|conductance|nernst|electrolysis|corrosion/.test(t))return 'electrochem';
  if(/solution|solute|solvent|raoult|henry|colligative|osmotic|vapour pressure|boiling|freezing/.test(t))return 'solution';
  return 'molecule';
 }
 if(/probab|event|bayes|distribution|random variable/.test(t))return 'probability';
 if(/linear programming|constraint|feasible|objective function/.test(t))return 'linear';
 if(/three.dim|direction cosine|line in space|plane|shortest distance/.test(t))return 'space';
 if(/vector|dot product|cross product|scalar product|triple product/.test(t))return 'vector';
 if(/differential equation|order and degree|general solution|particular solution/.test(t))return 'differential';
 if(/integral|substitution|partial fraction|by parts|definite integral|area under/.test(t))return 'integral';
 if(/derivative|continuity|differentiability|tangent|normal|monotonic|maximum|minimum|rate of change/.test(t))return 'derivative';
 if(/determinant|minor|cofactor|adjoint|inverse of a matrix/.test(t))return 'determinant';
 if(/matrix|matrices|transpose|symmetric|skew.symmetric/.test(t))return 'matrix';
 if(/inverse trigonometric|principal value|tan⁻¹|sin⁻¹|cos⁻¹/.test(t))return 'invtrig';
 if(/relation|function|domain|range|one.one|onto|composition|inverse function/.test(t))return 'function';
 return 'algebra';
}
function svg(title,hi,k){
 var titleText=esc(title),L=hi?['परिभाषा','संबंध','परिणाम']:['Concept','Relation','Result'],s='';
 var axes='<path d="M65 245V45M65 245H575" stroke="#475569" stroke-width="2.5" fill="none"/><path d="M65 45l-6 12m6-12 6 12M575 245l-12-6m12 6-12 6" stroke="#475569" stroke-width="2.5" fill="none"/>';
 switch(k){
 case 'charge': s='<circle cx="210" cy="145" r="25" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><circle cx="430" cy="145" r="25" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="210" y="153" text-anchor="middle" font-size="24">+</text><text x="430" y="153" text-anchor="middle" font-size="24">+</text><path d="M245 145H395" stroke="#16a34a" stroke-width="4"/><path d="M395 145l-12 -8v16z" fill="#16a34a"/><text x="320" y="125" text-anchor="middle">r</text><text x="320" y="185" text-anchor="middle">F = k|q₁q₂|/r²</text>';break;
 case 'dipole': s='<circle cx="220" cy="145" r="22" fill="#2563eb"/><circle cx="420" cy="145" r="22" fill="#dc2626"/><text x="220" y="151" fill="white" text-anchor="middle">−q</text><text x="420" y="151" fill="white" text-anchor="middle">+q</text><path d="M245 105H395" stroke="#d97706" stroke-width="4"/><path d="M395 105l-12 -8v16z" fill="#d97706"/><text x="320" y="90" text-anchor="middle">p = q × 2a</text><path d="M180 205H460" stroke="#64748b" stroke-dasharray="5 5"/>';break;
 case 'field': s='<circle cx="320" cy="145" r="25" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>'+Array.from({length:8},(_,i)=>{var a=i*Math.PI/4,x1=320+38*Math.cos(a),y1=145+38*Math.sin(a),x2=320+125*Math.cos(a),y2=145+125*Math.sin(a);return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#2563eb" stroke-width="3"/><path d="M'+x2+' '+y2+'l'+(-10*Math.cos(a-.35))+' '+(-10*Math.sin(a-.35))+'l'+(-10*Math.cos(a+.35))+' '+(-10*Math.sin(a+.35))+'z" fill="#2563eb"/>';}).join('')+'<text x="320" y="285" text-anchor="middle">E = F/q₀</text>';break;
 case 'capacitor': s='<rect x="225" y="55" width="12" height="180" fill="#2563eb"/><rect x="405" y="55" width="12" height="180" fill="#2563eb"/><path d="M237 145H405" stroke="#d97706" stroke-width="3" stroke-dasharray="7 6"/><g fill="#dc2626" font-size="20"><text x="195" y="95">+ + +</text><text x="420" y="95">− − −</text></g><path d="M245 40H395" stroke="#16a34a" stroke-width="3"/><text x="320" y="30" text-anchor="middle">d</text><text x="320" y="270" text-anchor="middle">C = εA/d</text>';break;
 case 'current': s='<path d="M130 80H500V220H130Z" stroke="#2563eb" stroke-width="4" fill="none"/><rect x="270" y="65" width="100" height="30" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/><text x="320" y="86" text-anchor="middle">R</text><path d="M165 150H455" stroke="#16a34a" stroke-width="4"/><path d="M455 150l-14 -9v18z" fill="#16a34a"/><text x="320" y="185" text-anchor="middle">I = V/R</text>';break;
 case 'magnet': s='<circle cx="320" cy="145" r="78" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M320 67V223M242 145H398" stroke="#64748b" stroke-dasharray="5 5"/><path d="M320 145L390 92" stroke="#d97706" stroke-width="5"/><path d="M390 92l-16 3 10 12z" fill="#d97706"/><text x="405" y="86">v</text><text x="320" y="260" text-anchor="middle">F = q(v × B)</text>';break;
 case 'induction': s='<rect x="160" y="75" width="90" height="140" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/><path d="M250 145H330" stroke="#d97706" stroke-width="4"/><path d="M330 145l-13 -9v18z" fill="#d97706"/><g fill="none" stroke="#16a34a" stroke-width="5"><path d="M350 75q80 70 0 140q-80 -70 0 -140"/><path d="M385 75q80 70 0 140q-80 -70 0 -140"/></g><text x="320" y="265" text-anchor="middle">ε = −N dΦB/dt</text>';break;
 case 'ac': s=axes+'<path d="M75 145C130 40 185 40 240 145S350 250 405 145S515 40 570 145" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M75 145H570" stroke="#64748b" stroke-dasharray="4 5"/><text x="320" y="285" text-anchor="middle">V = V₀ sin(ωt)</text>';break;
 case 'emwave': s='<path d="M75 150C120 70 165 70 210 150S300 230 345 150S435 70 480 150S525 230 570 150" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M75 150C120 230 165 230 210 150S300 70 345 150S435 230 480 150S525 70 570 150" fill="none" stroke="#16a34a" stroke-width="4"/><text x="320" y="275" text-anchor="middle">E ⟂ B ⟂ propagation</text>';break;
 case 'optics': s='<path d="M320 35Q240 145 320 255Q400 145 320 35Z" fill="#bfdbfe" fill-opacity=".7" stroke="#2563eb" stroke-width="3"/><path d="M80 95L320 145L520 75M80 195L320 145L520 215" stroke="#d97706" stroke-width="3" fill="none"/><path d="M320 45V245" stroke="#64748b" stroke-dasharray="5 5"/><text x="320" y="285" text-anchor="middle">1/f = 1/v − 1/u</text>';break;
 case 'interference': s='<path d="M180 65V225M210 65V225" stroke="#2563eb" stroke-width="5"/><path d="M195 145L430 60M195 145L430 230" stroke="#d97706" stroke-width="2"/><rect x="450" y="45" width="12" height="200" fill="#16a34a"/><path d="M456 70V220" stroke="white" stroke-width="3" stroke-dasharray="5 7"/><text x="320" y="275" text-anchor="middle">β = λD/d</text>';break;
 case 'photoelectric': s='<rect x="145" y="90" width="35" height="120" fill="#94a3b8"/><path d="M70 110L145 125M70 150L145 150M70 190L145 175" stroke="#d97706" stroke-width="3"/><circle cx="245" cy="115" r="8" fill="#2563eb"/><circle cx="290" cy="150" r="8" fill="#2563eb"/><circle cx="335" cy="185" r="8" fill="#2563eb"/><path d="M180 150H520" stroke="#16a34a" stroke-width="3"/><text x="320" y="260" text-anchor="middle">Kmax = hν − φ</text>';break;
 case 'atom': s='<circle cx="320" cy="145" r="25" fill="#f59e0b"/><ellipse cx="320" cy="145" rx="150" ry="62" fill="none" stroke="#2563eb" stroke-width="3"/><ellipse cx="320" cy="145" rx="62" ry="150" fill="none" stroke="#16a34a" stroke-width="3"/><circle cx="470" cy="145" r="9" fill="#2563eb"/><text x="320" y="285" text-anchor="middle">En = −13.6/n² eV</text>';break;
 case 'nucleus': s=Array.from({length:22},(_,i)=>{var a=i*2.399,r=18+((i*17)%58),x=320+Math.cos(a)*r,y=145+Math.sin(a)*r;return '<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+(i%2?'#2563eb':'#dc2626')+'"/>';}).join('')+'<circle cx="320" cy="145" r="90" fill="none" stroke="#64748b" stroke-dasharray="5 5"/><text x="320" y="270" text-anchor="middle">Δm → Eᵦ = Δmc²</text>';break;
 case 'semiconductor': s='<path d="M130 70V220H320V70Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/><path d="M320 70V220H510V70Z" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><path d="M320 70V220" stroke="#334155" stroke-width="4"/><text x="220" y="145" text-anchor="middle">P-type</text><text x="415" y="145" text-anchor="middle">N-type</text><text x="320" y="270" text-anchor="middle">Depletion region</text>';break;
 case 'solution': s='<path d="M250 55H390L370 90V220Q320 250 270 220V90Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/>'+Array.from({length:10},(_,i)=>'<circle cx="'+(285+(i*37)%70)+'" cy="'+(115+(i*23)%85)+'" r="5" fill="'+(i%2?'#dc2626':'#16a34a')+'"/>').join('')+'<text x="320" y="280" text-anchor="middle">xᵢ = nᵢ/Σn</text>';break;
 case 'electrochem': s='<rect x="150" y="70" width="130" height="160" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><rect x="360" y="70" width="130" height="160" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M215 70V45H425V70" fill="none" stroke="#d97706" stroke-width="4"/><path d="M280 145H360" stroke="#64748b" stroke-width="3" stroke-dasharray="4 4"/><text x="215" y="155" text-anchor="middle">Anode</text><text x="425" y="155" text-anchor="middle">Cathode</text><text x="320" y="270" text-anchor="middle">Ecell = Ecathode − Eanode</text>';break;
 case 'kinetics': s=axes+'<path d="M75 70Q150 125 250 165T570 215" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M75 85L570 85" stroke="#16a34a" stroke-width="3" stroke-dasharray="5 5"/><text x="320" y="285" text-anchor="middle">Rate = −d[A]/dt</text>';break;
 case 'coordination': s='<circle cx="320" cy="145" r="25" fill="#f59e0b"/>'+Array.from({length:6},(_,i)=>{var a=i*Math.PI/3,x=320+105*Math.cos(a),y=145+80*Math.sin(a);return '<path d="M320 145L'+x+' '+y+'" stroke="#64748b" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="17" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>';}).join('')+'<text x="320" y="270" text-anchor="middle">Coordination number = 6</text>';break;
 case 'dblock': s='<path d="M100 75H540V225H100Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>'+Array.from({length:5},(_,i)=>'<rect x="'+(130+i*78)+'" y="'+(100+(i%2)*35)+'" width="55" height="90" rx="5" fill="'+(i%2?'#bfdbfe':'#bbf7d0')+'" stroke="#2563eb"/><text x="'+(157+i*78)+'" y="150" text-anchor="middle">'+(i+1)+'</text>').join('')+'<text x="320" y="270" text-anchor="middle">d-electron occupancy</text>';break;
 case 'substitution': s='<circle cx="320" cy="145" r="28" fill="#f59e0b"/><circle cx="220" cy="95" r="20" fill="#2563eb"/><circle cx="420" cy="95" r="20" fill="#dc2626"/><path d="M240 105L290 130M350 130L400 105" stroke="#64748b" stroke-width="4"/><path d="M400 105l-15 -2 8 13z" fill="#64748b"/><text x="320" y="235" text-anchor="middle">Nu⁻ + R–X → R–Nu + X⁻</text>';break;
 case 'carbonyl': s='<circle cx="320" cy="145" r="35" fill="#fca5a5" stroke="#dc2626" stroke-width="3"/><text x="320" y="152" text-anchor="middle">C=O</text><path d="M190 145H270M370 145H450" stroke="#2563eb" stroke-width="4"/><text x="320" y="235" text-anchor="middle">Nucleophilic addition</text>';break;
 case 'amine': s='<circle cx="320" cy="145" r="30" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/><text x="320" y="152" text-anchor="middle">N</text><path d="M320 115L250 55M350 145L440 145M320 175L250 235" stroke="#64748b" stroke-width="4"/><text x="320" y="280" text-anchor="middle">R–NH₂ / basicity</text>';break;
 case 'alcohol': s='<circle cx="320" cy="145" r="38" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="320" y="152" text-anchor="middle">O–H</text><path d="M282 145H190M358 145H450" stroke="#64748b" stroke-width="4"/><text x="320" y="235" text-anchor="middle">Alcohol / Phenol / Ether</text>';break;
 case 'biomolecule': s='<path d="M100 145Q155 65 210 145T320 145T430 145T540 145" stroke="#2563eb" stroke-width="5" fill="none"/>'+Array.from({length:8},(_,i)=>'<circle cx="'+(120+i*58)+'" cy="'+(145+(i%2?20:-20))+'" r="9" fill="'+(i%2?'#16a34a':'#d97706')+'"/>').join('')+'<text x="320" y="270" text-anchor="middle">Monomer → polymer</text>';break;
 case 'function': s='<rect x="95" y="90" width="130" height="110" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><rect x="415" y="90" width="130" height="110" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><path d="M225 145H415" stroke="#d97706" stroke-width="4"/><path d="M415 145l-14 -9v18z" fill="#d97706"/><text x="160" y="150" text-anchor="middle">Domain</text><text x="480" y="150" text-anchor="middle">Range</text><text x="320" y="235" text-anchor="middle">f : A → B</text>';break;
 case 'invtrig': s=axes+'<path d="M95 230Q220 230 320 145T545 60" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M95 60L545 230" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 5"/><text x="320" y="285" text-anchor="middle">Principal-value branch</text>';break;
 case 'matrix': s='<path d="M230 70H205V220H230M410 70H435V220H410" stroke="#2563eb" stroke-width="4" fill="none"/>'+Array.from({length:9},(_,i)=>'<rect x="'+(250+(i%3)*55)+'" y="'+(80+Math.floor(i/3)*45)+'" width="42" height="34" rx="4" fill="'+(i%2?'#dbeafe':'#dcfce7')+'" stroke="#64748b"/><text x="'+(271+(i%3)*55)+'" y="'+(103+Math.floor(i/3)*45)+'" text-anchor="middle">'+(i+1)+'</text>').join('')+'<text x="320" y="270" text-anchor="middle">m × n matrix</text>';break;
 case 'determinant': s='<path d="M240 70H220V220H240M400 70H420V220H400" stroke="#dc2626" stroke-width="4" fill="none"/>'+['a','b','c','d'].map((x,i)=>'<text x="'+(280+(i%2)*70)+'" y="'+(125+Math.floor(i/2)*65)+'" font-size="28" text-anchor="middle">'+x+'</text>').join('')+'<text x="320" y="270" text-anchor="middle">|A| = ad − bc</text>';break;
 case 'derivative': s=axes+'<path d="M85 215Q200 210 285 150T560 55" stroke="#2563eb" stroke-width="4" fill="none"/><path d="M180 195L440 80" stroke="#dc2626" stroke-width="3"/><circle cx="310" cy="140" r="6" fill="#d97706"/><text x="320" y="285" text-anchor="middle">dy/dx = slope of tangent</text>';break;
 case 'integral': s=axes+'<path d="M110 210Q180 60 260 115T550 80L550 245H110Z" fill="#bfdbfe" fill-opacity=".7" stroke="#2563eb" stroke-width="3"/>'+Array.from({length:8},(_,i)=>'<path d="M'+(140+i*48)+' 245V'+(200-i*12)+'" stroke="#16a34a" stroke-width="2" stroke-dasharray="3 3"/>').join('')+'<text x="320" y="285" text-anchor="middle">Area = ∫ₐᵇ f(x) dx</text>';break;
 case 'differential': s=axes+'<path d="M90 220Q150 65 230 140T390 170T560 70" fill="none" stroke="#2563eb" stroke-width="4"/><path d="M90 220L560 70" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 5"/><text x="320" y="285" text-anchor="middle">dy/dx = f(x,y)</text>';break;
 case 'vector': s='<path d="M320 225L470 85M320 225L150 145M320 225L320 45" stroke="#2563eb" stroke-width="4"/><path d="M470 85l-16 4 10 11zM150 145l16 -2 -8 12zM320 45l-8 15h16z" fill="#2563eb"/><path d="M320 225L430 180" stroke="#d97706" stroke-width="5"/><text x="450" y="175">a⃗</text>';break;
 case 'space': s='<path d="M150 225L300 225L470 175L320 175Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/><path d="M300 225V75L470 25V175" fill="none" stroke="#16a34a" stroke-width="3"/><path d="M150 225V75L300 75" stroke="#64748b" stroke-width="3" fill="none"/><text x="320" y="270" text-anchor="middle">x, y, z coordinates</text>';break;
 case 'linear': s=axes+'<path d="M110 225L510 65L510 225Z" fill="#bbf7d0" fill-opacity=".6" stroke="#16a34a" stroke-width="3"/><path d="M110 225L510 65" stroke="#2563eb" stroke-width="3"/><circle cx="310" cy="145" r="7" fill="#dc2626"/><text x="320" y="285" text-anchor="middle">Feasible region</text>';break;
 case 'probability': s='<path d="M110 230V80M110 230H530" stroke="#64748b" stroke-width="3"/>'+Array.from({length:7},(_,i)=>'<rect x="'+(145+i*52)+'" y="'+(220-[18,42,75,105,75,42,18][i])+'" width="32" height="'+[18,42,75,105,75,42,18][i]+'" fill="#93c5fd" stroke="#2563eb"/>').join('')+'<text x="320" y="275" text-anchor="middle">Σ P(X=x) = 1</text>';break;
 default: s=axes+'<path d="M90 215L510 75" stroke="#2563eb" stroke-width="4"/><circle cx="320" cy="145" r="9" fill="#d97706"/>';
 }
 return '<svg data-concept="'+k+'" viewBox="0 0 640 310" role="img" aria-label="'+titleText+'" class="diagram2d"><text x="320" y="25" text-anchor="middle" font-size="15" font-weight="700" fill="#172033">'+titleText+'</text>'+s+'<g fill="#475569" font-size="11" text-anchor="middle"><text x="160" y="303">'+L[0]+'</text><text x="320" y="303">'+L[1]+'</text><text x="480" y="303">'+L[2]+'</text></g></svg>';
}
function modelFrame(S,k,t,P,title){
 var q=t*Math.PI*2,scale=+(P.scale||1),x;
 S.floor([[-2,-1.1,-1.5],[2,-1.1,-1.5],[2,-1.1,1.5],[-2,-1.1,1.5]],'#dbe7d0',.95,'#7d9b70');
 switch(k){
 case 'charge': S.ball([-.7,0,0],.2,'phys');S.ball([.7,0,0],.2,'warn');S.arrow([-.45,.35,0],[.45,.35,0],'good',2);S.text([0,.65,0],'Coulomb force','ink',10,'center',true);break;
 case 'dipole': S.ball([-.7,0,0],.2,'phys');S.ball([.7,0,0],.2,'warn');S.arrow([-.45,.4,0],[.45,.4,0],'good',2);S.ring([0,0,0],1,'xz','muted',1);break;
 case 'field': S.ball([0,0,0],.22,'gold');for(var i=0;i<8;i++){var a=i*Math.PI/4;S.arrow([.3*Math.cos(a),0,.3*Math.sin(a)],[1.1*Math.cos(a),0,1.1*Math.sin(a)],'phys',1.7);}break;
 case 'capacitor': S.box([-.48,0,0],[.08,1.1,.85],'phys');S.box([.48,0,0],[.08,1.1,.85],'warn');for(var a=-.6;a<=.6;a+=.3)S.arrow([-.3,a,0],[.3,a,0],'good',1.2);break;
 case 'current': S.rod([-1,0,0],[1,0,0],.07,'muted');S.box([0,.15,0],[.45,.35,.5],'gold');for(var a=-.6;a<=.6;a+=.4)S.arrow([-1,a,0],[1,a,0],'good',1.4);break;
 case 'magnet': S.box([-.45,0,0],[.6,.45,.45],'warn');S.box([.45,0,0],[.6,.45,.45],'phys');S.ring([0,0,0],.9,'xz','good',2);S.arrow([0,0,0],[Math.cos(q),.2,Math.sin(q)],'gold',2);break;
 case 'induction': for(var n=0;n<7;n++){var a=n*Math.PI/3.5;S.ring([0,0,0],.45+n*.04,'xz','phys',1.5);}S.rod([-1,.2,0],[1,.2,0],.08,'gold');break;
 case 'ac': var pts=[];for(var n=0;n<=40;n++){x=-1.5+n*.075;pts.push([x,.55*Math.sin(n/40*Math.PI*4-q),0]);}S.path(pts,'phys',3);S.axes(1.3,['t','V','']);break;
 case 'emwave': var p1=[],p2=[];for(var n=0;n<=30;n++){x=-1.4+n*.093;p1.push([x,.45*Math.sin(n/30*Math.PI*4-q),0]);p2.push([x,0,.45*Math.cos(n/30*Math.PI*4-q)]);}S.path(p1,'phys',3);S.path(p2,'good',3);break;
 case 'optics': S.rod([-1.3,0,0],[1.3,0,0],.03,'muted');S.box([-.1,0,0],[.12,1.2,.7],'phys');S.ball([-1,.35,0],.12,'gold');S.arrow([-1,.35,0],[0,0,0],'warn',2);S.arrow([0,0,0],[1,.35,0],'good',2);break;
 case 'interference': for(var n=0;n<6;n++){S.ring([-.65+n*.26,0,0],.38+n*.08,'yz','phys',1.3);}S.box([1.15,0,0],[.08,1.2,.7],'good');break;
 case 'photoelectric': S.box([-.7,0,0],[.08,1,.8],'gold');S.box([.7,0,0],[.08,1,.8],'phys');for(var n=0;n<6;n++)S.ball([-.35+n*.13,.25*Math.sin(q+n),.12*Math.cos(q+n)],.06,'warn');break;
 case 'atom': S.ball([0,0,0],.24,'gold');S.ring([0,0,0],.65,'xz','phys',2);S.ring([0,0,0],1.05,'xy','good',2);S.ball([Math.cos(q)*.65,0,Math.sin(q)*.65],.09,'warn');break;
 case 'nucleus': for(var n=0;n<16;n++){var a=n*2.399,r=.15+(n%5)*.12;S.ball([Math.cos(a)*r,Math.sin(a)*r,Math.sin(a*2)*.25],.11,n%2?'phys':'warn');}S.ring([0,0,0],.85,'xz','muted',1);break;
 case 'semiconductor': S.box([-.48,0,0],[.8,.85,.8],'phys');S.box([.48,0,0],[.8,.85,.8],'warn');S.box([0,0,0],[.12,.9,.85],'gold');break;
 case 'solution': S.box([0,-.05,0],[1.2,1.1,.85],'phys');for(var n=0;n<14;n++)S.ball([-.45+(n%4)*.3,-.35+Math.floor(n/4)*.22,.48*Math.sin(n)],.06,n%2?'warn':'good');break;
 case 'electrochem': S.box([-.55,0,0],[.65,1,.7],'phys');S.box([.55,0,0],[.65,1,.7],'good');S.rod([-.55,.6,0],[.55,.6,0],.05,'gold');S.arrow([-.2,.8,0],[.2,.8,0],'warn',2);break;
 case 'kinetics': for(var n=0;n<12;n++)S.ball([Math.sin(q+n*2.1)*.8,Math.cos(q+n)*.45,Math.sin(n*1.3)*.5],.07,'phys');S.box([0,-.55,0],[1.7,.1,1.1],'muted');break;
 case 'coordination': S.ball([0,0,0],.22,'gold');for(var n=0;n<6;n++){var a=n*Math.PI/3;S.rod([0,0,0],[Math.cos(a),Math.sin(a)*.7,Math.sin(a)*.6],.04,'muted');S.ball([Math.cos(a),Math.sin(a)*.7,Math.sin(a)*.6],.15,'good');}break;
 case 'dblock': for(var n=0;n<5;n++)S.box([-.9+n*.45,0,0],[.32,.8,.6],n%2?'good':'phys');break;
 case 'substitution': S.ball([0,0,0],.22,'gold');S.ball([-.8,.5,0],.16,'phys');S.ball([.8,.5,0],.16,'warn');S.arrow([-.55,.35,0],[.45,.1,0],'good',2);break;
 case 'carbonyl': S.ball([0,0,0],.25,'warn');S.rod([-.9,0,0],[0,0,0],.05,'muted');S.rod([0,0,0],[.7,.5,0],.05,'phys');S.rod([0,0,0],[.7,-.5,0],.05,'good');break;
 case 'amine': S.ball([0,0,0],.25,'good');for(var n=0;n<3;n++){var a=n*2.094;S.rod([0,0,0],[Math.cos(a),Math.sin(a),.3],.04,'muted');S.ball([Math.cos(a),Math.sin(a),.3],.12,'phys');}break;
 case 'alcohol': S.ball([0,0,0],.23,'warn');S.rod([0,0,0],[.8,.2,0],.05,'muted');S.ball([.8,.2,0],.16,'good');S.text([0,.75,0],'O–H','ink',11,'center',true);break;
 case 'biomolecule': for(var n=0;n<10;n++){var a=n*.7;S.ball([Math.cos(a)*.65,-.8+n*.17,Math.sin(a)*.65],.1,n%2?'good':'phys');}break;
 case 'function': S.box([-.65,0,0],[.65,.85,.55],'phys');S.box([.65,0,0],[.65,.85,.55],'good');S.arrow([-.15,0,0],[.15,0,0],'gold',2);break;
 case 'invtrig': S.axes(1.3,['x','y','']);var p=[];for(var n=0;n<=30;n++){x=-1.4+n*.093;p.push([x,.55*Math.asin(Math.max(-1,Math.min(1,x/1.4))),0]);}S.path(p,'phys',3);break;
 case 'matrix': for(var r=0;r<3;r++)for(var c=0;c<3;c++)S.box([-.6+c*.6,.6-r*.6,0],[.5,.45,.1],(r+c)%2?'good':'phys');break;
 case 'determinant': S.box([-.4,.35,0],[.65,.5,.12],'phys');S.box([.4,-.35,0],[.65,.5,.12],'good');S.rod([-.8,.8,0],[.8,-.8,0],.025,'warn');break;
 case 'derivative': S.axes(1.3,['x','y','']);var p=[];for(var n=0;n<=30;n++){x=-1.4+n*.093;p.push([x,.3*x*x,0]);}S.path(p,'phys',3);S.rod([-.8,.8,0],[.8,-.2,0],.035,'warn');break;
 case 'integral': S.axes(1.3,['x','y','']);var p=[];for(var n=0;n<=30;n++){x=-1.4+n*.093;p.push([x,.5*Math.sin(x+q*.1)+.55,0]);}S.path(p,'phys',3);S.box([0,-.5,0],[1.8,.04,.7],'good');break;
 case 'differential': S.axes(1.3,['x','y','']);var p=[];for(var n=0;n<=30;n++){x=-1.4+n*.093;p.push([x,.55*Math.exp(x*.35-q*.05)-.3,0]);}S.path(p,'phys',3);break;
 case 'vector': S.axes(1.4,['x','y','z']);S.arrow([0,0,0],[.8,.6,.7],'phys',3);S.arrow([0,0,0],[-.7,.3,.6],'good',3);S.arrow([0,0,0],[.2,.9,-.6],'warn',3);break;
 case 'space': S.axes(1.4,['x','y','z']);S.path([[-1,-.6,-.5],[.8,.5,.6]],'phys',3);S.path([[-.8,.6,.5],[.7,-.5,-.6]],'good',3);S.ball([0,0,0],.09,'gold');break;
 case 'linear': S.axes(1.3,['x','y','']);S.box([0,-.7,0],[1.2,.08,.9],'good');S.path([[-1,.8,0],[1,-.8,0]],'phys',3);break;
 case 'probability': for(var n=0;n<7;n++)S.box([-.9+n*.3,.15+Math.sin(n/6*Math.PI)*.45,0],[.18,.3+Math.sin(n/6*Math.PI)*.5,.5],'phys');break;
 default: S.axes(1.3,['x','y','z']);S.box([0,0,0],[1,1,1],'phys');
 }
 S.hud(.5,.93,title.slice(0,46),'accent',10,'center',true);
}
chapters.filter(ch=>ch.cls===12&&['physics','chemistry','maths'].includes(ch.subject)).forEach(ch=>(ch.sections||[]).forEach((section,i)=>{
 var title=section.h?.en||('Topic '+(i+1)),hi=section.h?.hi||title,k=type(ch.subject,title),key='c12_'+ch.subject+'_'+ch.ord+'_'+(i+1);
 section.dg=key+'_2d';section.d3=key+'_3d';
 DG[section.dg]=lang=>svg(lang==='hi'?hi:title,lang==='hi',k);
 D3[section.d3]={en:title,hi:hi,h:1.4,duration:12,view:{yaw:-.35,pitch:.18,zoom:1},params:[{k:'scale',en:'Model scale',hi:'मॉडल पैमाना',min:.7,max:1.6,val:1,step:.1}],frame:function(S,t,P){modelFrame(S,k,t,P,title);}};
}));
w.VENU_CLASS12_ADVANCED_VISUALS={enabled:true,topicKeys:true,conceptFamilies:35};
})(window);
