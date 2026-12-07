(function(){'use strict';var ch=window.VENU_CHAPTERS_DATA.filter(function(x){return x.id==='physics-motion-in-a-plane';})[0];if(!ch)throw new Error('Missing chapter 3');var B=function(en,hi){return {en:en,hi:hi};};
ch.formulas.push(
[B('Vector magnitude and components','सदिश का परिमाण और घटक'),'A=Aₓi+Aᵧj+A_z k ; |A|=√(Aₓ²+Aᵧ²+A_z²)'],
[B('2D vector components','2D सदिश के घटक'),'Aₓ=A cosθ ; Aᵧ=A sinθ'],
[B('Vector addition','सदिश जोड़'),'R=A+B ; Rₓ=Aₓ+Bₓ ; Rᵧ=Aᵧ+Bᵧ'],
[B('Vector subtraction','सदिश घटाव'),'A−B=A+(−B)'],
[B('Dot product','अदिश गुणनफल'),'A·B=AB cosθ=AₓBₓ+AᵧBᵧ+A_z B_z'],
[B('Cross product magnitude','सदिश गुणनफल का परिमाण'),'|A×B|=AB sinθ'],
[B('Position, velocity and acceleration','स्थिति, वेग और त्वरण'),'r=xi+yj ; v=dr/dt ; a=dv/dt'],
[B('Projectile components','प्रक्षेप्य के घटक'),'uₓ=u cosθ ; uᵧ=u sinθ'],
[B('Projectile trajectory','प्रक्षेप पथ'),'y=x tanθ−gx²/(2u²cos²θ)'],
[B('Projectile time, height and range','प्रक्षेप्य का समय, ऊँचाई और परास'),'T=2u sinθ/g ; H=u²sin²θ/(2g) ; R=u²sin2θ/g'],
[B('Horizontal projection from height h','h ऊँचाई से क्षैतिज प्रक्षेप'),'t=√(2h/g) ; R=u√(2h/g)'],
[B('Relative velocity','सापेक्ष वेग'),'v_AB=v_A−v_B'],
[B('Centripetal acceleration','अभिकेन्द्रीय त्वरण'),'a_c=v²/r=ω²r ; v=ωr'],
[B('Uniform circular motion','एकसमान वृत्तीय गति'),'T=2π/ω ; f=1/T ; ω=2πf']
);
var E=function(lv,q,a){ch.examples.push({lv:lv,q:B(q[0],q[1]),a:B(a[0],a[1])});};
E('fnd',['A vector has components 3 and 4. Find its magnitude and angle with +x.','एक सदिश के घटक 3 और 4 हैं। परिमाण और +x से कोण ज्ञात करें।'],['|A|=√(3²+4²)=5. tanθ=4/3, so θ≈53.1°.','|A|=√(3²+4²)=5। tanθ=4/3, अतः θ≈53.1°।']);
E('fnd',['A=3i+2j and B=i+3j. Find A+B.','A=3i+2j और B=i+3j हैं। A+B ज्ञात करें।'],['Add components: R=(3+1)i+(2+3)j=4i+5j. Magnitude √41.','घटक जोड़ें: R=(3+1)i+(2+3)j=4i+5j। परिमाण √41।']);
E('int',['Two vectors of magnitudes 6 and 8 are perpendicular. Find the resultant.','6 और 8 परिमाण के दो सदिश लंबवत हैं। परिणामी ज्ञात करें।'],['R=√(6²+8²)=10. Its angle from the 6-unit vector is tan⁻¹(8/6)=53.1°.','R=√(6²+8²)=10। 6 इकाई वाले सदिश से कोण tan⁻¹(8/6)=53.1°।']);
E('int',['Find A·B when |A|=5, |B|=4 and angle is 60°.','|A|=5, |B|=4 और कोण 60° है। A·B ज्ञात करें।'],['A·B=AB cos60°=5×4×0.5=10.','A·B=AB cos60°=5×4×0.5=10।']);
E('int',['Find |A×B| for A=7, B=3 and θ=90°.','A=7, B=3 और θ=90° के लिए |A×B| ज्ञात करें।'],['|A×B|=AB sin90°=7×3=21.','|A×B|=AB sin90°=7×3=21।']);
E('adv',['A projectile is launched at 20 m/s at 30°. Take g=10 m/s². Find time of flight, maximum height and range.','एक प्रक्षेप्य 20 m/s की चाल से 30° पर फेंका गया। g=10 m/s² लें। उड़ान समय, अधिकतम ऊँचाई और परास ज्ञात करें।'],['T=2u sinθ/g=2 s. H=u²sin²θ/(2g)=5 m. R=u²sin2θ/g≈34.6 m.','T=2u sinθ/g=2 s। H=u²sin²θ/(2g)=5 m। R=u²sin2θ/g≈34.6 m।']);
E('int',['A swimmer moves at 4 m/s north relative to water; river flows 3 m/s east. Find ground speed and direction.','तैराक पानी के सापेक्ष 4 m/s उत्तर और नदी 3 m/s पूर्व बहती है। जमीन के सापेक्ष चाल और दिशा ज्ञात करें।'],['Perpendicular components give v=√(4²+3²)=5 m/s. Direction east of north is tan⁻¹(3/4)=36.9°.','लंबवत घटकों से v=√(4²+3²)=5 m/s। उत्तर से पूर्व की ओर कोण tan⁻¹(3/4)=36.9°।']);
E('adv',['A particle moves in a circle of radius 2 m at 6 m/s. Find centripetal acceleration and period.','एक कण 2 m त्रिज्या के वृत्त में 6 m/s से चलता है। अभिकेन्द्रीय त्वरण और आवर्तकाल ज्ञात करें।'],['a_c=v²/r=36/2=18 m/s². ω=v/r=3 rad/s, so T=2π/3≈2.09 s.','a_c=v²/r=36/2=18 m/s²। ω=v/r=3 rad/s, इसलिए T=2π/3≈2.09 s।']);
ch.rev.en=['Resolve vectors before using scalar equations.','Use signed components and check the quadrant.','Dot product gives a scalar; cross product gives a vector.','Projectile formulas for range and flight time assume equal launch and landing levels.','In circular motion, constant speed does not mean constant velocity.'];
ch.rev.hi=['अदिश समीकरण लगाने से पहले सदिशों को घटकों में बाँटें।','चिह्न सहित घटक लें और चतुर्थांश जाँचें।','Dot product अदिश और cross product सदिश देता है।','प्रक्षेप्य के परास और समय के सूत्र समान प्रारंभ-अंत स्तर मानते हैं।','वृत्तीय गति में स्थिर चाल का अर्थ स्थिर वेग नहीं है।'];
})();