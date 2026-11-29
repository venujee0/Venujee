(function(){'use strict';var DG=window.VENU_DG;
DG.vernier=function(l){
 var h=l==='hi',labels=h?['आंतरिक माप के छोटे जबड़े','बाहरी माप के बड़े जबड़े','मुख्य पैमाना (mm)','चल वर्नियर पैमाना','लॉक स्क्रू','गहराई छड़']:['Inside jaws','Outside jaws','Main scale (mm)','Sliding vernier scale','Lock screw','Depth rod'];
 var main='',nums='',v='',vn='',x0=155,step=5,zero=355;
 for(var i=0;i<=90;i++){var x=x0+i*step,major=i%10===0,mid=i%5===0;main+='<path d="M'+x+' 112v'+(major?27:mid?19:11)+'"/>';if(major)nums+='<text x="'+x+'" y="103" text-anchor="middle">'+(i/10)+'</text>';}
 for(var j=0;j<=10;j++){var x=zero+j*4.5;v+='<path d="M'+x+' 184v'+(j===7?27:17)+'" stroke="'+(j===7?'#dc7a08':'#1d4ed8')+'" stroke-width="'+(j===7?3:1.5)+'"/>';if(j%2===0)vn+='<text x="'+x+'" y="222" text-anchor="middle">'+j+'</text>';}
 var esc=window.VENU_RUNTIME.esc;
 return '<svg class="diagram2d instrument2d" viewBox="0 0 760 330" role="img" aria-label="'+esc(h?'वर्नियर कैलिपर्स का अनुपातिक आरेख':'Proportional vernier caliper diagram')+'"><defs><linearGradient id="vc2metal" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".5" stop-color="#cbd5e1"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>'+
 '<rect x="150" y="116" width="470" height="42" rx="5" fill="url(#vc2metal)" stroke="#475569" stroke-width="2"/><g fill="none" stroke="#1e293b" stroke-width="1.2">'+main+'</g><g fill="#172033" font-size="11">'+nums+'</g>'+
 '<rect x="338" y="160" width="115" height="70" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><path d="M355 160V230" stroke="#1d4ed8" stroke-width="2"/><g fill="none">'+v+'</g><g fill="#172033" font-size="10">'+vn+'</g>'+
 '<path d="M150 116V48H174V116M150 158V276H174V158" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/><path d="M174 48H202V78H174M174 246H202V276H174" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/>'+
 '<path d="M438 116V61H462V116M438 158V276H462V158" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/><path d="M438 61H466V88H438" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/><path d="M438 250H466V276H438" fill="url(#vc2metal)" stroke="#475569" stroke-width="3"/>'+
 '<rect x="380" y="82" width="25" height="25" rx="4" fill="#64748b" stroke="#334155"/><path d="M392 82V66" stroke="#334155" stroke-width="5"/><path d="M620 137H684" stroke="#475569" stroke-width="5"/><path d="M684 137l-12 -7v14z" fill="#475569"/>'+
 '<path d="M187 48V25H240M187 276V299H240M300 116V43H340M400 230V258H500M392 66V30H545M645 137V83H690" fill="none" stroke="#334155" stroke-width="1.4"/>'+
 '<g fill="#172033" font-size="12" font-weight="600"><text x="245" y="29">'+labels[0]+'</text><text x="245" y="303">'+labels[1]+'</text><text x="345" y="39">'+labels[2]+'</text><text x="505" y="262">'+labels[3]+'</text><text x="550" y="32">'+labels[4]+'</text><text x="695" y="79" text-anchor="end">'+labels[5]+'</text></g>'+
 '<text x="380" y="319" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">'+(h?'10 वर्नियर भाग = 9 मुख्य भाग · अल्पतमांक = 0.1 mm':'10 VSD = 9 MSD · Least count = 0.1 mm')+'</text></svg>';
};})();