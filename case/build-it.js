import {sleeveRenderer} from './build-it-cloth.js';
import {createWorkbenchPhysics,PARTS} from './build-it-physics.js';
import {partArtwork} from './build-it-art.js';

export function buildItMarkup(){return `<section id="echo-hardware" class="echo-build-it story-section"><div class="bi-heading"><div><span class="story-label">ECHO / HARDWARE PLAYGROUND</span><h2>Build It<span>.</span></h2></div><div><p>Every part has a purpose.</p><span>Pick up a component. Move it. Let it go.</span></div></div><div class="bi-toolbar"><div class="bi-modes" role="group" aria-label="Workbench mode"><button type="button" data-bi-mode="desk" aria-pressed="true">Desktop</button><button type="button" data-bi-mode="stack" aria-pressed="false">Stack</button></div><span>DRAG · THROW · EXPLORE</span><button type="button" class="bi-reset">Tidy up</button></div><div class="bi-table" role="group" aria-label="Interactive ECHO component workbench"><div class="bi-table-label" aria-hidden="true"><span>ECHO / ASSEMBLY MAT</span><span>FORM · SOUND · RESPONSE</span></div><div class="bi-parts"></div><span class="bi-table-bottom" aria-hidden="true">THE LITTLE THINGS INSIDE.</span></div><div class="bi-inspector" aria-live="polite"><span class="bi-part-no">ON THE BENCH</span><div><h3>Start with one part.</h3><p>Select a part to explore. Drag to rearrange, or press Enter, use the arrow keys, and release with Space.</p></div><span class="bi-inspector-hint">${PARTS.length} PARTS / ONE ECHO</span></div><p class="bi-concept-note">Component artwork supplied by the designer. This is an interactive concept study, not an engineering assembly specification.</p></section>`;}

