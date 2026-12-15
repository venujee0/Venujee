(function(){
'use strict';
  function _reg3d(k,cfg){
    if(window.VENU_TOPIC_3D)window.VENU_TOPIC_3D.register(k,cfg);
    if(window.VENU_D3&&!window.VENU_D3[k]){
      window.VENU_D3[k]={title:(cfg&&cfg.en)||k,frame:function(S,t,p,lang){if(S&&S.axes)S.axes(4);if(S&&S.line)S.line([0,0,0],[2,2,2]);}};
    }
  }

  _reg3d("d3_maths-conic-sections_s0",{"en":"3D · Conics and eccentricity","hi":"3D · शंकु परिच्छेद एवं उत्केन्द्रता","baseKind":"conic3d","variant":"default"});
  _reg3d("d3_maths-conic-sections_s9",{"en":"3D · Identify conics from equations and parameters","hi":"3D · समीकरण एवं प्राचलों से शंकु परिच्छेद पहचानना","baseKind":"conic3d","variant":"default"});
  _reg3d("d3_maths-conic-sections_s18",{"en":"3D · Degenerate conics and the general second-degree equation","hi":"3D · अपभ्रष्ट शंकु परिच्छेद एवं सामान्य द्वितीय-घात समीकरण","baseKind":"conic3d","variant":"default"});
  _reg3d("d3_maths-conic-sections_s31",{"en":"3D · Degenerate conics","hi":"3D · अपसारी शंकु परिच्छेद","baseKind":"conic3d","variant":"default"});
  _reg3d("d3_maths-conic-sections_s34",{"en":"3D · Focus–directrix definition and focal property · ISC extension","hi":"3D · फोकस–नियता परिभाषा एवं नाभीय गुण · ISC विस्तार","baseKind":"conic3d","variant":"default"});
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="maths-conic-sections";});
  if(ch&&ch.sections&&ch.sections[0])ch.sections[0].d3="d3_maths-conic-sections_s0";
  if(ch&&ch.sections&&ch.sections[9])ch.sections[9].d3="d3_maths-conic-sections_s9";
  if(ch&&ch.sections&&ch.sections[18])ch.sections[18].d3="d3_maths-conic-sections_s18";
  if(ch&&ch.sections&&ch.sections[31])ch.sections[31].d3="d3_maths-conic-sections_s31";
  if(ch&&ch.sections&&ch.sections[34])ch.sections[34].d3="d3_maths-conic-sections_s34";
})();
