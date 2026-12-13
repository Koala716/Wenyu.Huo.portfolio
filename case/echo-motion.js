const ease='cubic-bezier(.2,.78,.22,1)';
const spring='cubic-bezier(.2,.86,.32,1.13)';
const navItem=board=>board?.querySelector('[data-name="Main navigation"] > [style*="background"]');
const monitor=board=>board?.querySelector('[data-app-action="monitor"]');

// Measure the pressed card before replacing the exported artboard.
export function echoOrigin(board){
 const el=board?.querySelector(':focus');
 if(!el||el.closest('[data-name="Main navigation"]'))return;
 const frame=board.getBoundingClientRect(),r=el.getBoundingClientRect();
 return [(r.x+r.width/2-frame.x)/frame.width,(r.y+r.height/2-frame.y)/frame.height];
}
export function animateEcho(board,old,changed,origin){
 const active=navItem(board),before=navItem(old);
 if(active&&before&&changed){
  const dx=([...before.parentNode.children].indexOf(before)-[...active.parentNode.children].indexOf(active))*90;
  active.animate([{translate:dx+'px 0',scale:'.88'},{translate:'0 0',scale:'1'}],{duration:365,easing:spring});
  active.firstElementChild?.animate([{opacity:0,scale:'.6'},{}],{duration:210,delay:110,fill:'backwards',easing:spring});
 }
 // Keep the sensor controls stationary while changing monitoring state.
 const both=monitor(board)&&monitor(old);
 for(const toggle of board.querySelectorAll('[data-component="EchoToggle"][aria-pressed]')){
  const from=old?.querySelector('[data-app-action="'+toggle.dataset.appAction+'"]');
  if(!from||from.ariaPressed===toggle.ariaPressed)continue;
  const on=toggle.ariaPressed==='true';
  toggle.animate([{backgroundColor:on?'#cccbd2':'#251b3b'},{}],{duration:240});
  toggle.animate([{transform:'translateX('+(on?-20:20)+'px)'},{transform:'translateX(0)'}],{pseudoElement:'::after',duration:310,easing:spring});
 }
 const dial=board.querySelector('[data-name="Circular sensitivity control"]');
 if(both){
  if(monitor(old).ariaPressed!==monitor(board).ariaPressed){
   dial?.animate([{scale:'.965',opacity:.58},{scale:'1',opacity:1}],{duration:380,easing:spring});
  }
  for(const e of board.children)if(['Closed','Open','Offline'].includes(e.dataset.name))
   e.animate([{scale:'.87',opacity:.4},{}],{duration:300,easing:spring});
  return;
 }
 if(!changed)return;
 const sheet=board.querySelector('[data-name="SOS / Bottom sheet"]');
 if(sheet){
  sheet.animate([{translate:'0 85px',opacity:.25},{}],{duration:410,easing:spring});
  return;
 }
 if(origin&&!active){
  board.style.transformOrigin=origin.map(x=>x*100+'%').join(' ');
  board.animate([{scale:'.94',opacity:.5},{}],{duration:310,easing:ease});
 }
 const cards=board.querySelectorAll(':scope > [data-name]:not([data-name="Rectangle"]):not([data-name="Main navigation"]):not([data-name="Ellipse"]), [data-app-action^="select-"], .eh-row, .app-native-list button');
 let index=0;
 for(const card of cards){
  if(card.offsetHeight<36)continue;
  card.animate([{opacity:0,translate:'0 13px',scale:'.96'},{}],{duration:340,delay:Math.min(index++,5)*34,fill:'backwards',easing:spring});
 }
 const arc=dial?.querySelector('.app-live-progress');
 if(arc){
  arc.animate([{strokeDashoffset:String(2*Math.PI*137)},{}],{duration:535,easing:ease});
  dial.querySelector('.app-live-handle')?.animate([{opacity:0},{}],{duration:140,delay:355,fill:'backwards'});
 }
}
