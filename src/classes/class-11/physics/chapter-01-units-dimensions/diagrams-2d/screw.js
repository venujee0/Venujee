(function(){'use strict';var DG=window.VENU_DG;
DG.screw=function(l){
 var h=l==='hi',esc=window.VENU_RUNTIME.esc;
 var lab=h?['U-फ्रेम','एनविल','मापी जाने वाली वस्तु','स्पिंडल','स्लीव / मुख्य पैमाना','थिम्बल / वृत्ताकार पैमाना','रैचेट']:['U-frame','Anvil','Object being measured','Spindle','Sleeve / main scale','Thimble / circular scale','Ratchet'];
 var ticks='',circ='';
 for(var i=0;i<=20;i++){var x=278+i*9;ticks+='<path d="M'+x+' 105v'+(i%5===0?22:12)+'"/>';if(i%5===0)ticks+='<text x="'+x+'" y="94" text-anchor="middle" stroke="none" fill="#172033" font-size="10">'+(i/2)+'</text>';}
 for(var j=0;j<50;j++){var y=105+j*2.25;circ+='<path d="M520 '+y.toFixed(1)+'h'+(j%5===0?19:10)+'"/>';}
 return '<svg class="diagram2d instrument2d" viewBox="0 0 760 310" role="img" aria-label="'+esc(h?'माइक्रोमीटर स्क्रू गेज का नामांकित आरेख':'Labelled micrometer screw gauge diagram')+'"><defs><linearGradient id="sg2metal" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".5" stop-color="#cbd5e1"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>'+
 '<path d="M168 54H238Q270 54 270 86V218Q270 250 238 250H168Q130 250 130 212V92Q130 54 168 54Z" fill="url(#sg2metal)" stroke="#475569" stroke-width="7"/><path d="M166 90H226V214H166" fill="none" stroke="#64748b" stroke-width="13"/>'+
 '<rect x="225" y="130" width="28" height="44" rx="3" fill="#64748b" stroke="#334155" stroke-width="2"/><path d="M253 152H326" stroke="#475569" stroke-width="17"/><path d="M326 152H384" stroke="#0f766e" stroke-width="13"/><rect x="382" y="137" width="14" height="30" rx="2" fill="#d97706" stroke="#92400e" stroke-width="2"/><path d="M396 152H510" stroke="#475569" stroke-width="17"/>'+
 '<rect x="275" y="82" width="248" height="140" rx="8" fill="url(#sg2metal)" stroke="#475569" stroke-width="2"/><path d="M275 152H523" stroke="#334155" stroke-width="2"/><g fill="none" stroke="#1f2937" stroke-width="1.2">'+ticks+'</g>'+
 '<rect x="500" y="91" width="92" height="122" rx="18" fill="#9ca3af" stroke="#334155" stroke-width="3"/><path d="M516 98V206" stroke="#475569" stroke-width="2"/><g fill="none" stroke="#172033" stroke-width="1.2">'+circ+'</g>'+
 '<rect x="588" y="117" width="54" height="70" rx="13" fill="#64748b" stroke="#334155" stroke-width="3"/><path d="M600 120v64M612 120v64M624 120v64" stroke="#cbd5e1" stroke-width="2"/>'+
 '<path d="M180 54V28H80M238 130V32H285M345 152V265H255M460 82V27H505M548 91V28H610M616 187V255H675" fill="none" stroke="#334155" stroke-width="1.4"/>'+
 '<g fill="#172033" font-size="12" font-weight="600"><text x="75" y="23">'+lab[0]+'</text><text x="290" y="35">'+lab[1]+'</text><text x="250" y="280">'+lab[2]+'</text><text x="510" y="23">'+lab[3]+'</text><text x="615" y="24">'+lab[4]+'</text><text x="680" y="260" text-anchor="end">'+lab[5]+'</text></g><text x="620" y="291" fill="#172033" font-size="12">'+lab[6]+'</text>'+
 '<text x="380" y="304" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">'+(h?'पिच = एक चक्कर में आगे बढ़ी दूरी · अल्पतमांक = पिच / वृत्ताकार भाग':'Pitch = advance per revolution · Least count = pitch / circular divisions')+'</text></svg>';
};})();