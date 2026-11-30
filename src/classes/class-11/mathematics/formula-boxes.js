/* Consolidated, bilingual formula sheets. The notes renderer displays every row inside its formula box. */
(function(){
'use strict';
var CH=window.VENU_CHAPTERS_DATA||[],B=function(en,hi){return {en:en,hi:hi};};
function put(id,rows){var c=CH.filter(function(x){return x.id===id;})[0];if(!c)throw new Error('Missing formula chapter '+id);rows.forEach(function(r){c.formulas.push([B(r[0],r[1]),r[2]]);});}
put('maths-sets',[
['Union','संघ','A∪B={x:x∈A or x∈B}'],['Intersection','प्रतिच्छेद','A∩B={x:x∈A and x∈B}'],['Complement','पूरक','Aᶜ=U−A'],['Power set','घात समुच्चय','n(P(A))=2ⁿ'],['Two-set inclusion–exclusion','दो समुच्चयों का समावेशन–बहिष्करण','n(A∪B)=n(A)+n(B)−n(A∩B)'],['Three-set inclusion–exclusion','तीन समुच्चयों का समावेशन–बहिष्करण','n(A∪B∪C)=n(A)+n(B)+n(C)−n(A∩B)−n(A∩C)−n(B∩C)+n(A∩B∩C)'],['De Morgan laws','डी मॉर्गन के नियम','(A∪B)ᶜ=Aᶜ∩Bᶜ; (A∩B)ᶜ=Aᶜ∪Bᶜ']
]);
put('maths-relations-functions',[
['Cartesian product cardinality','कार्तीय गुणनफल के अवयव','|A×B|=|A|·|B|'],['Function notation','फलन संकेत','f:A→B; x↦f(x)'],['Composition','संयोजन','(f∘g)(x)=f(g(x))'],['Inverse function','प्रतिलोम फलन','f⁻¹(f(x))=x, when f is bijective'],['Even function','सम फलन','f(−x)=f(x)'],['Odd function','विषम फलन','f(−x)=−f(x)'],['Rational function domain','परिमेय फलन का प्रांत','f(x)=p(x)/q(x), q(x)≠0'],['Logarithm domain','लघुगणक की शर्त','logₐx defined for x>0, a>0, a≠1']
]);
put('maths-trigonometric-functions',[
['Degree–radian conversion','डिग्री–रेडियन रूपांतरण','π radians=180°'],['Arc length','चाप की लंबाई','s=rθ (θ in radians)'],['Pythagorean identity','पाइथागोरस सर्वसमिका','sin²x+cos²x=1'],['Tangent identity','स्पर्शज्या सर्वसमिका','1+tan²x=sec²x'],['Cotangent identity','कोटिस्पर्शज्या सर्वसमिका','1+cot²x=cosec²x'],['Addition formula for sine','ज्या का योग सूत्र','sin(A±B)=sinA cosB±cosA sinB'],['Addition formula for cosine','कोज्या का योग सूत्र','cos(A±B)=cosA cosB∓sinA sinB'],['Double angle','द्विकोण सूत्र','sin2x=2sinx cosx; cos2x=cos²x−sin²x'],['Triple angle','त्रिकोण-कोण सूत्र','sin3x=3sinx−4sin³x; cos3x=4cos³x−3cosx'],['Periodicity','आवर्तिता','sin(x+2π)=sinx; tan(x+π)=tanx']
]);
put('maths-complex-numbers',[
['Complex form','सम्मिश्र रूप','z=a+ib, i²=−1'],['Modulus','मापांक','|a+ib|=√(a²+b²)'],['Conjugate','संयुग्मी','z̄=a−ib; z z̄=|z|²'],['Division','भाग','(a+ib)/(c+id)=[(a+ib)(c−id)]/(c²+d²)'],['Quadratic roots','द्विघात मूल','x=(-b±√(b²−4ac))/(2a)'],['Polar form','ध्रुवीय रूप','z=r(cosθ+i sinθ)'],['De Moivre theorem','डी मॉइव्र प्रमेय','[r(cosθ+i sinθ)]ⁿ=rⁿ(cos nθ+i sin nθ)']
]);
put('maths-linear-inequalities',[
['Sign reversal','चिह्न परिवर्तन','If a<b, then −a>−b'],['Positive multiplication','धनात्मक गुणा','a<b and k>0 ⇒ ka<kb'],['Negative multiplication','ऋणात्मक गुणा','a<b and k<0 ⇒ ka>kb'],['Interval notation','अंतराल संकेत','a≤x<b ⇔ [a,b)'],['Half-plane boundary','अर्ध-तल सीमा','ax+by+c≤0; boundary ax+by+c=0'],['Feasible region','सम्भव क्षेत्र','Intersection of all half-planes and constraints']
]);
put('maths-permutations-combinations',[
['Factorial','क्रमगुणित','n!=n(n−1)…2·1; 0!=1'],['Permutation','क्रमचय','nPr=n!/(n−r)!'],['Combination','संचय','nCr=n!/[r!(n−r)!]'],['Permutation–combination relation','क्रमचय–संचय संबंध','nPr=r!·nCr'],['Repeated arrangements','दोहराव वाले विन्यास','n!/(p!q!…)'],['Circular arrangements','वृत्तीय विन्यास','(n−1)!'],['Pascal identity','पास्कल सर्वसमिका','nCr+nC(r−1)=(n+1)Cr']
]);
put('maths-binomial-theorem',[
['Binomial theorem','द्विपद प्रमेय','(a+b)ⁿ=Σᵣ₌₀ⁿ nCr aⁿ⁻ʳbʳ'],['General term','सामान्य पद','Tᵣ₊₁=nCr aⁿ⁻ʳbʳ'],['Binomial coefficient','द्विपद गुणांक','nCr=n!/[r!(n−r)!]'],['Symmetry','सममिति','nCr=nC(n−r)'],['Sum of coefficients','गुणांकों का योग','f(1)'],['Alternating sum','एकांतर गुणांक योग','f(−1)'],['Middle term for even n','सम n का मध्य पद','T(n/2+1)']
]);
put('maths-sequences-series',[
['AP nth term','AP का nवाँ पद','aₙ=a+(n−1)d'],['AP sum','AP का योग','Sₙ=n/2[2a+(n−1)d]=n(a+l)/2'],['GP nth term','GP का nवाँ पद','aₙ=arⁿ⁻¹'],['GP sum','GP का योग','Sₙ=a(rⁿ−1)/(r−1), r≠1'],['Infinite GP','अनंत GP','S∞=a/(1−r), |r|<1'],['Arithmetic mean','समांतर माध्य','AM=(a+b)/2'],['Geometric mean','गुणोत्तर माध्य','GM=√ab, a,b>0'],['AM–GM inequality','AM–GM असमिका','(a+b)/2≥√ab, a,b≥0']
]);
put('maths-straight-lines',[
['Slope','ढाल','m=(y₂−y₁)/(x₂−x₁)'],['Point-slope form','बिंदु-ढाल रूप','y−y₁=m(x−x₁)'],['Two-point form','दो-बिंदु रूप','(y−y₁)/(y₂−y₁)=(x−x₁)/(x₂−x₁)'],['Intercept form','अंतःखंड रूप','x/a+y/b=1'],['Angle between lines','रेखाओं के बीच कोण','tanθ=|(m₂−m₁)/(1+m₁m₂)|'],['Point-line distance','बिंदु-रेखा दूरी','d=|Ax₁+By₁+C|/√(A²+B²)'],['Centroid','केन्द्रक','G=((x₁+x₂+x₃)/3,(y₁+y₂+y₃)/3)']
]);
put('maths-conic-sections',[
['Circle','वृत्त','(x−h)²+(y−k)²=r²'],['Parabola','परवलय','y²=4ax; focus (a,0); directrix x=−a'],['Ellipse','दीर्घवृत्त','x²/a²+y²/b²=1; c²=a²−b²; e=c/a'],['Hyperbola','अतिपरवलय','x²/a²−y²/b²=1; c²=a²+b²; e=c/a'],['Ellipse latus rectum','दीर्घवृत्त का नाभिलंब','2b²/a'],['Hyperbola latus rectum','अतिपरवलय का नाभिलंब','2b²/a'],['Parabola parametric point','परवलय का प्राचलिक बिंदु','(at²,2at) for y²=4ax']
]);
put('maths-introduction-3d-geometry',[
['Distance in 3D','त्रिविमीय दूरी','d=√[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²]'],['Midpoint','मध्यबिंदु','M=((x₁+x₂)/2,(y₁+y₂)/2,(z₁+z₂)/2)'],['Internal section','आंतरिक विभाजन','P=((mx₂+nx₁)/(m+n),(my₂+ny₁)/(m+n),(mz₂+nz₁)/(m+n))'],['Direction cosines','दिक्-कोसाइन','l²+m²+n²=1'],['Direction ratios to cosines','दिक्-अनुपात से कोसाइन','(l,m,n)=(a,b,c)/√(a²+b²+c²)'],['Point-plane distance extension','बिंदु-तल दूरी (विस्तार)','d=|ax₁+by₁+cz₁+d|/√(a²+b²+c²)']
]);
put('maths-limits-derivatives',[
['Limit laws','सीमा के नियम','lim(f±g)=lim f±lim g'],['Standard trigonometric limit','मानक त्रिकोणमितीय सीमा','lim(x→0) sinx/x=1'],['Derivative first principles','प्रथम सिद्धांत से अवकलज','f′(x)=lim(h→0)[f(x+h)−f(x)]/h'],['Power rule','घात नियम','d(xⁿ)/dx=nxⁿ⁻¹'],['Product rule','गुणनफल नियम','(uv)′=u′v+uv′'],['Quotient rule','भागफल नियम','(u/v)′=(u′v−uv′)/v²'],['Chain rule','श्रृंखला नियम','dy/dx=(dy/du)(du/dx)'],['Monotonicity','एकदिशता','f′>0 increasing; f′<0 decreasing'],['Second derivative test','द्वितीय अवकलज कसौटी','f′(a)=0; f″(a)<0 max; f″(a)>0 min']
]);
put('maths-statistics',[
['Arithmetic mean','अंकगणितीय माध्य','x̄=Σx/n'],['Grouped mean','समूहित माध्य','x̄=Σfm/Σf'],['Mean deviation','माध्य विचलन','MD=Σ|x−A|/n'],['Population variance','समष्टि प्रसरण','σ²=Σ(x−x̄)²/N'],['Standard deviation','मानक विचलन','σ=√σ²'],['Coefficient of variation','विचरण गुणांक','CV=(σ/x̄)×100%']
]);
put('maths-probability',[
['Classical probability','शास्त्रीय प्रायिकता','P(A)=n(A)/n(S)'],['Complement','पूरक घटना','P(Aᶜ)=1−P(A)'],['Addition theorem','योग प्रमेय','P(A∪B)=P(A)+P(B)−P(A∩B)'],['Conditional probability','सशर्त प्रायिकता','P(A|B)=P(A∩B)/P(B), P(B)>0'],['Multiplication rule','गुणन नियम','P(A∩B)=P(A)P(B|A)'],['Total probability','कुल प्रायिकता','P(B)=ΣP(B|Aᵢ)P(Aᵢ)'],['Bayes theorem','बेयज़ प्रमेय','P(Aᵢ|B)=P(B|Aᵢ)P(Aᵢ)/ΣⱼP(B|Aⱼ)P(Aⱼ)']
]);

put('maths-sets',[
['Logical conjunction','तार्किक संयोजन','p∧q is true only when both p and q are true'],['Implication','निहितार्थ','p⇒q ≡ ¬p∨q'],['Contrapositive','प्रतिपक्ष','p⇒q ≡ ¬q⇒¬p']
]);
put('maths-relations-functions',[
['Signum function','चिह्न फलन','sgn(x)=−1 (x<0), 0 (x=0), 1 (x>0)'],['Greatest integer function','महत्तम पूर्णांक फलन','[x]=n for n≤x<n+1']
]);
put('maths-trigonometric-functions',[
['Half-angle sine','अर्ध-कोण ज्या','sin²(x/2)=(1−cos x)/2'],['Half-angle cosine','अर्ध-कोण कोज्या','cos²(x/2)=(1+cos x)/2'],['Half-angle tangent','अर्ध-कोण स्पर्शज्या','tan(x/2)=sin x/(1+cos x)=(1−cos x)/sin x']
]);
put('maths-complex-numbers',[
['Cube roots of unity','एकता के घनमूल','1, ω, ω²; ω³=1; 1+ω+ω²=0'],['Square root method','वर्गमूल विधि','(u+iv)²=a+ib ⇒ u²−v²=a, 2uv=b']
]);
put('maths-linear-inequalities',[
['Rational inequality sign chart','परिमेय असमिका चिह्न-सारणी','R(x)=f(x)/g(x); solve by intervals; g(x)=0 is excluded']
]);
put('maths-sequences-series',[
['Sum of first n natural numbers','पहली n प्राकृतिक संख्याओं का योग','Σk=n(n+1)/2'],['Sum of squares','वर्गों का योग','Σk²=n(n+1)(2n+1)/6'],['Sum of cubes','घनों का योग','Σk³=[n(n+1)/2]²']
]);
put('maths-straight-lines',[
['Family through intersection','प्रतिच्छेद से गुजरने वाली रेखाओं का परिवार','L₁+λL₂=0'],['Distance between parallel lines','समांतर रेखाओं के बीच दूरी','d=|C₁−C₂|/√(A²+B²)'],['Shift of origin','मूलबिंदु का स्थानांतरण','X=x−h; Y=y−k']
]);
put('maths-conic-sections',[
['Circle general form','वृत्त का सामान्य रूप','x²+y²+2gx+2fy+c=0; centre (−g,−f); r=√(g²+f²−c)'],['Circle parametric point','वृत्त का प्राचलिक बिंदु','(h+r cosθ,k+r sinθ)'],['Focal property of ellipse','दीर्घवृत्त का नाभीय गुण','SP+SP′=2a'],['Focal property of hyperbola','अतिपरवलय का नाभीय गुण','|SP−SP′|=2a']
]);
put('maths-statistics',[
['Combined mean','संयुक्त माध्य','x̄=(n₁x̄₁+n₂x̄₂)/(n₁+n₂)'],['Combined variance','संयुक्त प्रसरण','σ²=[n₁(σ₁²+(x̄₁−x̄)²)+n₂(σ₂²+(x̄₂−x̄)²)]/(n₁+n₂)'],['Karl Pearson correlation','कार्ल पियर्सन सहसंबंध','r=Cov(X,Y)/(σₓσᵧ), −1≤r≤1'],['Simple aggregate price index','सरल समष्टि मूल्य सूचकांक','(Σp₁/Σp₀)×100'],['Moving average','चल औसत','Average of each consecutive window'],['Grouped first quartile','वर्गीकृत आँकड़ों का प्रथम चतुर्थक','Q₁=l+[(N/4−cf)/f]h'],['Grouped third quartile','वर्गीकृत आँकड़ों का तृतीय चतुर्थक','Q₃=l+[(3N/4−cf)/f]h']
]);
put('maths-probability',[
['Probability axioms','प्रायिकता के अभिगृहीत','P(A)≥0; P(S)=1; disjoint events add']
]);

})();