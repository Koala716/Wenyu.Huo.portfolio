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
export function dressGoal(stage,id,from,animate,data,api){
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
   const pose=(x,w,h,y=0)=>({transform:`translate(${x}px,${y}px) scale(${w},${h})`});
   pill.animate([pose(dx,1,1),{...pose(dx*.96,.37,.86,5),offset:.24},
    {...pose(dx*.44,.56,.72,6),offset:.48},{...pose(0,.39,1.04,-4),offset:.7},
    {...pose(0,1.04,.96),offset:.9},pose(0,1,1)],{duration:510,easing:'ease-in-out'});
   const icons=bar.querySelectorAll('svg');
   icons[from].animate([{color:'#252a23'},{transform:'translateY(6px) scale(.66)'},{transform:'none'}],{duration:285});
   icons[slot].animate([{transform:'none',color:'#94968c'},{transform:'translateY(7px) scale(.58)',offset:.45,color:'#94968c'},
    {transform:'translateY(-6px) scale(1.12)',offset:.72},{transform:'none'}],{duration:510,easing:'ease-in-out'});
  }
 }
 if(!animate||board.classList.contains('gd-guided'))return;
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
