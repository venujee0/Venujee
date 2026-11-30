// Motion object catalog. Remote CC0 assets use immutable, CORS-enabled CDN URLs.
(function(root){
  'use strict';
  var base='src/visuals/models-3d/physics/motion-objects/';
  root.VENU_MOTION_MODELS={
    version:2,
    base:base,
    coordinateSystem:{up:'+Y',forward:'+Z',units:'meters',origin:'ground-contact-center'},
    environment:{id:'roadside-grass',asset:base+'environments/roadside-grass.glb',fallback:'existing-road-scene'},
    models:{
      car:{id:'black-muscle-car',label:{en:'Car',hi:'कार'},asset:'https://cdn.3dassets.dev/assets/32488/v1/model.glb',sourceUrl:'https://3dassets.dev/assets/car-park-and-road-vehicle-fleet-coupe-ea7addee',downloadUrl:'https://cdn.3dassets.dev/assets/32488/v1/model.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Detailed generic grand-touring coupe with wheel-roll and steering clips. Recolour body to black. Not an official Ford Mustang replica.',scale:1,wheelRadius:0.34,wheelNodes:['wheel_FL','wheel_FR','wheel_RL','wheel_RR'],steerNodes:['steer_FL','steer_FR'],clips:['wheel-roll','steer'],defaultClip:'wheel-roll',status:'ready'},
      man:{id:'man-in-hoodie',label:{en:'Man',hi:'आदमी'},asset:base+'man/man-in-hoodie.glb',sourceUrl:'https://vinish.dev/free-3d-models/casual-people',license:'CC-BY-4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',attribution:'Man in Hoodie by vinish.dev (https://vinish.dev/free-3d-models/casual-people), CC BY 4.0',scale:1,rootNode:'character_root',clips:['idle','walk','run'],status:'asset-pending'},
      bike:{id:'cafe-racer-motorcycle',label:{en:'Bike',hi:'बाइक'},asset:'https://cdn.3dassets.dev/assets/15429/v1/model.glb',sourceUrl:'https://3dassets.dev/assets/motorcycle-racing-and-street-bikes-cafe-racer-26dfbfc9',downloadUrl:'https://cdn.3dassets.dev/assets/15429/v1/model.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Generic cafe-racer motorcycle with wheel-roll, steering and side-stand clips; not an official Royal Enfield Continental GT 650 replica. A seated rider asset still needs to be connected.',scale:1,wheelRadius:0.32,wheelNodes:['front_wheel','rear_wheel'],chainNode:null,clips:['wheel-roll','steer','side-stand-up'],defaultClip:'wheel-roll',riderAsset:base+'rider/helmeted-rider.glb',status:'ready'}
    },
    quality:{textures:'PBR',targetTextureMax:2048,preferDraco:false,shadows:true,mobileLod:true}
  };
})(window);
