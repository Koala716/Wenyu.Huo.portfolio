import {setup} from './lab-shared.js';
import {echoDemos,echoSession} from './lab-echo.js';
import {goalDemos,goalSession} from './lab-goal.js';

const chapters={
 echo:[
  ['echo-review','A signal worth understanding.','Sensing & feedback','echo-desk.png','Speaker concept','Explore how the sensor, speaker and interface respond to a change.'],
  ['echo-review','What happens next.','Confirmation & reassurance','echo-scene.png','Night-time context','Revisit events, check the connection and choose your next action.']
 ],
 goal:[
  ['goal-workbench','课表里的训练','计划与动作','goal-scene.png','校园健身房场景','从临时调课到完成一组动作，跟随一张可以改期的训练票。'],
  ['goal-review','一次训练之后','记录与反馈','goal-20-11.png','GOAL 个人主页原型','餐食、体重与训练各有自己的记录方式，汇总到同一周里。']
 ]
};
export function mountLabs(host,key){
 const session=key==='echo'?echoSession():goalSession(),entries=key==='echo'?echoDemos:goalDemos;
 const chaptersForProject=chapters[key],sections=[],disposers=[],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-paused');
 function jump(section){host.scrollTo({top:host.scrollTop+section.getBoundingClientRect().top-host.getBoundingClientRect().top-65,behavior:reduced?'instant':'smooth'})}
 chaptersForProject.forEach(([anchor,title,subject,file,alt,summary],part)=>{
  const section=document.createElement('section');section.className='motion-chapter motion-'+key+' spread-'+part;section.id=key+(part?'-lab-followup':'-lab');
  section.innerHTML=`<div class="motion-wrap"><header class="motion-mast"><div><span class="motion-eyebrow">${key==='echo'?'ECHO / SIGNAL STUDIES':'GOAL / TRAINING LAB'} &nbsp; · &nbsp; ${subject}</span><h2>${title}</h2></div><p>${summary}</p></header><div class="motion-layout"><aside class="motion-index">${key==='echo'?'':`<figure class="motion-photo"><img src="assets/${file}" alt="${alt}" loading="lazy"></figure>`}<div class="motion-choices" role="group" aria-label="${subject}${key==='echo'?' studies':'演示'}"></div></aside><article class="motion-exhibit"><div class="lab-exhibit-caption"><span>${key==='echo'?'ECHO DEVICE SIMULATOR':'GOAL INTERACTION PROTOTYPE'}</span><span>${key==='echo'?'INTERACTIVE STUDY':'交互演示'}</span></div><div class="exhibit-body"></div></article></div><button type="button" class="motion-other">${chaptersForProject[1-part][2]} · ${key==='echo'?(part?'Previous studies':'Next studies'):(part?'返回上一组':'进入下一组')}</button></div>`;
  host.querySelector('#'+anchor).before(section);sections.push(section);
  let cleanup=()=>{};
  const controls=section.querySelector('.motion-choices'),out=section.querySelector('.exhibit-body');
  const group=entries.slice(part*4,part*4+4);
  function select(i){
   cleanup();const entry=group[i];
   [...controls.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
   out.innerHTML=`<div class="exhibit-note"><h3>${entry.title}</h3><p>${entry.copy}</p></div><div class="demo-instrument"></div>`;
   const instrument=out.querySelector('.demo-instrument'),kit=setup(instrument),extra=entry.mount(instrument,session,kit);
   cleanup=()=>{extra?.();kit.dispose()};
   if(!reduced)out.animate([{opacity:.35,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:330,easing:'cubic-bezier(.2,.75,.2,1)'});
  }
  group.forEach((entry,i)=>{const button=document.createElement('button');button.type='button';button.innerHTML=`<span>${entry.name}</span><i aria-hidden="true"></i>`;button.onclick=()=>select(i);controls.append(button)});
  section.querySelector('.motion-other').onclick=()=>jump(sections[1-part]);select(0);disposers.push(()=>cleanup());
  // A chapter can stay mounted while a session changes in the other chapter.
  section.refresh=()=>{const chosen=[...controls.children].findIndex(btn=>btn.getAttribute('aria-pressed')==='true');select(chosen)};
 });
 const observer=new IntersectionObserver(records=>records.forEach(record=>{if(record.isIntersecting){record.target.classList.add('arrived');observer.unobserve(record.target)}}),{root:host,threshold:.05});
 for(const element of host.querySelectorAll('.motion-mast,.research-cards article,.connection-flow article,.review-grid article,.goal-design-rules>*,.echo-system-grid article')){element.classList.add('motion-reveal');observer.observe(element)}
 // Refresh cross-chapter records when the visitor returns to their stage.
 let last=null;const watch=new IntersectionObserver(records=>{for(const r of records){if(r.isIntersecting&&last!==r.target){last=r.target;r.target.refresh()}}},{root:host,threshold:0});
 sections.forEach(s=>watch.observe(s));
 return ()=>{watch.disconnect();observer.disconnect();disposers.forEach(f=>f())};
}
