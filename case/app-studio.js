import {cameraView,switchesCamera} from './goal-camera.js?v=1214badge';
import {openGoalSheet} from './goal-sheet.js?v=1214j';
import {animateEcho,echoOrigin} from './echo-motion.js';
import {dressGoal} from './goal-motion.js?v=1214badge';
import {createEchoApp} from './app-echo.js?v=1214j';
import {createGoalApp} from './app-goal.js?v=1214badge';

const escapeText=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let designs;
function loadDesigns(){return designs??=Promise.all(['app-screens.json','app-routes.json'].map(path=>fetch(path).then(r=>{if(!r.ok)throw Error('design load');return r.json()}))).catch(e=>{designs=null;throw e})}
export function mountAppStudio(host,key){
 const section=document.createElement('section');section.id=key+'-app';section.className='app-studio '+key+'-studio';if(key==='goal')section.dataset.figmaVersion='snq6TQcdXaDJdQKtuUUh30';
 const echo=key==='echo';section.innerHTML=`<header class="studio-heading"><div><small>${echo?'ECHO':'GOAL'} / APP EXPERIENCE</small><h2>${echo?'ECHO':'GOAL'} App</h2></div><p>${echo?'操作界面，观察设备、计划与记录的联动。':'操作手机，观察计划、饮食与身体数据的联动。'}每一步的交互逻辑同步呈现在旁边。</p></header><div class="studio-layout"><div class="studio-device-column"><div class="studio-phone"><div class="studio-stage"><div class="studio-loading" role="status">正在载入 App…</div></div></div><div class="studio-phone-tools"><button type="button" data-tool="back">返回上一步</button><button type="button" data-tool="home">回到首页</button><button type="button" data-tool="zoom" aria-pressed="false">放大界面</button></div></div><aside class="studio-notes"><small>操作与反馈</small><div class="studio-live" role="status" aria-live="polite" aria-atomic="true"><span class="studio-page"></span><h3>正在准备界面</h3><p>首次载入需要读取页面素材。</p><div class="studio-next"></div></div><div class="studio-scenarios"><span>流程入口</span><div></div></div><div class="studio-controls"></div><details class="studio-journal"><summary>本次交互记录</summary><ol></ol></details><p class="studio-demo-note">${echo?'设备开合、蓝牙和求助消息采用本机模拟。':'AI 建议、食物识别与训练分析采用演示数据。'} 已确认的数据保存在当前浏览器。</p></aside></div>`;
 host.querySelector('#'+key+(echo?'-software':'-intro')).after(section);
 const stage=section.querySelector('.studio-stage'),abort=new AbortController(),signal=abort.signal;let active=true,model,screenMap,routeMap,current='',stack=[],journal=[],job=null,resources=[],lastRendered='';
 const one=(id)=>[...stage.querySelectorAll('[data-node-id]')].find(el=>el.dataset.nodeId===id);
 const text=(id,value)=>{const el=one(id);if(el)el.textContent=value};
 const findText=(t)=>[...stage.querySelectorAll('p')].find(el=>el.textContent.trim()===t);
 function fadeOut(layer,ms){
  layer.inert=true;
  layer.setAttribute('aria-hidden','true');
  layer.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>layer.remove(),()=>layer.remove());
 }
 function transitionNote(){
  const live=section.querySelector('.studio-live');
  live.querySelector('.note-exit')?.remove();
  const height=live.offsetHeight;
  live.getAnimations().forEach(a=>a.cancel());
  const old=document.createElement('div');
  old.className='note-exit';
  for(const el of live.children)old.append(el.cloneNode(true));
  live.append(old);
  fadeOut(old,155);
  return ()=>{
   const end=live.offsetHeight;
   if(height!==end)live.animate([{height:height+'px'},{height:end+'px'}],{duration:185,easing:'ease-out'});
  };
 }
 function transitionPage(previous){
  const layer=document.createElement('div');
  layer.className='goal-exit';
  layer.style.transform=stage.style.transform;
  layer.inert=true;
  layer.append(previous);
  stage.after(layer);
  const ready=[...stage.querySelectorAll('img')].filter(el=>!el.complete).map(el=>el.decode().catch(()=>{}));
  Promise.race([Promise.all(ready),new Promise(done=>setTimeout(done,180))]).then(()=>{
   if(layer.isConnected)fadeOut(layer,165);
  });
 }
 const note=(title,body,next,record=true)=>{
  const finish=!echo&&record&&!reducedMotion()?transitionNote():null;
  section.querySelector('.studio-page').textContent=model?.name(current)||'';
  section.querySelector('.studio-live h3').textContent=title;section.querySelector('.studio-live p').textContent=body;section.querySelector('.studio-next').textContent=next?'接下来 · '+next:'';
  finish?.();
  if(echo&&record&&!reducedMotion()){const live=section.querySelector('.studio-live');live.animate([{opacity:.65,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.15,.8,.2,1)'})}
  if(record){journal.unshift({title,body});journal=journal.slice(0,40);section.querySelector('.studio-journal ol').innerHTML=journal.map(e=>`<li><b>${escapeText(e.title)}</b><p>${escapeText(e.body)}</p></li>`).join('')}
 };
 function cancel(){clearTimeout(job);job=null}
 const api={reducedMotion,one,text,findText,stage,section,current:()=>current,note,cancel,
  delay(fn,ms){cancel();job=setTimeout(()=>{job=null;if(active)fn()},ms)},
  persist(){try{localStorage.setItem('lisa-interactive-'+key,JSON.stringify({version:1,data:model.data}))}catch{}},
  bind(el,op,label){if(!el)return;el.dataset.appAction=op;el.style.cursor='pointer';el.removeAttribute('href');if(el.tagName!=='BUTTON'){el.setAttribute('role','button');el.tabIndex=0}el.setAttribute('aria-label',label||el.textContent.trim()||model.name(current))},
  bindText(t,op,label){const el=findText(t);if(el)api.bind(el.closest('button')||el,op,label||t)},
  input(id,config){const old=one(id);if(!old)return null;const input=document.createElement('input');input.type=config.type||'text';input.className='app-input';input.style.cssText=old.style.cssText;input.dataset.edit=config.name;input.setAttribute('aria-label',config.label);for(const attr of ['min','max','step','value','inputMode'])if(config[attr]!==undefined)input[attr]=config[attr];input.style.pointerEvents='auto';input.style.border='0';input.style.background='transparent';input.style.minWidth='35px';input.style.width=config.width||old.style.width||'165px';if(config.type!=='range')input.style.height='32px';old.replaceWith(input);return input},
  dragRange(parent,input,circular=false,origin={x:.5,y:.5}){
   let pointer=null;
   const update=e=>{const r=parent.getBoundingClientRect();let fraction;if(circular){const angle=Math.atan2(e.clientX-(r.left+r.width*origin.x),(r.top+r.height*origin.y)-e.clientY);fraction=(angle/(2*Math.PI)+1)%1}else fraction=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));input.value=Number(input.min)+fraction*(Number(input.max)-Number(input.min));input.dispatchEvent(new Event('input',{bubbles:true}))};
   const down=e=>{if(e.target===input||e.button!==0)return;pointer=e.pointerId;parent.setPointerCapture(e.pointerId);update(e)};
   const move=e=>{if(e.pointerId===pointer)update(e)};
   const up=e=>{if(e.pointerId===pointer){pointer=null;input.dispatchEvent(new Event('change',{bubbles:true}))}};
   parent.style.touchAction='none';parent.style.cursor='grab';parent.addEventListener('pointerdown',down);parent.addEventListener('pointermove',move);parent.addEventListener('pointerup',up);parent.addEventListener('pointercancel',up);
   resources.push(()=>{parent.removeEventListener('pointerdown',down);parent.removeEventListener('pointermove',move);parent.removeEventListener('pointerup',up);parent.removeEventListener('pointercancel',up)});
  },
  controlRange(parent,name,label,min,max,value,step=1){const input=document.createElement('input');input.className='app-range';input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;input.dataset.edit=name;input.setAttribute('aria-label',label);parent.append(input);return input},
  go(id,{replace=false}={}){if(!active)return;if(!screenMap[id])return false;
   if(!echo&&id==='156:14528'&&current){
    openGoalSheet(stage,screenMap[id],reducedMotion());
    return true;
   }
   cancel();model.leave?.(current,id,api);if(current&&!replace&&current!==id&&!stage.querySelector('.gd-confirm'))stack.push(current);current=id;render();return true},
  back(){
   if(model.isSession?.(current)){stage.querySelector('[data-app-action]:has([data-name="Back"])')?.click();return}
   const shade=stage.querySelector('.go-dialog > [data-name="点击背景关闭"]');
   if(shade){shade.click();return}
   cancel();const id=stack.pop()||model.home;model.leave?.(current,id,api);current=id;render();note('返回'+model.name(id),'已确认的数据保留在本次 App 中。',model.next(id));},
  render,escape:escapeText,
  addCleanup(fn){resources.push(fn)},
  operation(op,el){return model.action(op,api,el)}
 };
 function reducedMotion(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-paused')||Boolean(model?.data?.settings?.reduced)}
 function render(){
  stage.parentElement.querySelector('.goal-exit')?.remove();
  const slot=stage.querySelector('.goal-tabs')?.dataset.slot;
  const previous=stage.firstElementChild,changed=lastRendered&&lastRendered!==current;

  const offsets=previous&&!echo?[...previous.querySelectorAll(".gd-scroll,.gd-deck,.gp-list")].filter(el=>el.scrollTop||el.scrollLeft).map(el=>[el,el.scrollLeft,el.scrollTop]):[];
  const origin=echo&&echoOrigin(previous);
  resources.forEach(f=>f());resources=[];const session=model.isSession?.(current),frame=session?'156:13165':model.baseFrame?.[current]||current;stage.innerHTML=screenMap[frame];section.querySelector('.studio-phone').scrollTop=0;
  stage.firstElementChild?.classList.add('app-artboard');
  const controls=section.querySelector('.studio-controls');controls.replaceChildren();
  for(const el of stage.querySelectorAll('button'))el.type='button';
  for(const el of stage.querySelectorAll('[data-node-id]')){
   const dest=routeMap[el.dataset.nodeId];if(dest){el.dataset.destination=dest;if(el.tagName!=='BUTTON'){el.setAttribute('role','button');el.tabIndex=0}el.setAttribute('aria-label',el.textContent.trim()||model.name(dest));}
  }
  model.decorate(frame,api);
  if(!echo){
   section.classList.toggle('quiet',reducedMotion());
   dressGoal(stage,frame,slot==null?null:Number(slot),changed&&frame===current&&!switchesCamera(lastRendered,current)&&!reducedMotion(),model.data,api,previous);
   model.mealDialog(current,api);
   cameraView(stage.firstElementChild,frame,previous,lastRendered,screenMap["156:13083"],api,reducedMotion());
   if(session)model.session(current,api);else if(stage.querySelector(".run-timer"))model.syncTimer(api);
  }
  for(const button of stage.querySelectorAll('button'))if(!button.dataset.appAction&&!button.dataset.destination&&!button.dataset.hold){button.disabled=true;button.tabIndex=-1}
  if(echo)section.querySelector('.studio-page').textContent=model.name(current);
  else if(previous&&changed&&!reducedMotion()&&!switchesCamera(lastRendered,current)&&!stage.querySelector('.gd-confirm')){
   transitionPage(previous);
   for(const [el,x,y] of offsets)el.scrollTo(x,y);
  }
  const reduced=reducedMotion();
  if(echo&&!reduced)animateEcho(stage.firstElementChild,previous,changed,origin);
  if(!echo)queueMicrotask(()=>{if(active)section.querySelector(".studio-page").textContent=model.name(current)});
  lastRendered=current;
 }
 stage.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button,[role=button]');if(!b||b.closest('.app-transition-old,.goal-tabs,.go-float,.gd-board,.gd-confirm')||b.dataset.hold||reducedMotion())return;
  const ripple=document.createElement('i');ripple.className='app-press-ripple';const rect=b.getBoundingClientRect();
  ripple.style.left=((e.clientX-rect.left)*b.offsetWidth/rect.width)+'px';ripple.style.top=((e.clientY-rect.top)*b.offsetHeight/rect.height)+'px';b.append(ripple);
  ripple.animate([{transform:'translate(-50%,-50%) scale(.1)',opacity:.4},{transform:'translate(-50%,-50%) scale(4)',opacity:0}],{duration:550,easing:'ease-out'}).finished.then(()=>ripple.remove()).catch(()=>ripple.remove());
 },{signal});
 stage.addEventListener('click',e=>{
  const el=e.target.closest('[data-app-action],[data-destination]');if(!el||el.disabled||el.matches('.goal-mode [aria-pressed=true]'))return;
  if(el.dataset.appAction){api.operation(el.dataset.appAction,el);return}
  const dest=el.dataset.destination,handled=model.navigate?.(dest,api,el);
  if(handled)return;if(screenMap[dest]){api.go(dest);note('打开'+model.name(dest),'点击后进入对应的设计状态页。',model.next(dest))}else model.fallback(dest,api,el);
 },{signal});
 stage.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='BUTTON')return;if(['Enter',' '].includes(e.key)){const target=e.target.closest('[data-app-action],[data-destination]');if(target){e.preventDefault();target.click()}}},{signal});
 for(const type of ['input','change'])stage.addEventListener(type,e=>{if(e.target.dataset.edit)model.edit(e.target.dataset.edit,e.target.value,api,type==='change')},{signal});
 for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture','keydown','keyup','focusout'])stage.addEventListener(type,e=>model.hold?.(e,api),{signal});
 section.querySelector('[data-tool=back]').onclick=()=>api.back();
 section.querySelector('[data-tool=home]').onclick=()=>{api.go(model.home);note('回到'+model.name(model.home),'本次确认的计划、设置和记录已经同步到首页。',model.next(model.home))};
 section.querySelector('[data-tool=zoom]').onclick=e=>{const large=section.classList.toggle('studio-enlarged');e.currentTarget.textContent=large?'恢复展示尺寸':'放大界面';e.currentTarget.setAttribute('aria-pressed',large);resize();note(large?'界面已放大':'恢复展示尺寸','调整显示尺寸后，当前 App 页面与数据继续保留。','继续操作手机里的控件。')};
 function resize(){const phone=section.querySelector('.studio-phone');stage.style.transform='scale('+phone.clientWidth/430+')'}
 const ro=new ResizeObserver(resize);ro.observe(section.querySelector('.studio-phone'));
 loadDesigns().then(([s,r])=>{if(!active)return;screenMap=s;routeMap=r;model=echo?createEchoApp():createGoalApp();try{const saved=JSON.parse(localStorage.getItem('lisa-interactive-'+key));if(saved?.version===1)model.restore?.(saved.data)}catch{}current=model.home;render();resize();const scenarios=section.querySelector('.studio-scenarios>div');for(const [label,dest]of model.scenarios){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{model.scenario(dest,api);};scenarios.append(b)}note(...model.welcome);
   const demo=new URLSearchParams(location.search).get('demo');
   if(demo===(echo?'sos':'assistant')||(!echo&&['camera','day','training'].includes(demo))){
    if(echo)model.navigate('33:552',api);
    else if(demo==='day')api.go(model.home);
    else if(demo==='training')model.navigate('156:13165',api);
    else if(demo==='camera')model.navigate('156:13083',api);
    else api.go('156:15796');
    requestAnimationFrame(()=>section.querySelector('.studio-phone').scrollIntoView({block:'center',behavior:'instant'}));
   }
  })
 .catch(()=>{if(active){stage.innerHTML='<div class="studio-loading">App 素材暂未载入，请重新进入项目。</div>';note('素材加载中断','请返回作品集，再进入当前项目重试。','重新进入项目。')}});
 section.addEventListener('app-open-screen',e=>{if(!model)return;const {id,title}=e.detail;if(model.navigate?.(id,api))return;if(api.go(id))note('体验'+title,'从界面导览进入当前任务，已确认的数据继续共享。',model.next(id));},{signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)model?.pause?.(api)},{signal});
 return ()=>{active=false;cancel();abort.abort();ro.disconnect();resources.forEach(f=>f());model?.dispose?.();section.remove()};
}
