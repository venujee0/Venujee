// Motion object catalog. User-provided models/audio are served from the local project assets folder.
(function(root){
  'use strict';
  var base='src/visuals/models-3d/physics/motion-objects/';
  var assets=base+'assets/';
  root.VENU_MOTION_MODELS={
    version:5,
    base:base,
    coordinateSystem:{up:'+Y',forward:'+Z',units:'meters',origin:'ground-contact-center'},
    environment:{id:'roadside-grass',asset:base+'environments/roadside-grass.glb',roadTexture:assets+'Road008A_1K-JPG_Color.jpg',fallback:'built-in-road-and-grass'},
    audio:{car:assets+'mustang-gt.mp3',bike:assets+'continental-gt650.mp3'},
    models:{
      car:{
        id:'user-mustang-gt',
        label:{en:'Car',hi:'कार'},
        asset:assets+'lod0-1.glb',format:'glb',
        sourceDescription:'User supplied red-and-black Mustang-style car model with four wheel pivots and steering parts.',
        scale:1,displayHeight:2.4,wheelRadius:0.34,
        wheelNodes:['wheel_FL','wheel_FR','wheel_RL','wheel_RR'],
        steerNodes:['steer_FL','steer_FR'],clips:[],defaultClip:'',
        status:'ready'
      },
      man:{
        id:'user-rigged-man',
        label:{en:'Man',hi:'आदमी'},
        asset:assets+'man-base-character-rigged.fbx',format:'fbx',
        sourceDescription:'User supplied rigged FBX character; available animation clips are read from the FBX at load time.',
        scale:1,displayHeight:2.2,rootNode:'character_root',
        clips:['idle','walk','run'],defaultClip:'idle',status:'ready'
      },
      bike:{
        id:'user-gt650',
        label:{en:'Bike',hi:'बाइक'},
        asset:assets+'lod0-2.glb',format:'glb',
        sourceDescription:'User supplied motorcycle model with front and rear wheel pivots.',
        scale:1,displayHeight:2.1,wheelRadius:0.32,
        wheelNodes:['wheel_F','wheel_R'],steerNodes:[],clips:[],defaultClip:'',playAnimations:false,status:'ready'
      }
    },
    quality:{textures:'PBR',geometry:'user-supplied',targetTextureMax:2048,preferDraco:false,shadows:true,mobileLod:true}
  };
})(window);
