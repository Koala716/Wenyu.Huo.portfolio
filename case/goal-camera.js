const food='156:13083';
const sport=id=>id==='156:13165'||id==='156:13513';
export const switchesCamera=(a,b)=>a===food&&sport(b)||sport(a)&&b===food;
const photo='assets/goal-running.webp';
const timing={duration:440,easing:'cubic-bezier(.22,.74,.24,1)'};
const fade={duration:440,easing:'cubic-bezier(.4,0,.6,1)'};
function tray(board,leaving){
 const group=board.querySelector('[data-name="Camera-controls"]');
 if(!group)return;
 // Animate the frosted glass and its scale, leaving the common shutter aligned.
 for(const node of group.children){
  if(parseInt(node.dataset.nodeId?.split(':')[1])>=18118)break;
  const shown={translate:'0 0',opacity:1},hidden={translate:'0 226px',opacity:0};
  node.animate(leaving?[shown,hidden]:[hidden,shown],fade);
 }
}
export function cameraView(board,id,previous,last,markup,api,reduce){
 if(!sport(id)&&id!==food)return;
 const change=!reduce&&switchesCamera(last,id);
 if(change){
  const mode=board.querySelector('.goal-mode');
  mode.classList.add('cam-swap');
  mode.animate([{'--camera-offset':sport(id)?'80px':'0px'},{'--camera-offset':sport(id)?'0px':'80px'}],timing).onfinish=()=>mode.classList.remove('cam-swap');
 }
 if(id===food){
  const preload=new Image();preload.src=photo;
  if(change){
   const photoLayer=previous.querySelector('.run-photo');
   if(photoLayer){
    board.querySelector('[data-name="Status-bar"]').before(photoLayer);
    photoLayer.animate([{opacity:1},{opacity:0}],{...fade,fill:'forwards'}).onfinish=()=>photoLayer.remove();
   }
   const corners=board.querySelector('[data-name="Framing-corners"]');
   corners.animate([{transform:'translateY(22px) scaleY(1.26)'},{transform:'none'}],timing);
   tray(board,false);
  }
  return;
 }
 const template=document.createElement('template');
 template.innerHTML=markup;
 const icon=name=>template.content.querySelector('[data-name="'+name+'"]');
 const mode=board.querySelector('.goal-mode'),nav=board.querySelector('.goal-tabs');
 board.classList.add('run-camera');
 board.innerHTML='<img class="run-photo" alt="" src="'+photo+'"><div class="run-shade"></div>';
 const corners=icon('Framing-corners');
 board.append(icon('Status-bar'),corners,mode);
 function button(action,label,art,x,y,w){
  const b=document.createElement('button');
  b.type='button';b.className='run-control';b.ariaLabel=label;
  if(action)b.dataset.appAction=action;
  b.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+w+'px';
  if(art){const el=icon(art);el.style.cssText='position:absolute;inset:0;pointer-events:none';b.append(el)}
  board.append(b);return b;
 }
 button('sport','返回运动计划','Back',24,65,48);
 button('flash','切换闪光灯','Flash-off',358,65,48);
 const settings=button('settings','运动设置',null,191,65,48);
 settings.classList.add('run-settings');
 settings.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg>';
 const timer=document.createElement('div');
 timer.className='run-timer';
 timer.innerHTML=[3,10].map(n=>'<button type="button" data-app-action="count-'+n+'" aria-pressed="'+((n===10)===(id==='156:13513'))+'">'+n+' 秒</button>').join('');
 board.append(timer);
 const image=board.querySelector('.run-photo');
 const album=button(null,'从相册选择运动照片',null,50,749,50);
 album.classList.add('run-album');
 const picker=document.createElement('input');
 picker.type='file';picker.accept='image/*';picker.hidden=true;
 album.onclick=()=>picker.click();
 picker.onchange=()=>{
  if(!picker.files.length)return;
  const reader=new FileReader();reader.onload=()=>{image.src=reader.result;album.style.backgroundImage='url('+reader.result+')'};reader.readAsDataURL(picker.files[0]);
  api.note('已选择运动照片','照片仅在本机预览，不会上传。','点击快门开始跟练。');
 };
 button('start-training','开始跟练','Shutter',168,727,94);
 button('flip','翻转镜头','Switch-camera',330,749,50);
 board.insertAdjacentHTML('beforeend','<div class="run-labels"><span>相册</span><span>开始跟练</span><span>翻转</span></div><i class="run-home"></i>');
 board.append(nav);
 if(change){
  const layer=document.createElement('div');
  layer.className='run-outgoing';layer.inert=true;
  const group=previous.querySelector('[data-name="Camera-controls"]');
  for(const el of [...group.children])if(parseInt(el.dataset.nodeId?.split(':')[1])>=18118)el.remove();
  layer.append(group);board.append(layer);tray(layer,true);
  layer.animate([{opacity:1},{opacity:1}],fade).onfinish=()=>layer.remove();
  const meal=previous.querySelector('[data-name="Food-photo"]');
  if(meal){
   image.after(meal);
   meal.animate([{opacity:1},{opacity:0}],{...fade,fill:'forwards'}).onfinish=()=>meal.remove();
  }
  timer.animate([{opacity:0,translate:'0 15px'},{opacity:1,translate:'0 0'}],{...timing,delay:130,fill:'backwards'});
  corners.animate([{transform:'none'},{transform:'translateY(22px) scaleY(1.26)'}],timing);
 }
}
