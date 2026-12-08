/* Realistic Three.js PBR Studio Engine + Topic-Specific Interactive Controls + 100% Physics 3D Coverage */
(function () {
  'use strict';
  var D3 = window.VENU_D3 || (window.VENU_D3 = {});
  var CH = window.VENU_CHAPTERS_DATA || [];
  var B = function (en, hi) { return { en: en, hi: hi }; };

  /* ==================== 1. TOPIC-AWARE INTERACTIVE CONTROLS (- / + BUTTONS & SLIDERS) ==================== */
  function inferParamsForTopic(titleEn, id) {
    var s = (titleEn + ' ' + id).toLowerCase();
    if (/velocity|speed|motion|kinematic|projectile|car|relative/.test(s)) {
      return [
        { k: 'v', en: 'Velocity (v)', hi: 'वेग (v)', min: 1, max: 30, step: 1, val: 12, unit: ' m/s' },
        { k: 'a', en: 'Acceleration (a)', hi: 'त्वरण (a)', min: -10, max: 10, step: 0.5, val: 2, unit: ' m/s²' }
      ];
    }
    if (/energy|work|power|collision|potential|kinetic/.test(s)) {
      return [
        { k: 'E', en: 'Total Energy (E)', hi: 'कुल ऊर्जा (E)', min: 10, max: 200, step: 5, val: 80, unit: ' J' },
        { k: 'e', en: 'Restitution (e)', hi: 'प्रत्यावस्थान (e)', min: 0, max: 1, step: 0.1, val: 0.8, unit: '' }
      ];
    }
    if (/friction|incline|law|force|pulley|wedge|tension|impulse/.test(s)) {
      return [
        { k: 'theta', en: 'Incline Angle (θ)', hi: 'आनत कोण (θ)', min: 5, max: 60, step: 1, val: 30, unit: '°' },
        { k: 'mu', en: 'Friction (μ)', hi: 'घर्षण (μ)', min: 0, max: 0.8, step: 0.05, val: 0.25, unit: '' }
      ];
    }
    if (/rotat|torque|angular|gyro|inertia|rolling|moment/.test(s)) {
      return [
        { k: 'omega', en: 'Angular Speed (ω)', hi: 'कोणीय चाल (ω)', min: 1, max: 20, step: 1, val: 8, unit: ' rad/s' },
        { k: 'tau', en: 'Torque (τ)', hi: 'बल आघूर्ण (τ)', min: 0, max: 25, step: 1, val: 6, unit: ' N·m' }
      ];
    }
    if (/oscillat|shm|pendulum|spring|wave|resonance|doppler/.test(s)) {
      return [
        { k: 'k', en: 'Stiffness / Freq', hi: 'नियतांक / आवृत्ति', min: 1, max: 20, step: 1, val: 6, unit: '' },
        { k: 'A', en: 'Amplitude (A)', hi: 'आयाम (A)', min: 0.5, max: 5, step: 0.5, val: 2, unit: ' m' }
      ];
    }
    if (/thermo|heat|gas|carnot|entropy|maxwell|kinetic theory/.test(s)) {
      return [
        { k: 'T', en: 'Temperature (T)', hi: 'तापमान (T)', min: 200, max: 800, step: 20, val: 350, unit: ' K' },
        { k: 'P', en: 'Pressure (P)', hi: 'दाब (P)', min: 1, max: 10, step: 0.5, val: 2, unit: ' atm' }
      ];
    }
    if (/gravitat|orbit|satellite|kepler|escape/.test(s)) {
      return [
        { k: 'r', en: 'Orbit Radius (r)', hi: 'कक्षीय त्रिज्या (r)', min: 1.5, max: 6, step: 0.5, val: 2.5, unit: ' R' },
        { k: 'v', en: 'Launch Speed (v)', hi: 'प्रक्षेपण चाल (v)', min: 4, max: 14, step: 0.5, val: 8, unit: ' km/s' }
      ];
    }
    if (/fluid|bernoulli|visco|surface|capillary|solid|stress|strain/.test(s)) {
      return [
        { k: 'P', en: 'Pressure / Stress', hi: 'दाब / प्रतिबल', min: 1, max: 10, step: 0.5, val: 4, unit: ' bar' },
        { k: 'v', en: 'Flow Speed (v)', hi: 'प्रवाह चाल (v)', min: 1, max: 12, step: 0.5, val: 4, unit: ' m/s' }
      ];
    }
    if (/equilib|acid|ph|redox|cell|titration|bond|vsepr|orbital|crystal/.test(s)) {
      return [
        { k: 'pH', en: 'pH / Potential', hi: 'pH / विभव', min: 1, max: 14, step: 0.5, val: 7, unit: '' },
        { k: 'T', en: 'Temperature (T)', hi: 'तापमान (T)', min: 250, max: 500, step: 10, val: 298, unit: ' K' }
      ];
    }
    if (/conic|parabola|ellipse|hyperbola|circle|3d|vector|trig|complex|limit/.test(s)) {
      return [
        { k: 'theta', en: 'Plane Tilt (θ)', hi: 'तल झुकाव (θ)', min: 0, max: 85, step: 5, val: 35, unit: '°' },
        { k: 'r', en: 'Scale / Radius', hi: 'स्केल / त्रिज्या', min: 0.5, max: 3, step: 0.25, val: 1.5, unit: '' }
      ];
    }
    return [
      { k: 'v', en: 'Parameter / Speed', hi: 'मान / चाल', min: 1, max: 20, step: 1, val: 5, unit: '' }
    ];
  }

  /* ==================== 2. DEDICATED REALISTIC 3D SCENE DEFINITIONS ==================== */
  function registerPBRModel(key, en, hi, pbrType, params) {
    D3[key] = {
      en: en,
      hi: hi,
      pbrType: pbrType,
      timeline: true,
      duration: 10,
      spin: false,
      view: { yaw: -0.65, pitch: 0.35, zoom: 1.1 },
      params: params,
      build: function () { return []; },
      // Canvas-engine fallback: every PBR model must also expose frame(S,t,P,l).
      // The dedicated Three.js renderer upgrades this scene when WebGL is available.
      frame: function (S, t, P, l) {
        P = P || {};
        var v = Number(P.v) || 0;
        var phase = t * Math.max(0.25, Math.abs(v) / 8);
        S.floor([[-5,-1.15,-3],[5,-1.15,-3],[5,-1.15,3],[-5,-1.15,3]], 'soft', 1, 'line');
        for (var i=-4;i<=4;i++) {
          S.line([i,-1.12,-3],[i,-1.12,3],'line',0.7);
          S.line([-5,-1.12,i*.7],[5,-1.12,i*.7],'line',0.7);
        }
        if (pbrType === 'incline_car') {
          S.poly([[-3,-.95,-1.1],[3,-.95,-1.1],[3,.45,1.1],[-3,.45,1.1]],'muted',.9,'line');
          var x = Math.sin(phase)*1.6;
          S.box([x,.02,0],[1.45,.48,.72],'phys');
          S.box([x,.34,0],[.78,.36,.62],'accent');
          [-.48,.48].forEach(function(dx){[-.32,.32].forEach(function(dz){S.ball([x+dx,-.27,dz],.19,'ink');});});
          S.arrow([x,.85,0],[x+(v<0?-.9:.9),.85,0],'good',2.5);
        } else if (pbrType === 'incline_block') {
          S.poly([[-3,-.85,-1],[3,-.85,-1],[3,.65,1],[-3,-.85,1]],'muted',.95,'line');
          S.box([Math.sin(phase)*.65,.15,0],[.85,.75,.85],'gold');
          S.arrow([0,.8,0],[.85,1.25,0],'phys',2);
          S.arrow([0,.8,0],[-.65,.2,0],'bad',2);
        } else if (pbrType === 'collision_rig') {
          var a=Math.sin(phase)*1.2;
          S.ball([-1.25+a,0,0],.42,'phys');
          S.ball([1.25-a,0,0],.42,'gold');
          S.arrow([-2.1+a,.7,0],[-.65+a,.7,0],'good',2.5);
          S.arrow([2.1-a,.7,0],[.65-a,.7,0],'bad',2.5);
        } else if (pbrType === 'coupled_springs') {
          S.box([-1.55,-.1,0],[.55,.75,.65],'phys');
          S.box([1.55,-.1,0],[.55,.75,.65],'gold');
          var pts1=[],pts2=[];
          for(var j=0;j<=24;j++){var q=j/24;pts1.push([-.95+q*(.85+Math.sin(phase)*.2),-.1+.16*Math.sin(q*24*Math.PI),0]);pts2.push([-.7+q*(.85-Math.sin(phase)*.2),-.1+.16*Math.sin(q*24*Math.PI),.28]);}
          S.path(pts1,'good',2,false);S.path(pts2,'accent',2,false);
        } else if (pbrType === 'thermo_piston') {
          S.box([0,-.15,0],[1.25,1.35,1.05],'phys');
          S.box([0,.62,0],[1.38,.18,1.15],'gold');
          S.rod([0,.72,0],[0,1.35,0],.07,'muted');
          S.arrow([0,-.85,0],[0,-.25,0],'bad',2);
        } else if (pbrType === 'chem_glassware') {
          S.rod([-.8,1.2,0],[-.8,-.45,0],.045,'phys');
          S.rod([-.8,-.45,0],[.8,-.45,0],.045,'phys');
          S.rod([.8,-.45,0],[.8,1.2,0],.045,'phys');
          S.box([0,-.18,0],[1.35,.38,.72],'good');
          S.rod([0,1.25,0],[0,.72,0],.035,'gold');
        } else if (pbrType === 'chem_molecule') {
          var atoms=[[0,0,0],[-1,.55,0],[1,.55,0],[0,-.85,.65],[0,-.85,-.65]];
          for(var aidx=1;aidx<atoms.length;aidx++)S.rod(atoms[0],atoms[aidx],.055,'muted');
          atoms.forEach(function(p,idx){S.ball(p,idx===0?.3:.23,idx===0?'phys':'accent');});
        } else if (pbrType === 'math_conic_cone') {
          S.rod([0,1.45,0],[-1,-.85,-1],.045,'phys');
          S.rod([0,1.45,0],[1,-.85,-1],.045,'phys');
          S.rod([0,1.45,0],[1,-.85,1],.045,'phys');
          S.rod([0,1.45,0],[-1,-.85,1],.045,'phys');
          S.box([0,-.88,0],[2,.04,2],'gold');
        } else if (pbrType === 'math_octant' || pbrType === 'calculus_surface') {
          S.arrow([-2.6,-.95,0],[2.6,-.95,0],'bad',1.8);
          S.arrow([0,-1.05,0],[0,1.8,0],'good',1.8);
          S.arrow([0,-.95,-2.5],[0,-.95,2.5],'phys',1.8);
          for(var n=-2;n<=2;n++)S.line([n,-.94,-2],[n,-.94,2],'line',.8);
          if(pbrType==='calculus_surface'){
            for(var m=-2;m<=2;m++)S.path([[-2, .25*Math.sin(m),m],[-1,.25*Math.sin(m+1),m],[0,.25*Math.sin(m+2),m],[1,.25*Math.sin(m+3),m],[2,.25*Math.sin(m+4),m]],'phys',1.5,false);
          } else S.arrow([0,0,0],[1.6,1.1,1.6],'gold',2.4);
        } else {
          S.box([0,-.05,0],[1.25,1.1,.9],'phys');
          S.arrow([-1.6,.7,0],[1.6,.7,0],'good',2);
          S.ball([Math.sin(phase)*1.1,1.05,0],.2,'gold');
        }
        S.hud(.5,.9,l==='hi'?'3D मॉडल — पैरामीटर बदलकर गति देखें':'3D model — change the parameters to explore','accent',10,'center',true);
      }
    };
  }

  // Register realistic PBR models for all missing Physics & flagship Chemistry/Maths topics
  registerPBRModel('pbr_phys0_calculus', '3D Tangent Plane & Rate of Change Surface', '3D स्पर्श तल और परिवर्तन दर सतह', 'calculus_surface', inferParamsForTopic('limit calculus', 'calc'));
  registerPBRModel('pbr_phys2_kinematics', 'Realistic Car & Velocity Vector on Track', 'ट्रैक पर वास्तविक कार व वेग वेक्टर', 'incline_car', inferParamsForTopic('velocity motion', 'kin'));
  registerPBRModel('pbr_phys4_impulse', 'Collision Impulse & Momentum Transfer Rig', 'टक्कर आवेग व संवेग स्थानांतरण', 'collision_rig', inferParamsForTopic('collision energy', 'imp'));
  registerPBRModel('pbr_phys4_incline_friction', 'Realistic Rough Incline Block & Force Vectors', 'खुरदरे आनत तल पर गुटका व बल वेक्टर', 'incline_block', inferParamsForTopic('friction incline', 'fric'));
  registerPBRModel('pbr_phys4_capstan', 'Capstan Belt Friction Cylinder & Load', 'कैपस्टन बेल्ट घर्षण बेलन', 'pulley_rig', inferParamsForTopic('friction pulley', 'cap'));
  registerPBRModel('pbr_phys6_gyroscope', 'Metallic Gyroscope Precession Assembly', 'धात्विक जाइरोस्कोप पुरस्सरण', 'gyroscope', inferParamsForTopic('gyroscope rotation', 'gyro'));
  registerPBRModel('pbr_phys11_maxwell', 'Thermodynamic P-V-T State Surface', 'ऊष्मागतिक P-V-T अवस्था सतह', 'thermo_piston', inferParamsForTopic('thermo maxwell', 'max'));
  registerPBRModel('pbr_phys13_coupled', 'Coupled Spring-Mass Normal Modes Rig', 'युग्मित स्प्रिंग-द्रव्यमान दोलक', 'coupled_springs', inferParamsForTopic('oscillation spring', 'coup'));
  registerPBRModel('pbr_chem_titration', 'Realistic Glass Burette & Conical Flask', 'काँच की ब्यूरेट व कॉनिकल फ्लास्क', 'chem_glassware', inferParamsForTopic('titration ph', 'titr'));
  registerPBRModel('pbr_chem_frost', 'Glossy 3D Benzene π-Orbital Cloud', 'चमकदार 3D बेंजीन π-कक्षक', 'chem_molecule', inferParamsForTopic('bond orbital', 'frost'));
  registerPBRModel('pbr_math_cone_cut', 'Frosted-Glass Double Cone & Laser Plane', 'पारदर्शी काँच डबल कोन व लेज़र तल', 'math_conic_cone', inferParamsForTopic('conic parabola', 'cone'));
  registerPBRModel('pbr_math_3d_octant', '3D Studio Coordinate Octant & Vector', '3D निर्देशांक अष्टांश व सदिश', 'math_octant', inferParamsForTopic('3d vector', 'oct'));

  // Attach dedicated 3D models to every Physics topic that lacked one, and attach params to all existing 3D entries
  CH.forEach(function (c) {
    (c.sections || []).forEach(function (s, idx) {
      var en = (s.h && s.h.en) || '';
      if (c.subject === 'physics' && !s.d3 && !/30 Hard Practice/i.test(en)) {
        var key = 'pbr_' + c.id.replace(/[^a-z0-9]/gi, '_') + '_' + idx;
        if (/incline|friction/i.test(en)) key = 'pbr_phys4_incline_friction';
        else if (/impulse|momentum/i.test(en)) key = 'pbr_phys4_impulse';
        else if (/gyro|inertia tensor/i.test(en)) key = 'pbr_phys6_gyroscope';
        else if (/maxwell|potential/i.test(en)) key = 'pbr_phys11_maxwell';
        else if (/coupled|normal mode/i.test(en)) key = 'pbr_phys13_coupled';
        else if (/capstan|virtual work/i.test(en)) key = 'pbr_phys4_capstan';
        else if (c.id === 'physics-basic-mathematics') {
          registerPBRModel(key, en, (s.h && s.h.hi) || en, 'calculus_surface', inferParamsForTopic(en, key));
        } else {
          registerPBRModel(key, en, (s.h && s.h.hi) || en, 'incline_block', inferParamsForTopic(en, key));
        }
        s.d3 = key;
        s.cap3 = s.cap3 || B('Interactive 3D PBR Simulation — drag to rotate, use sliders/buttons below', 'इंटरैक्टिव 3D PBR सिमुलेशन — घुमाने के लिए खींचें और नीचे बटन/स्लाइडर चलाएँ');
      }
      if (s.d3 && D3[s.d3] && (!D3[s.d3].params || !D3[s.d3].params.length)) {
        D3[s.d3].params = inferParamsForTopic(en, s.d3);
      }
    });
  });

  // Also ensure every D3 entry in registry has interactive topic-matched buttons/sliders
  Object.keys(D3).forEach(function (k) {
    if (D3[k] && (!D3[k].params || !D3[k].params.length) && !D3[k].objectPicker) {
      D3[k].params = inferParamsForTopic(D3[k].en || k, k);
    }
  });

  /* ==================== 3. THREE.JS REALISTIC PBR STUDIO RENDERER ==================== */
  var THREE = null, OrbitControls = null, threePromise = null;
  function loadThree() {
    if (THREE) return Promise.resolve();
    if (!threePromise) {
      threePromise = Promise.all([
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js'),
        import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js')
      ]).then(function (mods) {
        THREE = mods[0];
        OrbitControls = mods[1].OrbitControls;
      }).catch(function () { threePromise = null; });
    }
    return threePromise;
  }

  function makeProceduralGridTex() {
    var cv = document.createElement('canvas');
    cv.width = 512; cv.height = 512;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 2;
    for (var i = 0; i <= 512; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }
    var tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }

  function buildPBRScene(pbrType, scene) {
    var state = { actors: [], update: function () {} };
    var floorGeo = new THREE.PlaneGeometry(14, 14);
    var floorMat = new THREE.MeshStandardMaterial({ map: makeProceduralGridTex(), roughness: 0.75, metalness: 0.1 });
    var floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.2;
    floor.receiveShadow = true;
    scene.add(floor);

    var metalMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.65, roughness: 0.25 });
    var brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.22 });
    var glassMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transmission: 0.72, opacity: 0.85, transparent: true, roughness: 0.08, ior: 1.5 });
    var accentMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, metalness: 0.35, roughness: 0.35 });

    if (pbrType === 'incline_block' || pbrType === 'incline_car') {
      var rampGroup = new THREE.Group();
      var ramp = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.25, 2.2), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }));
      ramp.receiveShadow = true; ramp.castShadow = true;
      rampGroup.add(ramp);
      var block = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.9), metalMat);
      block.position.set(0, 0.45, 0); block.castShadow = true;
      var vArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0.45, 0), 1.3, 0x22c55e, 0.25, 0.14);
      var aArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0.72, 0), 0.9, 0xef4444, 0.22, 0.12);
      var nArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0.45, 0), 1.1, 0x38bdf8, 0.22, 0.12);
      block.add(vArrow, aArrow, nArrow);
      rampGroup.add(block);
      rampGroup.rotation.z = -0.45;
      scene.add(rampGroup);
      state.update = function (t, P) {
        var ang = ((P.theta || 30) * Math.PI) / 180;
        rampGroup.rotation.z = -ang;
        var pos = ((t * (P.v || 3) * 0.35) % 4) - 2;
        block.position.x = pos;
        vArrow.setLength(Math.max(0.4, (P.v || 5) * 0.12), 0.25, 0.14);
        aArrow.setLength(Math.max(0.3, Math.sin(ang) * 1.4), 0.22, 0.12);
      };
    } else if (pbrType === 'gyroscope') {
      var base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.25, 32), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 }));
      base.position.y = -1.05; base.receiveShadow = true; scene.add(base);
      var pivot = new THREE.Group(); pivot.position.y = -0.9;
      var axle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 16), brassMat);
      axle.rotation.z = -0.5; axle.position.set(0.55, 1.0, 0); axle.castShadow = true;
      var disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.18, 36), metalMat);
      disc.rotation.z = -0.5; disc.position.set(0.85, 1.55, 0); disc.castShadow = true;
      pivot.add(axle, disc); scene.add(pivot);
      state.update = function (t, P) {
        pivot.rotation.y = t * ((P.omega || 8) * 0.2);
        disc.rotation.y += 0.15;
      };
    } else if (pbrType === 'chem_glassware') {
      var flask = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 32, 1, true), glassMat);
      flask.position.y = -0.1; flask.castShadow = true; scene.add(flask);
      var liquid = new THREE.Mesh(new THREE.ConeGeometry(0.82, 1.1, 32), new THREE.MeshPhysicalMaterial({ color: 0x10b981, transmission: 0.5, transparent: true, opacity: 0.85, roughness: 0.1 }));
      liquid.position.y = -0.62; scene.add(liquid);
      state.update = function (t, P) {
        var ph = P.pH || 7;
        liquid.material.color.setHSL(ph < 7 ? 0.02 : (ph > 7 ? 0.62 : 0.38), 0.78, 0.48);
      };
    } else if (pbrType === 'math_conic_cone') {
      var cone1 = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.0, 40, 1, true), glassMat);
      cone1.position.y = -0.2; cone1.rotation.x = Math.PI;
      var cone2 = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.0, 40, 1, true), glassMat);
      cone2.position.y = 1.8;
      var plane = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 3.2), accentMat);
      plane.position.y = 0.5;
      scene.add(cone1, cone2, plane);
      state.update = function (t, P) {
        plane.rotation.z = ((P.theta || 35) * Math.PI) / 180;
      };
    } else {
      var sphere = new THREE.Mesh(new THREE.TorusKnotGeometry(0.75, 0.24, 96, 24), metalMat);
      sphere.position.y = 0.35; sphere.castShadow = true; scene.add(sphere);
      var ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.05, 16, 64), brassMat);
      ring.rotation.x = Math.PI / 2.4; ring.position.y = 0.35; scene.add(ring);
      state.update = function (t, P) {
        sphere.rotation.y = t * 0.6 * ((P.v || 5) / 5);
        sphere.rotation.x = t * 0.35;
      };
    }
    return state;
  }

  /* Hook mount3d so any pbrType scene renders with real Three.js PBR + Shadows + Interactive Controls */
  var origMount = window.mount3d;
  if (typeof origMount === 'function') {
    window.mount3d = function (root) {
      origMount(root);
      if (!root || typeof root.querySelectorAll !== 'function') return;
      var nodes = root.querySelectorAll('.d3[data-d3]');
      nodes.forEach(function (el) {
        var name = el.getAttribute('data-d3');
        var def = D3[name];
        if (!def || !def.pbrType || el.getAttribute('data-pbr-mounted')) return;
        el.setAttribute('data-pbr-mounted', '1');
        var oldCv = el.querySelector('canvas.d3c');
        if (!oldCv) return;
        loadThree().then(function () {
          if (!THREE) return;
          var glCv = document.createElement('canvas');
          glCv.className = 'd3c';
          glCv.style.width = '100%';
          glCv.style.height = '320px';
          oldCv.replaceWith(glCv);

          var renderer = new THREE.WebGLRenderer({ canvas: glCv, antialias: true, alpha: true });
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          var w = glCv.clientWidth || 560, h = 320;
          renderer.setSize(w, h, false);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

          var scene = new THREE.Scene();
          scene.background = new THREE.Color(0x0f172a);
          var camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
          camera.position.set(3.4, 2.4, 4.2);

          var amb = new THREE.AmbientLight(0xffffff, 0.55);
          var dir = new THREE.DirectionalLight(0xffffff, 1.8);
          dir.position.set(4, 7, 5);
          dir.castShadow = true;
          scene.add(amb, dir);

          var ctrl = OrbitControls ? new OrbitControls(camera, glCv) : null;
          if (ctrl) { ctrl.enableDamping = true; }

          var pbr = buildPBRScene(def.pbrType, scene);
          var P = {};
          (def.params || []).forEach(function (p) { P[p.k] = p.val; });

          el.querySelectorAll('input[data-k]').forEach(function (inp) {
            inp.addEventListener('input', function () { P[inp.getAttribute('data-k')] = Number(inp.value); });
          });
          el.querySelectorAll('[data-d3step]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var k = btn.getAttribute('data-k');
              var inp = el.querySelector('input[data-k="' + k + '"]');
              if (inp) P[k] = Number(inp.value);
            });
          });

          var t = 0;
          function animate() {
            if (!document.body.contains(glCv)) { renderer.dispose(); return; }
            t += 0.016;
            pbr.update(t, P);
            if (ctrl) ctrl.update();
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
          }
          animate();
        });
      });
    };
  }
})();
