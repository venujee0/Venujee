(function(){
'use strict';
  function _esc2d(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function _reg2d(k,cfg){
    if(window.VENU_TOPIC_2D)window.VENU_TOPIC_2D.register(k,cfg);
    if(window.VENU_DG&&typeof window.VENU_DG[k]!=="function"){
      window.VENU_DG[k]=function(lang){
        var hi=lang==="hi";
        var t=_esc2d(hi?(cfg.titleHi||cfg.titleEn):(cfg.titleEn||cfg.titleHi));
        var f=_esc2d(cfg.formula||"");
        var b=_esc2d(cfg.badge||"Class 11 · MATHS");
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" role="img" aria-label="'+t+'"><rect width="640" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1"/><text x="24" y="32" font-size="11" font-weight="700" fill="#2563eb">'+b+'</text><text x="24" y="58" font-size="15" font-weight="700" fill="#0f172a">'+t+'</text><line x1="40" y1="150" x2="600" y2="150" stroke="#64748b" stroke-width="2"/><line x1="320" y1="80" x2="320" y2="210" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M 90 190 Q 320 75 550 185" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="320" cy="132" r="5" fill="#dc2626"/><text x="24" y="222" font-size="12" font-weight="600" fill="#334155">'+f+'</text></svg>';
      };
    }
  }

  _reg2d("dg_maths-introduction-3d-geometry_s7",{"titleEn":"Direction cosines and identity","titleHi":"दिक्-कोसाइन एवं सर्वसमिका","badge":"Class 11 · MATHS","formula":"","kind":"trig_unit","variant":"default","p1":{"label":"θ (°)","min":0,"max":360,"step":15,"val":45},"p2":{"label":"Amp","min":0.5,"max":1.5,"step":0.1,"val":1}});
  _reg2d("dg_maths-introduction-3d-geometry_s25",{"titleEn":"Locus in three-dimensional space","titleHi":"त्रिविमीय अंतरिक्ष में बिंदुपथ","badge":"Class 11 · MATHS","formula":"","kind":"straight_line_2d","variant":"default","p1":{"label":"Slope m","min":-4,"max":4,"step":0.5,"val":1.5},"p2":{"label":"Intercept c","min":-4,"max":4,"step":0.5,"val":1}});
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="maths-introduction-3d-geometry";});
  if(ch&&ch.sections&&ch.sections[7]&&typeof (window.VENU_DG||{})[ch.sections[7].dg]!=="function")ch.sections[7].dg="dg_maths-introduction-3d-geometry_s7";
  if(ch&&ch.sections&&ch.sections[25]&&typeof (window.VENU_DG||{})[ch.sections[25].dg]!=="function")ch.sections[25].dg="dg_maths-introduction-3d-geometry_s25";
})();
