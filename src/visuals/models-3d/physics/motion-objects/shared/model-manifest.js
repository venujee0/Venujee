// Motion object catalog. Published Tevy GLBs are immutable CC0 v1 assets with CORS-enabled URLs.
(function(root){
  'use strict';
  var base='src/visuals/models-3d/physics/motion-objects/';
  root.VENU_MOTION_MODELS={
    version:4,
    base:base,
    coordinateSystem:{up:'+Y',forward:'+Z',units:'meters',origin:'ground-contact-center'},
    environment:{id:'roadside-grass',asset:base+'environments/roadside-grass.glb',fallback:'built-in-road-and-grass'},
    models:{
      car:{
        id:'tevy-muscle-car',
        label:{en:'Car',hi:'कार'},
        asset:'https://tevy.dev/models/muscle-car/v1/lod0.glb',
        sourceUrl:'https://tevy.dev/models/muscle-car',
        downloadUrl:'https://tevy.dev/models/muscle-car/v1/lod0.glb',
        license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceDescription:'Detailed late-1960s fastback muscle-car model, selected as the black Mustang-style visual. Its body, bonnet, doors and four wheel pivots are separate named nodes; body materials are darkened by the viewer.',
        scale:1,displayHeight:2.4,wheelRadius:0.34,
        wheelNodes:['wheel_FL','wheel_FR','wheel_RL','wheel_RR'],
        steerNodes:['steer_FL','steer_FR'],clips:[],defaultClip:'',
        paintColor:'#080a0e',status:'ready'
      },
      man:{
        id:'gorgehold-scout',
        label:{en:'Man',hi:'आदमी'},
        asset:'https://cdn.3dassets.dev/assets/32901/v1/model.glb',
        sourceUrl:'https://3dassets.dev/assets/gorgehold-survivor-gallery-and-operations-gorgehold-sc-5418288a',
        downloadUrl:'https://cdn.3dassets.dev/assets/32901/v1/model.glb',
        license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceDescription:'Rigged human character with idle, walk and run clips. The viewer switches gait from the selected motion speed.',
        scale:1,displayHeight:2.2,rootNode:'character_root',
        clips:['idle','walk','run','grasp'],defaultClip:'idle',status:'ready'
      },
      bike:{
        id:'tevy-cruiser-motorcycle',
        label:{en:'Bike',hi:'बाइक'},
        asset:'https://tevy.dev/models/cruiser-motorcycle/v1/lod0.glb',
        sourceUrl:'https://tevy.dev/models/cruiser-motorcycle',
        downloadUrl:'https://tevy.dev/models/cruiser-motorcycle/v1/lod0.glb',
        license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',
        sourceDescription:'Detailed rider-free motorcycle model with separate front and rear wheel pivots, fork and kickstand. This is a generic cruiser, not an exact licensed Royal Enfield Continental GT 650 replica.',
        scale:1,displayHeight:2.1,wheelRadius:0.33,
        wheelNodes:['wheel_F','wheel_R'],steerNodes:['fork'],
        clips:[],defaultClip:'',status:'ready'
      }
    },
    quality:{textures:'PBR KTX2',geometry:'Meshopt',targetTextureMax:2048,preferDraco:false,shadows:true,mobileLod:true}
  };
})(window);
