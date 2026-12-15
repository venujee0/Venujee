(function(){
'use strict';
  function _reg3d(k,cfg){
    if(window.VENU_TOPIC_3D)window.VENU_TOPIC_3D.register(k,cfg);
    if(window.VENU_D3&&!window.VENU_D3[k]){
      window.VENU_D3[k]={title:(cfg&&cfg.en)||k,frame:function(S,t,p,lang){if(S&&S.axes)S.axes(4);if(S&&S.line)S.line([0,0,0],[2,2,2]);}};
    }
  }

  _reg3d("d3_maths-introduction-3d-geometry_s0",{"en":"3D · Three perpendicular axes and coordinates","hi":"3D · तीन परस्पर लंबवत अक्ष एवं निर्देशांक","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s1",{"en":"3D · Octants and signs of coordinates","hi":"3D · अष्टांश एवं निर्देशांकों के चिह्न","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s2",{"en":"3D · Coordinate planes and projections","hi":"3D · निर्देशांक तल एवं प्रक्षेप","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s3",{"en":"3D · Distance between two points in space","hi":"3D · अंतरिक्ष में दो बिंदुओं के बीच दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s4",{"en":"3D · Midpoint and section formula in space","hi":"3D · अंतरिक्ष में मध्यबिंदु एवं विभाजन सूत्र","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s5",{"en":"3D · Centroid and ratio applications","hi":"3D · केन्द्रक एवं अनुपात के अनुप्रयोग","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s6",{"en":"3D · Direction ratios of a line","hi":"3D · रेखा के दिक्-अनुपात","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s7",{"en":"3D · Direction cosines and identity","hi":"3D · दिक्-कोसाइन एवं सर्वसमिका","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s8",{"en":"3D · Angle between two directions","hi":"3D · दो दिशाओं के बीच कोण","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s9",{"en":"3D · Line segment, collinearity and spatial geometry","hi":"3D · रेखाखंड, संरेखीयता एवं अंतरिक्ष ज्यामिति","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s10",{"en":"3D · JEE mixed 3D coordinate problems","hi":"3D · JEE के मिश्रित त्रिविमीय निर्देशांक प्रश्न","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s11",{"en":"3D · Equation of a line in three dimensions","hi":"3D · त्रिविमीय अंतरिक्ष में रेखा का समीकरण","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s12",{"en":"3D · Skew lines and shortest distance","hi":"3D · विषम रेखाएँ एवं न्यूनतम दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s13",{"en":"3D · Planes, point-plane distance and line-plane angles (extension)","hi":"3D · तल, बिंदु-तल दूरी एवं रेखा-तल कोण (विस्तार)","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s18",{"en":"3D · Worked example — Distance in three dimensions","hi":"3D · हल किया हुआ उदाहरण — त्रिविमीय दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s19",{"en":"3D · Distance of a point from a plane","hi":"3D · समतल से बिंदु की दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s20",{"en":"3D · Shortest distance between skew lines","hi":"3D · विषमरेखाओं के बीच न्यूनतम दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s21",{"en":"3D · Coplanarity of lines and vectors","hi":"3D · रेखाओं एवं सदिशों की समतलीयता","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s22",{"en":"3D · Distance from a coordinate axis and plane","hi":"3D · निर्देशांक अक्ष एवं समतल से दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s23",{"en":"3D · Section formula in three dimensions","hi":"3D · त्रिविमीय विभाजन सूत्र","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s24",{"en":"3D · Distance from coordinate axes and planes","hi":"3D · निर्देशांक अक्षों एवं समतलों से दूरी","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s25",{"en":"3D · Locus in three-dimensional space","hi":"3D · त्रिविमीय अंतरिक्ष में बिंदुपथ","baseKind":"vector","variant":"default"});
  _reg3d("d3_maths-introduction-3d-geometry_s26",{"en":"3D · Sphere: equation and basic properties","hi":"3D · गोला: समीकरण एवं मूल गुण","baseKind":"vector","variant":"default"});
  var ch=(window.VENU_CHAPTERS_DATA||[]).find(function(c){return c.id==="maths-introduction-3d-geometry";});
  if(ch&&ch.sections&&ch.sections[0])ch.sections[0].d3="d3_maths-introduction-3d-geometry_s0";
  if(ch&&ch.sections&&ch.sections[1])ch.sections[1].d3="d3_maths-introduction-3d-geometry_s1";
  if(ch&&ch.sections&&ch.sections[2])ch.sections[2].d3="d3_maths-introduction-3d-geometry_s2";
  if(ch&&ch.sections&&ch.sections[3])ch.sections[3].d3="d3_maths-introduction-3d-geometry_s3";
  if(ch&&ch.sections&&ch.sections[4])ch.sections[4].d3="d3_maths-introduction-3d-geometry_s4";
  if(ch&&ch.sections&&ch.sections[5])ch.sections[5].d3="d3_maths-introduction-3d-geometry_s5";
  if(ch&&ch.sections&&ch.sections[6])ch.sections[6].d3="d3_maths-introduction-3d-geometry_s6";
  if(ch&&ch.sections&&ch.sections[7])ch.sections[7].d3="d3_maths-introduction-3d-geometry_s7";
  if(ch&&ch.sections&&ch.sections[8])ch.sections[8].d3="d3_maths-introduction-3d-geometry_s8";
  if(ch&&ch.sections&&ch.sections[9])ch.sections[9].d3="d3_maths-introduction-3d-geometry_s9";
  if(ch&&ch.sections&&ch.sections[10])ch.sections[10].d3="d3_maths-introduction-3d-geometry_s10";
  if(ch&&ch.sections&&ch.sections[11])ch.sections[11].d3="d3_maths-introduction-3d-geometry_s11";
  if(ch&&ch.sections&&ch.sections[12])ch.sections[12].d3="d3_maths-introduction-3d-geometry_s12";
  if(ch&&ch.sections&&ch.sections[13])ch.sections[13].d3="d3_maths-introduction-3d-geometry_s13";
  if(ch&&ch.sections&&ch.sections[18])ch.sections[18].d3="d3_maths-introduction-3d-geometry_s18";
  if(ch&&ch.sections&&ch.sections[19])ch.sections[19].d3="d3_maths-introduction-3d-geometry_s19";
  if(ch&&ch.sections&&ch.sections[20])ch.sections[20].d3="d3_maths-introduction-3d-geometry_s20";
  if(ch&&ch.sections&&ch.sections[21])ch.sections[21].d3="d3_maths-introduction-3d-geometry_s21";
  if(ch&&ch.sections&&ch.sections[22])ch.sections[22].d3="d3_maths-introduction-3d-geometry_s22";
  if(ch&&ch.sections&&ch.sections[23])ch.sections[23].d3="d3_maths-introduction-3d-geometry_s23";
  if(ch&&ch.sections&&ch.sections[24])ch.sections[24].d3="d3_maths-introduction-3d-geometry_s24";
  if(ch&&ch.sections&&ch.sections[25])ch.sections[25].d3="d3_maths-introduction-3d-geometry_s25";
  if(ch&&ch.sections&&ch.sections[26])ch.sections[26].d3="d3_maths-introduction-3d-geometry_s26";
})();