export function mountBuildIt(section){
  const M=globalThis.Matter,table=section.querySelector('.bi-table'),stage=section.querySelector('.bi-parts');
  const controller=new AbortController(),opts={signal:controller.signal};
  let physics,disposed=false,visible=false,raf=0,last=0,accumulator=0,pointer=null,keyboard=null,stack=false,resizePending=false;
  const buttons=PARTS.map((part,i)=>{const b=document.createElement('button');b.type='button';b.className='bi-part'+(part.shape==='cloth'?' bi-cloth':'');b.dataset.part=part.id;b.setAttribute('aria-label',part.name+', draggable');b.setAttribute('aria-describedby','bi-keys');if(part.shape!=='cloth')b.innerHTML=partArtwork(part);stage.append(b);return b;});
  const clothCanvas=document.createElement('canvas');clothCanvas.className='bi-cloth-canvas';clothCanvas.setAttribute('aria-hidden','true');stage.append(clothCanvas);const drawCloth=sleeveRenderer(clothCanvas);
  const hint=section.querySelector('.bi-inspector p');hint.id='bi-keys';
  function inspect(i){const p=PARTS[i];section.querySelector('.bi-part-no').textContent=p.en;section.querySelector('.bi-inspector h3').textContent=p.name;hint.textContent=p.description;buttons.forEach((b,j)=>b.classList.toggle('selected',i===j));}
  function release(cancel=false){if(!physics)return;const item=physics.held;if(item){const el=buttons[physics.items.indexOf(item)];el.classList.remove('grabbed');el.style.zIndex=String(2000-Math.round(item.body.position.y));el.setAttribute('aria-pressed','false');}
    let velocity={x:0,y:0};
    if(pointer&&!cancel){const samples=pointer.samples,latest=samples.at(-1),earlier=samples.find(p=>latest.t-p.t<90)||samples[0];if(latest&&earlier&&performance.now()-latest.t<100){const dt=Math.max(16,latest.t-earlier.t);velocity={x:(latest.x-earlier.x)/dt*16.667,y:(latest.y-earlier.y)/dt*16.667};}}
    physics.release(velocity);pointer=null;keyboard=null;table.classList.remove('is-grabbing');
  }
  function point(e){const r=table.getBoundingClientRect();return {x:(e.clientX-r.left)*physics.width/r.width,y:(e.clientY-r.top)*physics.height/r.height,t:performance.now()};}
  function draw(){if(!physics)return;physics.items.forEach(({body:b,cloth,w,h},i)=>{const el=buttons[i];if(cloth){const {min,max}=cloth.bounds;el.style.width=(max.x-min.x)+'px';el.style.height=(max.y-min.y)+'px';el.style.transform=`translate(${min.x}px,${min.y}px)`;el.style.clipPath='none';clothCanvas.style.zIndex=physics.held?.body===b?'9999':String(2000-Math.round(b.position.y));el.style.zIndex=physics.held?.body===b?'10000':String(2001-Math.round(b.position.y));return;}el.style.width=w+'px';el.style.height=h+'px';el.style.transform=`translate(${b.position.x-w/2}px,${b.position.y-h/2}px) rotate(${b.angle}rad)`;el.style.zIndex=physics.held?.body===b?'10000':String(2000-Math.round(b.position.y));});drawCloth(physics.items.find(i=>i.cloth)?.cloth,physics.width,physics.height);}
  function resize(){resizePending=false;const r=table.getBoundingClientRect();if(r.width<1||r.height<1)return;const saved=physics?.snapshot();release(true);physics?.dispose();physics=createWorkbenchPhysics(M,r.width,r.height,saved,stack);draw();}
  function scheduleResize(){if(resizePending)return;resizePending=true;requestAnimationFrame(()=>{if(!disposed)resize();});}
  const ro=new ResizeObserver(scheduleResize);ro.observe(table);resize();
  function startPointerGrab(el, item, start) {
    physics.grab(item, start);
    el.classList.add('grabbed');
    el.style.zIndex='10000';
    el.setAttribute('aria-pressed','true');
    table.classList.add('is-grabbing');
  }
  buttons.forEach((el,i)=>{
    el.addEventListener('pointerdown',e=>{
      if(e.button!==0||pointer||!physics)return;
      e.preventDefault();
      el.classList.add('pointer-focused');
      release(true);
      inspect(i);
      const p=point(e),item=physics.items[i];
      pointer={id:e.pointerId,index:i,start:p,samples:[p]};
      el.setPointerCapture(e.pointerId);
      if(!item.cloth)startPointerGrab(el,item,p);
      el.focus({preventScroll:true});
    },opts);
    el.addEventListener('pointermove',e=>{
      if(pointer?.id!==e.pointerId)return;
      const p=point(e);
      // A press selects the sleeve. Only a deliberate drag wakes the mesh.
      if(!physics.held){
        if(Math.hypot(p.x-pointer.start.x,p.y-pointer.start.y)<=3)return;
        startPointerGrab(el,physics.items[i],pointer.start);
      }
      pointer.samples.push(p);
      pointer.samples=pointer.samples.filter(q=>p.t-q.t<110);
      physics.move(p);
    },opts);
    el.addEventListener('pointerup',e=>{if(pointer?.id!==e.pointerId)return;const p=point(e);pointer.samples.push(p);release(false);if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);},opts);
    el.addEventListener('pointercancel',()=>release(true),opts);
    el.addEventListener('lostpointercapture',()=>{if(pointer?.index===i)release(true);},opts);
    el.addEventListener('click',()=>inspect(i),opts);
    el.addEventListener('keydown',e=>{el.classList.remove('pointer-focused');if(!physics)return;if(e.key==='Enter'){e.preventDefault();release(true);inspect(i);physics.grab(physics.items[i],physics.items[i].body.position);keyboard=i;el.classList.add('grabbed');el.style.zIndex='10000';el.setAttribute('aria-pressed','true');}
      else if(keyboard===i&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();const target=physics.target,step=e.shiftKey?42:18;physics.move({x:target.x+(e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0),y:target.y+(e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0)});}
      else if(keyboard===i&&(e.key===' '||e.key==='Escape')){e.preventDefault();release(true);}},opts);
    el.addEventListener('blur',()=>{el.classList.remove('pointer-focused');if(keyboard===i)release(true);},opts);
  });
  section.querySelector('.bi-reset').addEventListener('click',()=>{release(true);physics.reset();draw();hint.textContent='Everything is back in place. Pick a part to begin again.';},opts);
  section.querySelectorAll('[data-bi-mode]').forEach(el=>el.addEventListener('click',()=>{release(true);stack=el.dataset.biMode==='stack';physics.setStack(stack);section.querySelectorAll('[data-bi-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));hint.textContent=stack?'Stack mode: lift a part and release it to explore gravity, contact and support.':'Desktop mode: slide or throw a part to explore friction and collisions.';},opts));
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible)release(true);last=0;accumulator=0;},{threshold:.02});observer.observe(table);
  function visibility(){if(document.hidden)release(true);last=0;accumulator=0;}document.addEventListener('visibilitychange',visibility,opts);window.addEventListener('blur',()=>release(true),opts);
  function frame(now){if(disposed)return;raf=requestAnimationFrame(frame);if(!visible||document.hidden||!physics){last=0;return;}const elapsed=last?Math.min(now-last,40):0;last=now;accumulator+=elapsed;while(accumulator>=1000/120){physics.step();accumulator-=1000/120;}draw();}raf=requestAnimationFrame(frame);
  return ()=>{disposed=true;release(true);cancelAnimationFrame(raf);ro.disconnect();observer.disconnect();controller.abort();physics?.dispose();stage.replaceChildren();};
}
