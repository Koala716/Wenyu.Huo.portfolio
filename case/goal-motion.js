import {prepareGoalBoard} from './goal-profile.js?v=1214j';
// The exported frames contain both legacy and nested copies of the tab bar.
const tabs = [
 ['首页','home','M3 10.5 12 3l9 7.5V21H3Z M9 21v-8h6v8'],
 ['拍照记录','food-camera','M4 5.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2Z M8 5.5V3h8v2.5 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
 ['个人主页','profile','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M5 21v-2a7 7 0 0 1 14 0v2Z']
];
const cameraPages = new Set(['13083','13105','13391','16900','16956','16975','13451','17267']);
const profilePages = new Set(['15796','13687','17091','17106','17120','17136']);
const spring = 'cubic-bezier(.22,.78,.26,1)';
export function dressGoal(stage,id,from,animate,data,api,previous){
 const board=stage.firstElementChild;
 prepareGoalBoard(board,id,data,api);
 // Training exports use a nameless Frame with three text glyphs.
 const trainingBar=[...board.querySelectorAll('[data-name="Frame"]')].find(el=>el.textContent.trim()==='⌂◎♙');
 const legacy=trainingBar||board.querySelector('[data-name="底部导航"]');
 if(legacy){
  const page=id.split(':')[1];
  const slot=trainingBar||cameraPages.has(page)?1:profilePages.has(page)?2:0;
  const bar=document.createElement('nav');
  bar.className='goal-tabs';
  bar.ariaLabel='GOAL 底部导航';
  bar.dataset.slot=slot;
  bar.style.setProperty('--slot',slot);
  bar.innerHTML='<i aria-hidden="true"></i>'+tabs.map(([label,op,path],i)=>
   `<button type="button" data-app-action="${op}" aria-label="${label}" ${i===slot?'aria-current="page"':''}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="${path}"/></svg></button>`
  ).join('');
  // Modal screens retain the underlying dock visually, without hidden tab stops.
  bar.inert=['17634','14787','14919','15050','16975','17136'].includes(page);
  legacy.replaceWith(bar);
  if(animate && from!=null && from!==slot){
   const dx=(from-slot)*115;
   const pill=bar.firstElementChild;
   pill.animate([{translate:dx+'px 0'},{translate:'0 0'}],{duration:195,easing:'ease-out'});
  }
 }
 if(board.classList.contains('gd-guided')||api?.reducedMotion?.())return;
 const detail=board.querySelector('.gd-details'),prefs=board.querySelector('.gd-prefs');
 const reveal=(node,x=0,y=7,delay=0)=>node?.animate(
  [{opacity:0,translate:x+'px '+y+'px'},{opacity:1,translate:'0 0'}],
  {duration:175,delay,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'});
 if(prefs||detail){
  const before=previous?.querySelector('.gd-cats [aria-pressed=true]');
  const selected=detail?.querySelector('.gd-cats [aria-pressed=true]');
  if(!animate&&(!before||!selected||before.dataset.appAction===selected.dataset.appAction))return;
  if(prefs){
   reveal(prefs.querySelector('.gd-today'));
   prefs.querySelectorAll('section').forEach((el,j)=>reveal(el,0,8,j*18));
  }else{
   const direction=before?Math.sign(selected.dataset.appAction.slice(5)-before.dataset.appAction.slice(5)):0;
   reveal(detail.querySelector('.gd-summary'),direction*10,4);
   selected.querySelector('i').animate([{scale:'.93'},{scale:'1'}],{duration:155,easing:'ease-out'});
   detail.querySelectorAll('.gd-schedule,.gd-items,.gd-macros,.gd-main').forEach((el,j)=>reveal(el,direction*12,6,j*15));
  }
  return;
 }
 if(!animate)return;
 // Move the content in small, coordinated bands; leave phone chrome stationary.
 for(const node of board.children){
  if(node.style.opacity==='0'||node.matches('.go-float,.goal-tabs,[data-name*="Status"],[data-name*="手势条"],[data-name*="状态栏"]'))continue;
  const top=parseFloat(node.style.top)||0;
  const sheet=/浮层面板|弹窗|success-badge/.test(node.dataset.name||'');
  node.animate([{opacity:0,translate:sheet?'0 18px':'0 7px',scale:sheet?'.96':'1'},
   {translate:'0 -1px',scale:'1',offset:.78},{}],
   {duration:sheet?360:275,delay:Math.min(3,Math.floor(Math.max(top,0)/230))*24,easing:spring,fill:'backwards'});
 }
}
