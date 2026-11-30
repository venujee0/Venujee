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
      car:{id:'black-muscle-car',label:{en:'Car',hi:'कार'},asset:base+'car/black-muscle-car.glb',sourceUrl:'https://tevy.dev/models/muscle-car',license:'CC0-1.0',scale:1,wheelRadius:0.34,wheelNodes:['wheel_fl','wheel_fr','wheel_rl','wheel_rr'],clips:['idle','drive','brake'],status:'asset-pending'},
      man:{id:'man-in-hoodie',label:{en:'Man',hi:'आदमी'},asset:base+'man/man-in-hoodie.glb',sourceUrl:'https://vinish.dev/free-3d-models/casual-people',license:'CC-BY-4.0',attribution:'Man in Hoodie by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0',scale:1,rootNode:'character_root',clips:['idle','walk','run'],status:'asset-pending'},
      bike:{id:'cafe-racer-motorcycle',label:{en:'Bike',hi:'बाइक'},asset:base+'bike/cafe-racer-motorcycle.glb',sourceUrl:'https://www.innerscene.com/tools/library/3d-parts/cafe-racer-motorcycle-e3fce667',license:'CC0-1.0',scale:1,wheelRadius:0.32,wheelNodes:['front_wheel','rear_wheel'],chainNode:'chain',clips:['idle','ride','brake'],riderAsset:base+'rider/helmeted-rider.glb',status:'asset-pending'}
    },
    quality:{textures:'PBR',targetTextureMax:2048,preferDraco:true,shadows:true,mobileLod:true}
  };
})(window);
