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

  _reg2d("dg_maths-binomial-theorem_s13",{"titleEn":"Binomial inequalities and bounds","titleHi":"द्विपद असमिकाएँ एवं सीमाएँ","badge":"Class 11 · MATHS","formula":"","kind":"inequality_wavy","variant":"default","p1":{"label":"Root r₁","min":-4,"max":0,"step":0.5,"val":-2},"p2":{"label":"Root r₂","min":0.5,"max":4,"step":0.5,"val":2}});
  _reg2d("dg_maths-binomial-theorem_s24",{"titleEn":"Negative integral index binomial expansion","titleHi":"ऋणात्मक पूर्णांक घात का द्विपद प्रसार","badge":"Class 11 · MATHS","formula":"","kind":"integral_area","variant":"default","p1":{"label":"Lower a","min":0,"max":3,"step":0.5,"val":1},"p2":{"label":"Upper b","min":2,"max":6,"step":0.5,"val":4.5}});
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="maths-binomial-theorem";});
  if(ch&&ch.sections&&ch.sections[13]&&typeof (window.VENU_DG||{})[ch.sections[13].dg]!=="function")ch.sections[13].dg="dg_maths-binomial-theorem_s13";
  if(ch&&ch.sections&&ch.sections[24]&&typeof (window.VENU_DG||{})[ch.sections[24].dg]!=="function")ch.sections[24].dg="dg_maths-binomial-theorem_s24";
})();
