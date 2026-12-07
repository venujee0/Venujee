(function(){'use strict';var DG=window.VENU_DG;
DG.vernier=function(l){
 var h=l==='hi',esc=window.VENU_RUNTIME.esc;
 var labels=h?['आंतरिक माप के छोटे जबड़े','बाहरी माप के बड़े जबड़े','मुख्य पैमाना (cm)','चल वर्नियर पैमाना','लॉक स्क्रू','गहराई छड़']:['Inside jaws','Outside jaws','Main scale (cm)','Sliding vernier scale','Lock screw','Depth rod'];
 var main='',nums='',v='',vn='',x0=170,step=5,zero=x0+32.7*step;
 for(var i=0;i<=90;i++){var x=x0+i*step,major=i%10===0,mid=i%5===0;main+='<path d="M'+x+' 118v'+(major?25:mid?18:10)+'"/>';if(major)nums+='<text x="'+x+'" y="108" text-anchor="middle">'+(i/10)+'</text>';}
 for(var j=0;j<=10;j++){var x=zero+j*step*.9;v+='<path d="M'+x.toFixed(1)+' 183v'+(j===7?28:17)+'" stroke="'+(j===7?'#dc7a08':'#1d4ed8')+'" stroke-width="'+(j===7?3:1.5)+'"/>';if(j%2===0)vn+='<text x="'+x.toFixed(1)+'" y="222" text-anchor="middle">'+j+'</text>';}
 return '<svg class="diagram2d instrument2d" viewBox="0 0 760 330" role="img" aria-label="'+esc(h?'वर्नियर कैलिपर्स का अनुपातिक आरेख':'Proportional vernier caliper diagram')+'"><defs><linearGradient id="vc2metal" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".5" stop-color="#cbd5e1"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>'+
 '<rect x="145" y="122" width="480" height="42" rx="5" fill="url(#vc2metal)" stroke="#475569" stroke-width="2"/><rect x="170" y="193" width="'+(zero-170).toFixed(1)+'" height="14" rx="7" fill="#d97706" stroke="#92400e" stroke-width="1.5"/><g fill="none" stroke="#1e293b" stroke-width="1.2">'+main+'</g><g fill="#172033" font-size="11">'+nums+'</g>'+
 /* Sliding carriage surrounds the main beam; its zero is at 32.7 mm. */
 '<rect x="'+(zero-16).toFixed(1)+'" y="163" width="126" height="70" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><path d="M'+zero.toFixed(1)+' 163V233" stroke="#1d4ed8" stroke-width="2"/><g fill="none">'+v+'</g><g fill="#172033" font-size="10">'+vn+'</g>'+
 /* Fixed jaw and its short upper inside jaw. */
 '<path d="M145 122V48H170V122M145 164V278H170V164M170 48H194V76H170M120 250H145V278H120" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/>'+
 /* Moving jaw is attached to the sliding carriage and remains parallel. */
 '<path d="M'+zero.toFixed(1)+' 122V62H'+(zero+22).toFixed(1)+'V122M'+zero.toFixed(1)+' 164V278H'+(zero+22).toFixed(1)+'V164M'+zero.toFixed(1)+' 62H'+(zero-26).toFixed(1)+'V83H'+zero.toFixed(1)+'M'+(zero+22).toFixed(1)+' 252H'+(zero+48).toFixed(1)+'V278H'+(zero+22).toFixed(1)+'" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/>'+
 '<rect x="'+(zero+39).toFixed(1)+'" y="87" width="24" height="20" rx="4" fill="#64748b" stroke="#334155"/><path d="M'+(zero+51).toFixed(1)+' 87V69" stroke="#334155" stroke-width="5"/>'+
 '<path d="M625 143H690" stroke="#475569" stroke-width="5"/><path d="M690 143l-12 -7v14z" fill="#475569"/>'+
 '<path d="M181 48V25H250M181 278V300H250M300 118V42H340M'+(zero+52).toFixed(1)+' 233V260H520M'+(zero+51).toFixed(1)+' 69V30H560M648 143V83H700" fill="none" stroke="#334155" stroke-width="1.4"/>'+
 '<g fill="#172033" font-size="12" font-weight="600"><text x="255" y="29">'+labels[0]+'</text><text x="255" y="305">'+labels[1]+'</text><text x="345" y="38">'+labels[2]+'</text><text x="525" y="264">'+labels[3]+'</text><text x="565" y="34">'+labels[4]+'</text><text x="700" y="79" text-anchor="end">'+labels[5]+'</text></g>'+
 '<text x="380" y="319" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">'+(h?'उदाहरण: 32 mm + 7 × 0.1 mm = 32.7 mm':'Example: 32 mm + 7 × 0.1 mm = 32.7 mm')+'</text></svg>';
};})();