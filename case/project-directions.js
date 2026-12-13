import {dressGoal} from './goal-motion.js';
import {historyMarkup} from './echo-history.js';
const screens={
 echo:[
  ['33:207','Night overview','Status and optional breathing'],
  ['33:329','Sensor controls','Monitoring, sensitivity and volume'],
  ['33:83','Add a device','Connect, open and close test'],
  ['33:552','Silent SOS','Hold to confirm or cancel'],
  ['33:585','Event history','A timeline for every sensor'],
  ['33:433','Personal space','SOS settings and preferences']
 ],
 goal:[
  ['156:14702','今日计划','运动与饮食总览'],
  ['156:14787','小 GO','补充条件再调整'],
  ['156:13165','运动准备','选择倒计时开始跟练'],
  ['156:13105','餐食识别','核对食物与份量'],
  ['156:15796','我的档案','更新体重与查看记录'],
  ['156:16975','重复核对','保存前再确认一次']
 ]
};
export function mountProjectDirection(host,key){
 const abort=new AbortController(),signal=abort.signal,observers=[],section=document.createElement('section');
 section.className='project-overview '+key+'-overview';
 section.innerHTML=`<header class="overview-heading"><div><span>${key==='echo'?'06 / INTERFACES & TASKS':'GOAL / 界面与任务'}</span><h2>${key==='echo'?'One night.<br>Every task, in place.':'计划、跟练、记录。'}</h2></div><p>${key==='echo'?'Select an interface to try its task.':'选择一张界面，从对应的任务开始操作。'}</p></header><div class="project-frame-deck" aria-label="${key==='echo'?'Choose an interface task':'选择 App 体验入口'}"></div>`;
 host.querySelector('#'+key+'-app').before(section);
 const deck=section.querySelector('.project-frame-deck');
 let active=true;
 fetch('app-screens.json').then(r=>r.json()).then(data=>{
  if(!active)return;
  for(const [index,[id,title,description]]of screens[key].entries()){
   const card=document.createElement('div');card.className='overview-scene';card.setAttribute('role','button');card.tabIndex=0;card.setAttribute('aria-label',(key==='echo'?'Explore ':'体验')+title);card.style.setProperty('--card-index',index);
   card.innerHTML=`<div class="overview-phone"><div class="overview-native studio-stage" aria-hidden="true" inert>${key==='echo'&&id==='33:585'?historyMarkup():data[id]}</div></div><div class="overview-caption"><b>${title}</b><span>${description}</span></div>`;
   deck.append(card);
   const stage=card.querySelector('.overview-native'),phone=card.querySelector('.overview-phone');
   if(key==='goal') dressGoal(stage,id,null,false);
   const observer=new ResizeObserver(()=>stage.style.transform='scale('+phone.clientWidth/430+')');observer.observe(phone);observers.push(observer);
   const enter=()=>{const target=host.querySelector('#'+key+'-app');target.dispatchEvent(new CustomEvent('app-open-screen',{detail:{id,title}}));host.scrollTo({top:host.scrollTop+target.getBoundingClientRect().top-host.getBoundingClientRect().top-72,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})};
   card.addEventListener('click',enter,{signal});card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}},{signal});
  }
 }).catch(()=>{if(active)section.remove()});
 return ()=>{active=false;abort.abort();observers.forEach(o=>o.disconnect());section.remove()};
}
