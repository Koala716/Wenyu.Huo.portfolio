import {createSleeve} from './build-it-cloth.js';
export const PARTS = [
  {
    "id": "handle",
    "name": "Carry handle",
    "en": "CARRY HANDLE",
    "w": 134.45,
    "h": 128,
    "x": 0.115,
    "y": 0.12,
    "a": -0.07,
    "shape": "box",
    "asset": "assets/echo-parts/handle.png",
    "description": "A rigid handle for carrying and hanging the enclosure."
  },
  {
    "id": "bezel",
    "name": "Front bezel",
    "en": "FRONT BEZEL",
    "w": 100.94,
    "h": 132,
    "x": 0.303,
    "y": 0.12,
    "a": 0.05,
    "shape": "ring",
    "asset": "assets/echo-parts/bezel.png",
    "description": "The ivory surround that frames the display."
  },
  {
    "id": "back-shell",
    "name": "Rear acoustic shell",
    "en": "REAR ACOUSTIC SHELL",
    "w": 102.21,
    "h": 132,
    "x": 0.491,
    "y": 0.12,
    "a": -0.04,
    "shape": "ellipse",
    "asset": "assets/echo-parts/back-shell.png",
    "description": "Rear sound openings and recessed connection ports."
  },
  {
    "id": "waterproof-sleeve",
    "name": "Waterproof fabric sleeve",
    "en": "WATERPROOF SLEEVE",
    "w": 204,
    "h": 132,
    "x": 0.77,
    "y": 0.12,
    "a": -0.06,
    "shape": "cloth",
    "asset": "assets/echo-parts/fabric-cover.png",
    "description": "One sewn waterproof textile sleeve. The rear panel and front wrap move together, bending and settling as you drag."
  },
  {
    "id": "glass",
    "name": "Protective glass",
    "en": "PROTECTIVE GLASS",
    "w": 95.33,
    "h": 128,
    "x": 0.115,
    "y": 0.31,
    "a": -0.07,
    "shape": "ellipse",
    "asset": "assets/echo-parts/glass.png",
    "description": "A dark transparent layer protects the display."
  },
  {
    "id": "display",
    "name": "Display assembly",
    "en": "DISPLAY ASSEMBLY",
    "w": 97.38,
    "h": 128,
    "x": 0.303,
    "y": 0.31,
    "a": 0.05,
    "shape": "ellipse",
    "asset": "assets/echo-parts/display.png",
    "description": "The front display presents time, status and playback."
  },
  {
    "id": "gasket",
    "name": "Screen gasket",
    "en": "SCREEN GASKET",
    "w": 95.0,
    "h": 128,
    "x": 0.491,
    "y": 0.31,
    "a": -0.04,
    "shape": "ring",
    "asset": "assets/echo-parts/gasket.png",
    "description": "A perimeter seal between the display and enclosure."
  },
  {
    "id": "frame",
    "name": "Isolation frame",
    "en": "ISOLATION FRAME",
    "w": 105.46,
    "h": 128,
    "x": 0.679,
    "y": 0.31,
    "a": 0.08,
    "shape": "ring",
    "asset": "assets/echo-parts/frame.png",
    "description": "Internal supports separate the display and power modules."
  },
  {
    "id": "driver",
    "name": "Speaker driver",
    "en": "SPEAKER DRIVER",
    "w": 106.05,
    "h": 110,
    "x": 0.867,
    "y": 0.31,
    "a": -0.06,
    "shape": "circle",
    "asset": "assets/echo-parts/driver.png",
    "description": "The acoustic driver produces local alerts and sound."
  },
  {
    "id": "acoustic-back",
    "name": "Acoustic chamber",
    "en": "ACOUSTIC CHAMBER",
    "w": 98.11,
    "h": 108,
    "x": 0.115,
    "y": 0.5,
    "a": -0.07,
    "shape": "ellipse",
    "asset": "assets/echo-parts/acoustic-back.png",
    "description": "A rear chamber supports the acoustic path."
  },
  {
    "id": "driver-basket",
    "name": "Driver basket",
    "en": "DRIVER BASKET",
    "w": 100.13,
    "h": 102,
    "x": 0.303,
    "y": 0.5,
    "a": 0.05,
    "shape": "ellipse",
    "asset": "assets/echo-parts/driver-basket.png",
    "description": "The driver housing positions and protects the cone."
  },
  {
    "id": "microphone",
    "name": "Microphone array",
    "en": "MICROPHONE ARRAY",
    "w": 153.95,
    "h": 50,
    "x": 0.491,
    "y": 0.5,
    "a": -0.04,
    "shape": "box",
    "asset": "assets/echo-parts/microphone.png",
    "description": "A microphone array receives nearby sound."
  },
  {
    "id": "board",
    "name": "Control board",
    "en": "CONTROL BOARD",
    "w": 134.94,
    "h": 84,
    "x": 0.679,
    "y": 0.5,
    "a": 0.08,
    "shape": "box",
    "asset": "assets/echo-parts/board.png",
    "description": "The central controller connects display, sound and sensing."
  },
  {
    "id": "battery",
    "name": "Battery module",
    "en": "BATTERY MODULE",
    "w": 129.15,
    "h": 82,
    "x": 0.867,
    "y": 0.5,
    "a": -0.06,
    "shape": "box",
    "asset": "assets/echo-parts/battery.png",
    "description": "An independent power module within the isolated cavity."
  },
  {
    "id": "power-board",
    "name": "Power board",
    "en": "POWER BOARD",
    "w": 121.0,
    "h": 63,
    "x": 0.115,
    "y": 0.69,
    "a": -0.07,
    "shape": "box",
    "asset": "assets/echo-parts/power-board.png",
    "description": "Power management and distribution for the device."
  },
  {
    "id": "usb-board",
    "name": "USB-C module",
    "en": "USB-C MODULE",
    "w": 115.24,
    "h": 45,
    "x": 0.303,
    "y": 0.69,
    "a": 0.05,
    "shape": "box",
    "asset": "assets/echo-parts/usb-board.png",
    "description": "A recessed USB-C connection for charging."
  },
  {
    "id": "power-key",
    "name": "Power key",
    "en": "POWER KEY",
    "w": 31.32,
    "h": 52,
    "x": 0.491,
    "y": 0.69,
    "a": -0.04,
    "shape": "box",
    "asset": "assets/echo-parts/power-key.png",
    "description": "A physical power control."
  },
  {
    "id": "plus-key",
    "name": "Volume-up key",
    "en": "VOLUME-UP KEY",
    "w": 30.73,
    "h": 52,
    "x": 0.679,
    "y": 0.69,
    "a": 0.08,
    "shape": "box",
    "asset": "assets/echo-parts/plus-key.png",
    "description": "A physical volume-up control."
  },
  {
    "id": "minus-key",
    "name": "Volume-down key",
    "en": "VOLUME-DOWN KEY",
    "w": 30.73,
    "h": 52,
    "x": 0.867,
    "y": 0.69,
    "a": -0.06,
    "shape": "box",
    "asset": "assets/echo-parts/minus-key.png",
    "description": "A physical volume-down control."
  },
  {
    "id": "foot-a",
    "name": "Silicone foot A",
    "en": "SILICONE FOOT A",
    "w": 113.14,
    "h": 22,
    "x": 0.115,
    "y": 0.88,
    "a": -0.07,
    "shape": "box",
    "asset": "assets/echo-parts/foot-a.png",
    "description": "A soft contact strip provides grip and vibration isolation."
  },
  {
    "id": "foot-b",
    "name": "Silicone foot B",
    "en": "SILICONE FOOT B",
    "w": 115.9,
    "h": 22,
    "x": 0.303,
    "y": 0.88,
    "a": 0.05,
    "shape": "box",
    "asset": "assets/echo-parts/foot-b.png",
    "description": "A second soft strip supports the enclosure."
  },
  ...[24, 25, 23, 24, 23, 22, 22, 22, 23].map((width, index) => {
    const long = index < 5;
    const number = index + 1;
    return {
      id: 'fastener-' + number,
      name: (long ? 'Long screw ' : 'Short screw ') + (long ? number : number - 5),
      en: 'FASTENER ' + String(number).padStart(2,'0'),
      w: width * .65,
      h: (long ? (number === 4 ? 62 : 63) : 33) * .65,
      x: long ? .38 + index * .055 : .4075 + (index - 5) * .055,
      y: long ? .83 : .92,
      a: -.04,
      shape: 'box',
      asset: 'assets/echo-parts/fastener-' + number + '.png',
      description: 'This screw secures the component layers.'
    };
  }),
  {
    "id": "ribbon",
    "name": "Display ribbon",
    "en": "DISPLAY RIBBON",
    "w": 179.36,
    "h": 18,
    "x": 0.679,
    "y": 0.88,
    "a": 0.08,
    "shape": "box",
    "asset": "assets/echo-parts/ribbon.png",
    "description": "A flexible connection for the display assembly."
  },
  {
    "id": "wire",
    "name": "Power cable",
    "en": "POWER CABLE",
    "w": 166.06,
    "h": 20,
    "x": 0.867,
    "y": 0.88,
    "a": -0.06,
    "shape": "box",
    "asset": "assets/echo-parts/wire.png",
    "description": "Wiring links the internal power modules."
  }
];

