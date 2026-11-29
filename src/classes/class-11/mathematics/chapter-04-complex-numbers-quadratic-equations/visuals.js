function content(value) {
    const iterate =
      typeof value === "string" ? undefined : value?.[iteratorKey];
    if (typeof iterate !== "function") {
      return emitBlock(value);
    }

    // Reuse the method from a potentially stateful getter, with its original
    // receiver. The for-of loop closes the iterator if the host rejects a block.
    const blocks = { [iteratorKey]: () => apply(iterate, value, []) };
    for (const block of blocks) {
      emitBlock(block);
    }
  }function make(i){return function(l){var title=l==='hi'?["i की घातों का चक्र","a+ib सम्मिश्र संख्या","सम्मिश्र संख्याओं की समानता","जोड़ और घटाव","सम्मिश्र गुणा","संयुग्मी से भाग","i की घातें","ऋणात्मक संख्या के वर्गमूल","दूरी के रूप में मापांक","संयुग्मी का प्रतिबिंब","आर्गैंड तल","ध्रुवीय रूप","द्विघातीय मूल","संयुग्मी मूल युग्म"][i]:["Powers of i cycle","Complex number a+ib","Equality of complex numbers","Addition and subtraction","Complex multiplication","Division by conjugate","Powers of i","Square roots of negative numbers","Modulus as distance","Conjugate reflection","Argand plane","Polar form","Quadratic roots","Conjugate pair of roots"][i];return '<svg class="diagram2d" viewBox="0 0 720 330" role="img" aria-label="'+title+'"><rect x="12" y="12" width="696" height="306" rx="16" fill="#fff" stroke="#cbd5e1"/><text x="360" y="38" text-anchor="middle" font-size="19" font-weight="700">'+title+'</text>'+shapes[i]+'</svg>'}}
DG.math4_imaginary_unit=make(0);
DG.math4_complex_form=make(1);
DG.math4_equality=make(2);
DG.math4_addition_subtraction=make(3);
DG.math4_multiplication=make(4);
DG.math4_division=make(5);
DG.math4_powers=make(6);
DG.math4_negative_square_roots=make(7);
DG.math4_modulus=make(8);
DG.math4_conjugate=make(9);
DG.math4_argand_plane=make(10);
DG.math4_polar_form=make(11);
DG.math4_quadratic_equations=make(12);
DG.math4_complex_roots=make(13);
var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='maths-complex-numbers';})[0];if(ch){var keys=["math4_imaginary_unit","math4_complex_form","math4_equality","math4_addition_subtraction","math4_multiplication","math4_division","math4_powers","math4_negative_square_roots","math4_modulus","math4_conjugate","math4_argand_plane","math4_polar_form","math4_quadratic_equations","math4_complex_roots"];keys.forEach(function(k,i){ch.sections[i].dg=k;ch.sections[i].cap=B('Topic-specific complex-number diagram: '+ch.sections[i].h.en,'विषय-विशिष्ट सम्मिश्र संख्या आरेख: '+ch.sections[i].h.hi)});ch.sections[10].d3='math4argand';ch.sections[10].cap3=B('Explore the real-imaginary plane as a rotatable 3D coordinate surface.','वास्तविक-काल्पनिक तल को घुमाए जा सकने वाले 3D निर्देशांक दृश्य में देखें।')}
D3.math4argand={en:'Argand plane in 3D view',hi:'3D दृश्य में आर्गैंड तल',h:0.8,view:{yaw:-0.48,pitch:0.38,zoom:1},frame:function(S,t,P,l){S.grid(0,2,8,'line');S.line([-2,0,0],[2,0,0],'ink',2);S.line([0,-2,0],[0,2,0],'ink',2);S.line([0,0,-1],[0,0,1],'muted',1);S.text([2.1,0,0],'Real','ink',12);S.text([0,2.1,0],'Imaginary','ink',12);var a=0.85+0.1*Math.sin(t),b=1.1;S.line([0,0,0],[a,b,0],'accent',3);S.line([a,b,0],[a,0,0],'chem',2,true);S.ball([a,b,0],0.09,'gold');S.text([a+0.2,b+0.15,0],'z = a + bi','ink',12);S.hud(.5,.9,l==='hi'?'क्षैतिज = वास्तविक, ऊर्ध्व = काल्पनिक':'Horizontal = real, vertical = imaginary','accent',13,'center',true)}};
})();