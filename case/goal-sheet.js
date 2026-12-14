// Keep the live artboard mounted: drafts, scroll offsets and selected tabs survive dismissal.
export function openGoalSheet(stage,markup,reduce){
 const board=stage.firstElementChild;
 if(stage.querySelector('.go-dialog'))return;
 const layer=document.createElement('div');
 layer.className='go-dialog';
 layer.setAttribute('role','dialog');
 layer.setAttribute('aria-modal','true');
 layer.ariaLabel='小 GO 助手';
 layer.innerHTML=markup;
 const sheet=layer.firstElementChild;
 sheet.classList.add('go-sheet');
 const shade=sheet.querySelector('[data-name="点击背景关闭"]');
 shade.replaceChildren();
 shade.ariaLabel='关闭助手';
 shade.tabIndex=-1;
 layer.prepend(shade);
 const actions={'156:14539':'reason-time','156:14540':'reason-equipment','156:14541':'reason-rest','156:14542':'preview','156:14543':'agent-time'};
 const close=sheet.querySelector('[data-node-id="156:14547"]');
 close.ariaLabel='关闭';
 for(const b of layer.querySelectorAll('button')){
  b.type='button';
  b.dataset.appAction=actions[b.dataset.nodeId]||'close-sheet';
 }
 board.inert=true;
 board.classList.add('go-underlay');
 stage.append(layer);
 close.focus({preventScroll:true});
 const opening=reduce?[]:[
  shade.animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'}),
  sheet.animate([{transform:'translateY(72%)'},{transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.85,.24,1)'})
 ];
 let closing=false;
 function dismiss(){
  if(closing)return;
  closing=true;
  function finish(){
   layer.remove();
   board.inert=false;
   board.classList.remove('go-underlay');
   if(board.isConnected)board.querySelector('.go-float')?.focus({preventScroll:true});
  }
  if(reduce){finish();return}
  const opacity=getComputedStyle(shade).opacity;
  const transform=getComputedStyle(sheet).transform;
  for(const motion of opening)motion.cancel();
  shade.animate([{opacity},{opacity:0}],{duration:230,fill:'forwards'});
  sheet.animate([{transform},{transform:'translateY(72%)'}],{duration:230,easing:'ease-in',fill:'forwards'}).finished.then(finish,finish);
 }
 layer.addEventListener('click',e=>{
  if(closing||e.target.closest('[data-app-action="close-sheet"]')){e.stopPropagation();dismiss()}
 });
 layer.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.stopPropagation();dismiss()}
  if(e.key==='Tab'){
   const first=sheet.querySelector('button');
   if(e.shiftKey&&e.target===first){e.preventDefault();close.focus()}
   else if(!e.shiftKey&&e.target===close){e.preventDefault();first.focus()}
  }
 });
}
