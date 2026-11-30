// Motion object catalog. Remote CC0 assets use immutable, CORS-enabled CDN URLs.
(function(root){
  'use strict';
  var base='src/visuals/models-3d/physics/motion-objects/';
  root.VENU_MOTION_MODELS={
    version:3,
    base:base,
    coordinateSystem:{up:'+Y',forward:'+Z',units:'meters',origin:'ground-contact-center'},
    environment:{id:'roadside-grass',asset:base+'environments/roadside-grass.glb',fallback:'existing-road-scene'},
    models:{
      car:{id:'open-roadster',label:{en:'Car',hi:'कार'},asset:'https://cdn.3dassets.dev/assets/18687/v1/model.glb',sourceUrl:'https://3dassets.dev/assets/transport-collection-hd-open-roadster-be880f61',downloadUrl:'https://cdn.3dassets.dev/assets/18687/v1/model.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Open two-seat sports roadster with visible upholstery and wheel-roll animation. Generic sports car, not an official Ford Mustang; existing viewer darkens materials only when matching mesh names are present.',scale:1,displayHeight:2.4,wheelRadius:0.34,wheelNodes:[],steerNodes:[],clips:['wheel-roll'],defaultClip:'wheel-roll',status:'ready'},
      man:{id:'gorgehold-scout',label:{en:'Man',hi:'आदमी'},asset:'https://cdn.3dassets.dev/assets/32901/v1/model.glb',sourceUrl:'https://3dassets.dev/assets/gorgehold-survivor-gallery-and-operations-gorgehold-sc-5418288a',downloadUrl:'https://cdn.3dassets.dev/assets/32901/v1/model.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Stylised clothed human with a 74-joint skeleton and idle, walk, run and grasp clips. Not a realistic hoodie character.',scale:1,displayHeight:2.2,rootNode:'character_root',clips:['idle','walk','run','grasp'],defaultClip:'walk',status:'ready'},
      bike:{id:'cafe-racer-motorcycle',label:{en:'Bike',hi:'बाइक'},asset:'https://cdn.3dassets.dev/assets/15429/v1/model.glb',sourceUrl:'https://3dassets.dev/assets/motorcycle-racing-and-street-bikes-cafe-racer-26dfbfc9',downloadUrl:'https://cdn.3dassets.dev/assets/15429/v1/model.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Generic cafe-racer motorcycle with wheel-roll, steering and side-stand clips; not an official Royal Enfield Continental GT 650. A seated rider model still needs to be connected.',scale:1,displayHeight:2.1,wheelRadius:0.32,wheelNodes:[],chainNode:null,clips:['wheel-roll','steer','side-stand-up'],defaultClip:'wheel-roll',riderAsset:null,status:'ready'}
    },
    quality:{textures:'PBR',targetTextureMax:2048,preferDraco:false,shadows:true,mobileLod:true}
  };
})(window);
