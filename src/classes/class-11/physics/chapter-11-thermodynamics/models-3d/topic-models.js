(function(){'use strict';
var D3=window.VENU_D3;
var a=[
{key:'thermo3_thermo_system',en:'Thermodynamic system',hi:'ऊष्मागतिक निकाय'},
{key:'thermo3_thermo_surroundings',en:'Surroundings and system boundary',hi:'परिवेश और निकाय सीमा'},
{key:'thermo3_thermo_state_variables',en:'Thermodynamic state variables',hi:'ऊष्मागतिक अवस्था चर'},
{key:'thermo3_thermo_thermal_equilibrium',en:'Thermal equilibrium',hi:'ऊष्मीय साम्य'},
{key:'thermo3_thermo_zeroth_law',en:'Zeroth law of thermodynamics',hi:'ऊष्मागतिकी का शून्यवाँ नियम'},
{key:'thermo3_thermo_heat',en:'Heat as energy transfer',hi:'ऊष्मा: ऊर्जा स्थानांतरण'},
{key:'thermo3_thermo_work',en:'Work in thermodynamics',hi:'ऊष्मागतिक कार्य'},
{key:'thermo3_thermo_internal_energy',en:'Internal energy',hi:'आंतरिक ऊर्जा'},
{key:'thermo3_thermo_first_law',en:'First law of thermodynamics',hi:'ऊष्मागतिकी का प्रथम नियम'},
{key:'thermo3_thermo_sign_convention',en:'Sign convention for heat and work',hi:'ऊष्मा और कार्य की चिह्न परिपाटी'},
{key:'thermo3_thermo_isothermal',en:'Isothermal process',hi:'समतापी प्रक्रम'},
{key:'thermo3_thermo_adiabatic',en:'Adiabatic process',hi:'रुद्धोष्म प्रक्रम'},
{key:'thermo3_thermo_isobaric',en:'Isobaric process',hi:'समदाबी प्रक्रम'},
{key:'thermo3_thermo_isochoric',en:'Isochoric process',hi:'समआयतनी प्रक्रम'},
{key:'thermo3_thermo_cyclic',en:'Cyclic process',hi:'चक्रीय प्रक्रम'},
{key:'thermo3_thermo_reversible',en:'Reversible process',hi:'प्रतिवर्ती प्रक्रम'},
{key:'thermo3_thermo_irreversible',en:'Irreversible process',hi:'अप्रतिवर्ती प्रक्रम'},
{key:'thermo3_thermo_pv_diagram',en:'Pressure-volume diagrams',hi:'दाब-आयतन आरेख'},
{key:'thermo3_thermo_work_processes',en:'Work in thermodynamic processes',hi:'ऊष्मागतिक प्रक्रमों में कार्य'},
{key:'thermo3_thermo_specific_heats',en:'Specific heat capacities Cp and Cv',hi:'विशिष्ट ऊष्मा धारिताएँ Cp और Cv'},
{key:'thermo3_thermo_cp_cv_relation',en:'Relation between Cp and Cv',hi:'Cp और Cv में संबंध'},
{key:'thermo3_thermo_second_law',en:'Second law of thermodynamics',hi:'ऊष्मागतिकी का द्वितीय नियम'},
{key:'thermo3_thermo_heat_engine',en:'Heat engine',hi:'ऊष्मा इंजन'},
{key:'thermo3_thermo_refrigerator',en:'Refrigerator and coefficient of performance',hi:'प्रशीतक और निष्पादन गुणांक'},
{key:'thermo3_thermo_carnot_cycle',en:'Carnot cycle',hi:'कार्नो चक्र'},
{key:'thermo3_thermo_engine_efficiency',en:'Efficiency of heat engines',hi:'ऊष्मा इंजन की दक्षता'},
{key:'thermo3_thermo_bulk_modulus_gas',en:'Gas bulk modulus piston model',hi:'गैस आयतन प्रत्यास्थता पिस्टन मॉडल'},
{key:'thermo3_thermo_entropy_direction',en:'Entropy direction and spontaneous change',hi:'एंट्रॉपी की दिशा और स्वतःस्फूर्त परिवर्तन'},
{key:'thermo3_thermo_carnot_efficiency',en:'Carnot engine efficiency',hi:'कार्नो इंजन की दक्षता'}
];
function draw(S,key,P,t,l){
var p=+(P.P||200),v=+(P.V||5),T=+(P.T||300),q=t*1.4;
S.floor([[-2,-1.1,-1.5],[2,-1.1,-1.5],[2,-1.1,1.5],[-2,-1.1,1.5]],'#9bbd83',.9,'#658b58');
switch(key){
case 'thermo3_thermo_system':S.box([0,0,0],[1.6,1.2,1.2],'phys');S.box([0,0,0],[1.2,.85,.9],'good');S.text([0,.9,0],'SYSTEM','ink',10,'center',true);break;
case 'thermo3_thermo_surroundings':S.box([0,0,0],[1.1,.8,.8],'phys');S.box([0,0,0],[2.1,1.5,1.5],'muted');S.text([0,1,0],'BOUNDARY','ink',9,'center',true);break;
case 'thermo3_thermo_state_variables':S.axes(1.25,['P','V','T']);S.ball([.8,.6,.7],.12,'gold');S.arrow([0,0,0],[.8,.6,.7],'phys',2);break;
case 'thermo3_thermo_thermal_equilibrium':S.box([-.65,0,0],[.75,.8,.75],'warn');S.box([.65,0,0],[.75,.8,.75],'phys');S.arrow([-.2,.1,0],[.2,.1,0],'good',2);S.text([0,.8,0],'T₁ = T₂','ink',10,'center',true);break;
case 'thermo3_thermo_zeroth_law':S.box([-1,0,0],[.55,.6,.6],'warn');S.box([0,0,0],[.55,.6,.6],'good');S.box([1,0,0],[.55,.6,.6],'phys');S.rod([-.7,.5,0],[-.25,.5,0],.035,'gold');S.rod([.25,.5,0],[.7,.5,0],.035,'gold');break;
case 'thermo3_thermo_heat':for(var i=0;i<5;i++)S.arrow([-1+i*.5,.55,0],[-.65+i*.5,.55,0],'warn',2);S.box([-1.2,0,0],[.55,.75,.6],'warn');S.box([1.2,0,0],[.55,.75,.6],'phys');break;
case 'thermo3_thermo_work':S.box([0,-.15,0],[1.2,.9,.9],'phys');S.rod([0,.3,0],[0,1,0],.08,'muted');S.arrow([0,1,0],[0,1.4,0],'good',3);break;
case 'thermo3_thermo_internal_energy':for(var j=0;j<12;j++)S.ball([-.75+(j%4)*.5,-.35+Math.floor(j/4)*.35,.25*Math.sin(j+q)],.09,j%2?'phys':'gold');S.box([0,0,0],[1.8,1.1,1.1],'muted');break;
case 'thermo3_thermo_first_law':S.box([0,0,0],[1.1,.75,.8],'phys');S.arrow([-1.4,.2,0],[-.65,.2,0],'warn',3);S.arrow([.65,.2,0],[1.4,.2,0],'good',3);S.text([0,.9,0],'ΔU = Q + W','ink',10,'center',true);break;
case 'thermo3_thermo_sign_convention':S.arrow([-1,0,0],[0,0,0],'good',3);S.arrow([1,0,0],[0,0,0],'warn',3);S.text([-.55,.4,0],'+Q','ink',10,'center',true);S.text([.55,.4,0],'−W','ink',10,'center',true);break;
case 'thermo3_thermo_isothermal':S.box([0,0,0],[1.25,.8,.9],'phys');S.rod([0,.4,0],[0,1,0],.08,'muted');S.arrow([0,1,0],[0,1.35,0],'gold',2);S.text([0,1.6,0],'T = constant','ink',10,'center',true);break;
case 'thermo3_thermo_adiabatic':S.box([0,0,0],[1.25,.8,.9],'phys');S.rod([0,.4,0],[0,1,0],.08,'muted');S.arrow([0,1.4,0],[0,.8,0],'warn',3);S.text([0,1.65,0],'Q = 0','ink',10,'center',true);break;
case 'thermo3_thermo_isobaric':S.box([0,0,0],[1.25,.8,.9],'phys');S.arrow([-1.2,.65,0],[1.2,.65,0],'good',2);S.text([0,1,0],'P = constant','ink',10,'center',true);break;
case 'thermo3_thermo_isochoric':S.box([0,0,0],[1.25,.8,.9],'phys');S.rod([-.7,-.5,0],[-.7,.5,0],.05,'muted');S.rod([.7,-.5,0],[.7,.5,0],.05,'muted');S.text([0,1,0],'V = constant','ink',10,'center',true);break;
case 'thermo3_thermo_cyclic':S.path([[-1,0,0],[0,.8,0],[1,0,0],[0,-.8,0],[-1,0,0]],'phys',3);S.arrow([-.5,.4,0],[0,.8,0],'gold',2);break;
case 'thermo3_thermo_reversible':S.box([0,-.05,0],[1.2,.8,.8],'phys');for(var a=0;a<5;a++)S.ball([-.8+a*.4,.55,0],.07,'good');S.arrow([0,.8,0],[0,1.1,0],'good',2);break;
case 'thermo3_thermo_irreversible':S.box([0,-.05,0],[1.2,.8,.8],'phys');S.box([0,.55,0],[1.2,.08,.8],'muted');S.arrow([0,1.2,0],[0,.7,0],'warn',4);break;
case 'thermo3_thermo_pv_diagram':S.axes(1.3,['V','P','']);S.path([[-1,.8,0],[-.5,.45,0],[0,.2,0],[.6,.05,0],[1,-.05,0]],'phys',3);S.path([[-1,.9,0],[-.4,.7,0],[.3,.45,0],[1,.3,0]],'warn',2);break;
case 'thermo3_thermo_work_processes':S.axes(1.2,['V','P','']);S.box([-.35,.15,0],[.7,.5,.05],'good');S.path([[-1,.8,0],[1,.1,0]],'phys',3);break;
case 'thermo3_thermo_specific_heats':S.box([-.65,0,0],[.7,.9,.7],'phys');S.box([.65,0,0],[.7,.9,.7],'good');S.arrow([-.65,1,0],[-.65,.6,0],'warn',2);S.arrow([.65,1,0],[.65,.6,0],'warn',2);break;
case 'thermo3_thermo_cp_cv_relation':S.box([-.65,0,0],[.65,.7,.65],'phys');S.box([.65,0,0],[.65,.7,.65],'good');S.rod([-.1,0,0],[.1,0,0],.07,'gold');S.text([0,1,0],'Cp − Cv = R','ink',10,'center',true);break;
case 'thermo3_thermo_second_law':S.box([-1,0,0],[.65,.8,.65],'warn');S.box([1,0,0],[.65,.8,.65],'phys');S.arrow([-.5,.4,0],[.5,.4,0],'warn',3);S.arrow([.5,-.4,0],[-.5,-.4,0],'muted',1);break;
case 'thermo3_thermo_heat_engine':S.box([-1,0,0],[.55,.9,.65],'warn');S.box([0,0,0],[.65,.65,.65],'gold');S.box([1,0,0],[.55,.9,.65],'phys');S.arrow([-.6,.2,0],[-.35,.2,0],'warn',3);S.arrow([.35,.2,0],[.6,.2,0],'phys',3);S.arrow([0,.7,0],[0,1.25,0],'good',3);break;
case 'thermo3_thermo_refrigerator':S.box([-1,0,0],[.55,.9,.65],'phys');S.box([0,0,0],[.65,.65,.65],'gold');S.box([1,0,0],[.55,.9,.65],'warn');S.arrow([-.6,.2,0],[-.35,.2,0],'phys',3);S.arrow([.35,.2,0],[.6,.2,0],'warn',3);S.arrow([0,1.25,0],[0,.7,0],'good',3);break;
case 'thermo3_thermo_carnot_cycle':S.path([[-.9,-.6,0],[-.9,.6,0],[.9,.6,0],[.9,-.6,0],[-.9,-.6,0]],'phys',3);S.ball([-.9,-.6,0],.1,'gold');S.ball([.9,.6,0],.1,'good');break;
case 'thermo3_thermo_engine_efficiency':S.box([-1,0,0],[.55,.7,.65],'warn');S.box([0,0,0],[.6,.6,.6],'gold');S.arrow([-.5,.2,0],[-.3,.2,0],'warn',3);S.arrow([.3,.2,0],[.7,.2,0],'good',3);S.arrow([0,-.3,0],[0,-.8,0],'phys',3);break;
case 'thermo3_thermo_entropy_direction':S.box([-1,0,0],[.6,.8,.6],'warn');S.box([1,0,0],[.6,.8,.6],'phys');S.arrow([-.5,.25,0],[.5,.25,0],'warn',3);S.text([0,.9,0],'ΔS total ≥ 0','ink',10,'center',true);break;
case 'thermo3_thermo_carnot_efficiency':S.box([-1,0,0],[.55,.8,.6],'warn');S.box([0,0,0],[.6,.6,.6],'gold');S.box([1,0,0],[.55,.8,.6],'phys');S.arrow([-.55,.2,0],[-.3,.2,0],'warn',3);S.arrow([.3,.2,0],[.55,.2,0],'phys',3);S.arrow([0,.65,0],[0,1.1,0],'good',3);S.text([0,-.8,0],'η = 1 − Tc/Th','ink',9,'center',true);break;
case 'thermo3_thermo_bulk_modulus_gas':S.box([0,0,0],[1.3,.9,.9],'phys');S.rod([0,.45,0],[0,1.2,0],.1,'muted');S.arrow([0,1.6,0],[0,1.15,0],'warn',3);S.text([0,-.8,0],'B = −V ΔP/ΔV','ink',9,'center',true);break;
}
S.hud(.5,.93,l==='hi'?'ऊष्मागतिकी का विषय-विशिष्ट मॉडल':'Topic-specific thermodynamics model','accent',10,'center',true);
}
a.forEach(function(it){D3[it.key]={en:it.en,hi:it.hi,h:1.2,duration:10,view:{yaw:-.4,pitch:.12,zoom:1},params:[{k:'P',en:'Pressure (kPa)',hi:'दाब (kPa)',min:50,max:500,val:200,step:10},{k:'V',en:'Volume (L)',hi:'आयतन (L)',min:1,max:20,val:5,step:.5},{k:'T',en:'Temperature (K)',hi:'ताप (K)',min:200,max:600,val:300,step:10}],frame:function(S,t,P,l){draw(S,it.key,P,t,l);}};});
})();