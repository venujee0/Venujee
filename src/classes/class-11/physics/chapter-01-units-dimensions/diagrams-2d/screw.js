(function(){'use strict';var DG=window.VENU_DG;
DG.screw=function(l){
 var h=l==='hi',lab=h?['U-आकार फ्रेम','एनविल','वस्तु / तार','स्पिंडल','स्लीव: मुख्य पैमाना','थिम्बल: वृत्ताकार पैमाना','रैचेट']:['U-frame','Anvil','Object / wire','Spindle','Sleeve: main scale','Thimble: circular scale','Ratchet'];
 var ticks='',circ='';
 for(var i=0;i<=20;i++){var x=340+i*7;ticks+='<path d="M'+x+' 145v'+(i%5===0?20:10)+'"/>';if(i%5===0)ticks+='<text x="'+x+'" y="137" text-anchor="middle" stroke="none" fill="#172033" font-size="9">'+(i/2)+'</text>';}
 for(var j=0;j<50;j++){var a=j*2*Math.PI/50,y=145+45*Math.sin(a),x=565+45*Math.cos(a);circ+='<path d="M'+(565+39*Math.cos(a)).toFixed(1)+' '+(145+39*Math.sin(a)).toFixed(1)+'L'+x.toFixed(1)+' '+y.toFixed(1)+'"/>';}
 return '<svg class="diagram2d instrument2d" viewBox="0 0 760 330" role="img" aria-label="'+(h?'माइक्रोमीटर स्क्रू गेज का नामांकित आरेख':'Labelled micrometer screw gauge diagram')+'"><defs><linearGradient id="sg2metal" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".5" stop-color="#cbd5e1"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>'+
 '<path d="M205 55H270Q300 55 300 85V235Q300 265 270 265H205Q165 265 165 225V95Q165 55 205 55Z" fill="url(#sg2metal)" stroke="#475569" stroke-width="7"/>'+
 '<path d="M215 90H265V230H215" fill="none" stroke="#64748b" stroke-width="13"/>'+
 '<rect x="265" y="126" width="26" height="38" rx="3" fill="#64748b" stroke="#334155" stroke-width="2"/>'+
 '<path d="M291 145H322" stroke="#475569" stroke-width="16"/>'+
 '<rect x="322" y="132" width="24" height="26" rx="3" fill="#d97706" stroke="#92400e" stroke-width="2"/>'+
 '<path d="M346 145H425" stroke="#334155" stroke-width="14"/>'+
 '<g stroke="#64748b" stroke-width="1.3">'+Array.from({length:7},(_,i)=>'<path d="M'+(354+i*9)+' 138l5 14"/>').join('')+'</g>'+
 '<rect x="425" y="113" width="130" height="64" rx="5" fill="url(#sg2metal)" stroke="#475569" stroke-width="2"/><path d="M425 145H555" stroke="#334155" stroke-width="2"/><g fill="none" stroke="#172033" stroke-width="1.1">'+ticks+'</g>'+
 '<circle cx="565" cy="145" r="48" fill="#94a3b8" stroke="#334155" stroke-width="3"/><circle cx="565" cy="145" r="36" fill="none" stroke="#475569" stroke-width="2"/><g fill="none" stroke="#172033" stroke-width="1.1">'+circ+'</g>'+
 '<rect x="612" y="122" width="58" height="46" rx="12" fill="#64748b" stroke="#334155" stroke-width="3"/><path d="M623 125v40M635 125v40M647 125v40M659 125v40" stroke="#cbd5e1" stroke-width="2"/>'+
 '<path d="M180 55V28H70M278 126V35H315M334 160V270H250M470 113V30H470M570 97V35H640M640 168V255H690" fill="none" stroke="#334155" stroke-width="1.4"/>'+
 '<g fill="#172033" font-size="12" font-weight="600"><text x="65" y="23">'+lab[0]+'</text><text x="320" y="36">'+lab[1]+'</text><text x="245" y="286">'+lab[2]+'</text><text x="470" y="24">'+lab[3]+'</text><text x="640" y="29" text-anchor="end">'+lab[4]+'</text><text x="695" y="260" text-anchor="end">'+lab[5]+'</text><text x="642" y="302">'+lab[6]+'</text></g>'+
 '<text x="380" y="320" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">'+(h?'पिच = एक चक्कर में स्पिंडल की आगे बढ़त · अल्पतमांक = पिच / वृत्ताकार भाग':'Pitch = spindle advance per turn · Least count = pitch / circular divisions')+'</text></svg>';
};})();