export function createWorkbenchPhysics(M, width, height, saved, stack=false) {
  const {Engine,Bodies,Body,Composite,Sleeping,Constraint,Vector,Pairs}=M;
  const scale=Math.min(width/1100,height/820),engine=Engine.create({enableSleeping:true,positionIterations:20,velocityIterations:14,constraintIterations:6});
  engine.gravity.y=stack?.45:0;
  const walls=[Bodies.rectangle(width/2,-40,width+160,80,{isStatic:true}),Bodies.rectangle(width/2,height+40,width+160,80,{isStatic:true}),Bodies.rectangle(-40,height/2,80,height+160,{isStatic:true}),Bodies.rectangle(width+40,height/2,80,height+160,{isStatic:true})];
  Composite.add(engine.world,walls);
  const items=PARTS.map((part,i)=>{
    const w=part.w*scale,h=part.h*scale,options={label:part.id,restitution:.48,friction:.5,frictionStatic:.75,frictionAir:.028,density:.002,sleepThreshold:45};
    let body;
    if(part.shape==='cloth'){const cloth=createSleeve(M,(saved?.[i]?.x??part.x)*width,(saved?.[i]?.y??part.y)*height,w,h,saved?.[i]?.a??part.a);Composite.add(engine.world,cloth.mesh);return {part,body:cloth,cloth,w,h};}
    if(part.shape==='circle'||part.shape==='ellipse'){body=Bodies.circle(0,0,w/2,options,48);if(part.shape==='ellipse')Body.scale(body,1,h/w);}
    else if(part.shape==='ring'){
      const segments=[],rx=w/2,ry=h/2,t=Math.min(w,h)*.12;
      for(let i=0;i<16;i++){const a=i*Math.PI/8,b=(i+1)*Math.PI/8;const vertices=[{x:rx*Math.cos(a),y:ry*Math.sin(a)},{x:rx*Math.cos(b),y:ry*Math.sin(b)},{x:(rx-t)*Math.cos(b),y:(ry-t)*Math.sin(b)},{x:(rx-t)*Math.cos(a),y:(ry-t)*Math.sin(a)}];const cx=vertices.reduce((v,p)=>v+p.x,0)/4,cy=vertices.reduce((v,p)=>v+p.y,0)/4;segments.push(Bodies.fromVertices(cx,cy,[vertices],{}));}
      body=Body.create({...options,parts:segments});
    }
    else if(part.shape==='frame'){
      const t=15*scale;
      body=Body.create({...options,parts:[Bodies.rectangle(0,-(h-t)/2,w,t),Bodies.rectangle(0,(h-t)/2,w,t),Bodies.rectangle(-(w-t)/2,0,t,h-2*t),Bodies.rectangle((w-t)/2,0,t,h-2*t)]});
    }else body=Bodies.rectangle(0,0,w,h,{...options,chamfer:{radius:Math.min(w,h)*.10}});
    Body.setPosition(body,{x:(saved?.[i]?.x??part.x)*width,y:(saved?.[i]?.y??part.y)*height});
    Body.setAngle(body,saved?.[i]?.a??part.a);
    Composite.add(engine.world,body);Sleeping.set(body,true);
    return {part,body,w,h};
  });
  const physicalBodies=()=>items.flatMap(item=>item.cloth?item.cloth.nodes:[item.body]);
  let grip=null,held=null;
  function grab(item,p){release();held=item;const body=item.cloth?item.cloth.nearest(p):item.body;(item.cloth?item.cloth.nodes:[body]).forEach(b=>Sleeping.set(b,false));grip=Constraint.create({pointA:{...p},bodyB:body,pointB:Vector.rotate(Vector.sub(p,body.position),-body.angle),length:0,stiffness:.17,damping:.18});Composite.add(engine.world,grip);}
  function move(p){if(grip){grip.pointA={x:Math.max(0,Math.min(width,p.x)),y:Math.max(0,Math.min(height,p.y))};(held.cloth?held.cloth.nodes:[held.body]).forEach(b=>Sleeping.set(b,false));}}
  function release(velocity){if(grip)Composite.remove(engine.world,grip);if(held&&velocity){for(const body of held.cloth?held.cloth.nodes:[held.body]){Body.setVelocity(body,{x:Math.max(-14,Math.min(14,velocity.x)),y:Math.max(-14,Math.min(14,velocity.y))});Sleeping.set(body,false);}}grip=null;held=null;}
  function step(){
    // Small fixed steps and capped speed prevent narrow parts crossing through one another.
    for(const b of physicalBodies()){const speed=Body.getSpeed(b);if(speed>14)Body.setSpeed(b,14);if(Math.abs(b.angularVelocity)>.16)Body.setAngularVelocity(b,Math.sign(b.angularVelocity)*.16);}
    Engine.update(engine,1000/120);
    for(const b of physicalBodies())for(let guard=0;guard<3;guard++){
      const dx=b.bounds.min.x<0?-b.bounds.min.x:b.bounds.max.x>width?width-b.bounds.max.x:0;
      const dy=b.bounds.min.y<0?-b.bounds.min.y:b.bounds.max.y>height?height-b.bounds.max.y:0;
      if(dx||dy){Body.translate(b,{x:dx,y:dy});Body.setVelocity(b,{x:dx?Math.sign(dx)*Math.abs(b.velocity.x)*.48:b.velocity.x,y:dy?Math.sign(dy)*Math.abs(b.velocity.y)*.48:b.velocity.y});}
    }
    sync();
  }
  function sync(){items.forEach(item=>item.cloth?.sync())}
  function reset(){release();Pairs.clear(engine.pairs);items.forEach(({part,body,cloth})=>{if(cloth){cloth.reset(part.x*width,part.y*height,part.a);return;}Body.setPosition(body,{x:part.x*width,y:part.y*height});Body.setAngle(body,part.a);Body.setVelocity(body,{x:0,y:0});Body.setAngularVelocity(body,0);Sleeping.set(body,true);});}
  return {engine,items,width,height,scale,grab,move,release,step,reset,get held(){return held;},get target(){return grip?.pointA;},setStack(value){release();engine.gravity.y=value?.45:0;physicalBodies().forEach(b=>Sleeping.set(b,false));},snapshot(){return items.map(({body:b})=>({x:b.position.x/width,y:b.position.y/height,a:b.angle}));},dispose(){release();Composite.clear(engine.world,false);Engine.clear(engine);}};
}
