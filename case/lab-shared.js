export const button=(action,label)=>`<button type="button" data-act="${action}">${label}</button>`;
export const range=(name,label,min,max,value,step=1)=>`<label class="lab-slider"><span>${label}</span><input type="range" data-field="${name}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
export const status=text=>`<p class="lab-status" role="status">${text}</p>`;
export const diagram=(inside,label)=>`<svg class="lab-vector" viewBox="0 0 420 200" role="img" aria-label="${label}">${inside}</svg>`;
export const num=(v,min,max)=>Math.max(min,Math.min(max,v));
export function setup(root){
 const abort=new AbortController(),timers=new Set();
 const find=sel=>root.querySelector(sel);
 const on=(el,event,fn)=>el?.addEventListener(event,fn,{signal:abort.signal});
 const act=(name,fn)=>on(find(`[data-act="${name}"]`),'click',fn);
 const field=name=>find(`[data-field="${name}"]`);
 const say=message=>{find('.lab-status').textContent=message};
 const later=(fn,ms)=>{const id=setTimeout(()=>{timers.delete(id);fn()},ms);timers.add(id);return id};
 const stop=()=>{for(const t of timers)clearTimeout(t);timers.clear()};
 return {find,on,act,field,say,later,stop,dispose(){abort.abort();stop()}};
}
export function dragArea(element,on,move){
 let active=null;
 on(element,'pointerdown',e=>{if(active!==null)return;active=e.pointerId;element.setPointerCapture(e.pointerId);move(e)});
 on(element,'pointermove',e=>{if(active===e.pointerId)move(e)});
 for(const type of ['pointercancel','pointerup','lostpointercapture'])on(element,type,e=>{if(e.pointerId===active)active=null});
}
