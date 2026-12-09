/* A single sewn sleeve: two textile panels on one connected, deformable mesh. */
export function createSleeve(M,x,y,w,h,angle=0){
 const {Bodies,Body,Constraint,Composite,Sleeping}=M,columns=9,rows=5,group=Body.nextGroup(true),mesh=Composite.create({label:'Waterproof sleeve'}),nodes=[],springs=[];
 const local=[];
 for(let r=0;r<rows;r++)for(let c=0;c<columns;c++){
  const px=c/(columns-1)*w-w/2,py=r/(rows-1)*h-h/2;
  const point={x:x+px*Math.cos(angle)-py*Math.sin(angle),y:y+px*Math.sin(angle)+py*Math.cos(angle)};
  const b=Bodies.circle(point.x,point.y,Math.min(w/(columns-1),h/(rows-1))*.36,{label:'sleeve-fibre',collisionFilter:{group},friction:.65,frictionAir:.055,restitution:.08,density:.0008,sleepThreshold:65});
  nodes.push(b);local.push({x:px,y:py});
 }
 const link=(a,b,stiffness)=>{const spring=Constraint.create({bodyA:nodes[a],bodyB:nodes[b],stiffness,damping:.13});springs.push(spring)};
 for(let r=0;r<rows;r++)for(let c=0;c<columns;c++){const n=r*columns+c;if(c+1<columns)link(n,n+1,.72);if(r+1<rows)link(n,n+columns,.72);if(c+1<columns&&r+1<rows){link(n,n+columns+1,.25);link(n+1,n+columns,.25)}if(c+2<columns)link(n,n+2,.11);if(r+2<rows)link(n,n+2*columns,.11)}
 Composite.add(mesh,[...nodes,...springs]);nodes.forEach(b=>Sleeping.set(b,true));
 const state={mesh,nodes,springs,columns,rows,w,h,angle,position:{x,y},bounds:{min:{x:x-w/2,y:y-h/2},max:{x:x+w/2,y:y+h/2}}};
 state.sync=()=>{state.position={x:nodes.reduce((sum,b)=>sum+b.position.x,0)/nodes.length,y:nodes.reduce((sum,b)=>sum+b.position.y,0)/nodes.length};const left=nodes[2*columns],right=nodes[3*columns-1];state.angle=Math.atan2(right.position.y-left.position.y,right.position.x-left.position.x);state.bounds={min:{x:Math.min(...nodes.map(b=>b.bounds.min.x)),y:Math.min(...nodes.map(b=>b.bounds.min.y))},max:{x:Math.max(...nodes.map(b=>b.bounds.max.x)),y:Math.max(...nodes.map(b=>b.bounds.max.y))}};};
 state.reset=(cx,cy,a)=>{nodes.forEach((b,i)=>{const q=local[i];Body.setPosition(b,{x:cx+q.x*Math.cos(a)-q.y*Math.sin(a),y:cy+q.x*Math.sin(a)+q.y*Math.cos(a)});Body.setVelocity(b,{x:0,y:0});Body.setAngularVelocity(b,0);Sleeping.set(b,true)});state.sync()};
 state.nearest=p=>nodes.reduce((best,b)=>Math.hypot(b.position.x-p.x,b.position.y-p.y)<Math.hypot(best.position.x-p.x,best.position.y-p.y)?b:best,nodes[0]);
 state.sync();
 return state;
}

// Texture triangles follow the actual physics nodes, rather than a rigid CSS transform.
export function sleeveRenderer(canvas){
 const ctx=canvas.getContext('2d'),cover=new Image(),ring=new Image();cover.src='assets/echo-parts/fabric-cover.png';ring.src='assets/echo-parts/fabric-ring.png';
 function triangle(img,src,dst){
  if(!img.complete||!img.naturalWidth)return;
  const [a,b,c]=src,[p,q,r]=dst,den=a.x*(b.y-c.y)+b.x*(c.y-a.y)+c.x*(a.y-b.y);if(Math.abs(den)<.001)return;
  const A=(p.x*(b.y-c.y)+q.x*(c.y-a.y)+r.x*(a.y-b.y))/den,B=(p.y*(b.y-c.y)+q.y*(c.y-a.y)+r.y*(a.y-b.y))/den;
  const C=(p.x*(c.x-b.x)+q.x*(a.x-c.x)+r.x*(b.x-a.x))/den,D=(p.y*(c.x-b.x)+q.y*(a.x-c.x)+r.y*(b.x-a.x))/den;
  const E=(p.x*(b.x*c.y-c.x*b.y)+q.x*(c.x*a.y-a.x*c.y)+r.x*(a.x*b.y-b.x*a.y))/den,F=(p.y*(b.x*c.y-c.x*b.y)+q.y*(c.x*a.y-a.x*c.y)+r.y*(a.x*b.y-b.x*a.y))/den;
  const center={x:(p.x+q.x+r.x)/3,y:(p.y+q.y+r.y)/3};const expand=t=>{const dx=t.x-center.x,dy=t.y-center.y,len=Math.hypot(dx,dy)||1;return {x:t.x+dx/len*.8,y:t.y+dy/len*.8}};const clip=[p,q,r].map(expand);
  ctx.save();ctx.beginPath();ctx.moveTo(clip[0].x,clip[0].y);ctx.lineTo(clip[1].x,clip[1].y);ctx.lineTo(clip[2].x,clip[2].y);ctx.closePath();ctx.clip();ctx.transform(A,B,C,D,E,F);ctx.drawImage(img,0,0);ctx.restore();
 }
 return function draw(cloth,width,height){const ratio=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)){canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio)}ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);if(!cloth)return;
  const point=(c,r)=>cloth.nodes[r*cloth.columns+c].position;
  // Keep the two original textile panels; the shared mesh provides the connection without extra geometry.
  for(const [image,start]of [[cover,0],[ring,4]])for(let r=0;r<4;r++)for(let c=0;c<4;c++){
   const u=c/4*image.naturalWidth,v=r/4*image.naturalHeight,du=image.naturalWidth/4,dv=image.naturalHeight/4;
   const a=point(start+c,r),b=point(start+c+1,r),d=point(start+c,r+1),e=point(start+c+1,r+1);
   triangle(image,[{x:u,y:v},{x:u+du,y:v},{x:u+du,y:v+dv}],[a,b,e]);triangle(image,[{x:u,y:v},{x:u+du,y:v+dv},{x:u,y:v+dv}],[a,e,d]);

  }
 };
}
