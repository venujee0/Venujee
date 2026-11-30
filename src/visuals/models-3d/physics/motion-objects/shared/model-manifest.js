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
      car:{id:'black-muscle-car',label:{en:'Car',hi:'कार'},asset:base+'car/black-muscle-car.glb',sourceUrl:'https://tevy.dev/models/muscle-car',downloadUrl:'https://tevy.dev/models/muscle-car/v1/lod0.glb',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Generic late-1960s V8 muscle-car fastback; recolour to black before production use. Not an official Ford Mustang model.',scale:1,wheelRadius:0.34,wheelNodes:['wheel_FL','wheel_FR','wheel_RL','wheel_RR'],steerNodes:['steer_FL','steer_FR'],clips:[],status:'asset-pending'},
      man:{id:'man-in-hoodie',label:{en:'Man',hi:'आदमी'},asset:base+'man/man-in-hoodie.glb',sourceUrl:'https://vinish.dev/free-3d-models/casual-people',license:'CC-BY-4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',attribution:'Man in Hoodie by vinish.dev (https://vinish.dev/free-3d-models/casual-people), CC BY 4.0',scale:1,rootNode:'character_root',clips:['idle','walk','run'],status:'asset-pending'},
      bike:{id:'cafe-racer-motorcycle',label:{en:'Bike',hi:'बाइक'},asset:base+'bike/cafe-racer-motorcycle.glb',sourceUrl:'https://www.innerscene.com/tools/library/3d-parts/cafe-racer-motorcycle-e3fce667',license:'CC0-1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',sourceDescription:'Unbranded cafe racer motorcycle; not an official Royal Enfield Continental GT 650 model.',scale:1,wheelRadius:0.32,wheelNodes:['front_wheel','rear_wheel'],chainNode:null,clips:[],riderAsset:base+'rider/helmeted-rider.glb',status:'asset-pending'}
    },
    quality:{textures:'PBR',targetTextureMax:2048,preferDraco:true,shadows:true,mobileLod:true}
  };
})(window);
