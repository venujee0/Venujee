// Motion object catalog. Asset paths are relative to the site root.
(function(root){
  'use strict';
  var base='src/visuals/models-3d/physics/motion-objects/';
  root.VENU_MOTION_MODELS={
    version:1,
    base:base,
    coordinateSystem:{up:'+Y',forward:'+Z',units:'meters',origin:'ground-contact-center'},
    environment:{id:'roadside-grass',asset:base+'environments/roadside-grass.glb',fallback:'existing-road-scene'},
    models:{
      car:{id:'black-muscle-car',label:{en:'Car',hi:'कार'},asset:'https://tevy.dev/models/muscle-car/v1/lod0.glb',sourceUrl:'https://tevy.dev/models/muscle-car',downloadUrl:'https://tevy.dev/models/muscle-car/v1/lod0.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Generic late-1960s V8 muscle-car fastback; black recolour applied at runtime. Not an official Ford Mustang model.',scale:1,displayHeight:1.55,wheelRadius:0.34,wheelNodes:['wheel_FL','wheel_FR','wheel_RL','wheel_RR'],steerNodes:['steer_FL','steer_FR'],defaultClip:'',clips:[],compressed:true,status:'ready'},
      man:{id:'man-in-hoodie',label:{en:'Man',hi:'आदमी'},asset:'https://tevy.dev/models/casual-walker/v1/lod0.glb',sourceUrl:'https://tevy.dev/models/casual-walker',downloadUrl:'https://tevy.dev/models/casual-walker/v1/lod0.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',attribution:'CC0 1.0; no attribution required',sourceDescription:'Grey hoodie, jeans and trainers; rigged with idle, walk, wave and look-around animations. Run clip is not included.',scale:1,displayHeight:1.8,rootNode:'',defaultClip:'idle',clips:['idle','walk'],compressed:true,status:'ready'},
      bike:{id:'cafe-racer-motorcycle',label:{en:'Bike',hi:'बाइक'},asset:'https://cdn.3dassets.dev/assets/15429/v1/model.glb',sourceUrl:'https://3dassets.dev/assets/motorcycle-racing-and-street-bikes-cafe-racer-26dfbfc9',downloadUrl:'https://cdn.3dassets.dev/assets/15429/v1/model.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Cafe racer with wheel-roll, steer and side-stand-up clips; generic and unbranded, not an official Royal Enfield Continental GT 650 model.',scale:1,displayHeight:1.55,wheelRadius:0.32,wheelNodes:[],defaultClip:'wheel-roll',clips:['wheel-roll','steer','side-stand-up'],riderAsset:null,status:'ready'}
    },
    quality:{textures:'PBR',targetTextureMax:2048,preferDraco:true,shadows:true,mobileLod:true}
  };
})(window);
