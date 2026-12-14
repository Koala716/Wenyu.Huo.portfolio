import {echoEnglish} from './echo-english.js?v=1214c';
import {historyMarkup,eventIcon} from './echo-history.js';
const pages={'33:207':'Home overview','33:54':'Sign in demo','33:83':'Discover a sensor','33:122':'Pair and name','33:166':'Open and close test','36:20':'Opening detected','36:61':'Test complete','33:269':'My devices','33:329':'Sensor controls','36:102':'Device offline','36:147':'Door open','36:258':'Monitoring paused','36:303':'Sensitivity','33:374':'Notifications','33:433':'Personal space','33:499':'SOS settings','33:552':'Silent SOS','36:192':'Hold to confirm','36:225':'Demo request recorded','33:585':'Event history','33:626':'Breathing guide','36:348':'Exhale rhythm'};
const controls=new Set(['33:329','36:102','36:147','36:258','36:303']);
const stamp=()=>new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'});
export function createEchoApp(){
 const data={devices:[{name:'Front door',location:'Entrance',open:false,online:true,monitor:true,sensitivity:60,volume:40},{name:'Bedroom window',location:'Bedroom',open:true,online:true,monitor:true,sensitivity:60,volume:40},{name:'Kitchen window',location:'Kitchen',open:false,online:false,monitor:false,sensitivity:60,volume:40}],events:[{time:'23:42',type:'Door / window',text:'Front door closed',device:'Front door'},{time:'23:40',type:'Door / window',text:'Bedroom window opened',device:'Bedroom window'},{time:'22:16',type:'Connection',text:'Kitchen sensor offline',device:'Kitchen window'}],hold:3,silent:true,speaker:false,sms:true,location:false,from:22,to:7};
 let selected=0,adding=false,draft={name:'New sensor',location:'Entrance'},filter='All devices',notificationFilter='All',breathing=false,pulse=0,holding=0,confirmed=false;
 const device=()=>data.devices[selected]||data.devices[0];
 const name=p=>pages[p]||'ECHO';
 const next=p=>({'33:207':'Open a sensor card, breathing guide or SOS.','33:83':'Connect the discovered ECHO Contact Sensor.','33:122':'Name the sensor and its location, then test it.','33:166':'Select Simulate opening to test the sensor.','36:20':'Simulate closing to complete the second test.','36:61':'Finish the test to begin monitoring.','33:269':'Select a sensor to control, or add a device.','33:329':'Adjust sensitivity and volume, or test the sensor.','33:499':'Choose the hold duration and save settings.','33:552':'Hold SOS to confirm. Release early to cancel.','33:585':'Filter by device to review your latest events.','36:102':'Reconnect the sensor or review event history.','36:147':'Simulate closing or adjust sensitivity.','36:258':'Toggle monitoring to resume.','36:303':'Fine-tune sensitivity or test opening and closing.','33:433':'Open SOS settings or event history.','36:225':'Check the request confirmation time in history.','33:122':'Enter a name and location, then test the sensor.','33:626':'Pause or finish the breathing guide.'})[p]||'Use the interface controls or go back.';
 function log(type,text,who=device().name){data.events.unshift({time:stamp(),type,text,device:who});data.events=data.events.slice(0,80)}
 function detailPage(){const d=device();return !d.online?'36:102':!d.monitor?'36:258':d.open?'36:147':'33:329'}
 function go(id,api,title,body){api.go(id);api.note(title||'Open '+name(id),body||'This interface shows the current device or task state.',next(id))}
 function bind(api,id,op,label){api.bind(api.one(id),op,label)}
 function button(api,label,op){const b=document.createElement('button');b.type='button';b.dataset.appAction=op;b.textContent=label;b.onclick=()=>action(op,api,b);api.section.querySelector('.studio-controls').append(b)}
 function history(api){api.stage.innerHTML=historyMarkup(data.events,filter,data.devices.map(d=>d.name));api.stage.firstElementChild.classList.add('app-artboard');}
 function paintSensitivity(api,value){
  const dial=api.stage.querySelector('[data-name="Circular sensitivity control"]');if(!dial)return;
  let ring=dial.querySelector('.app-live-ring');
  if(!ring){
   for(const name of ['Dial track','Sensitivity arc','Dial handle']){const node=dial.querySelector('[data-name="'+name+'"]');if(node)node.style.opacity='0'}
   ring=document.createElementNS('http://www.w3.org/2000/svg','svg');ring.setAttribute('viewBox','0 0 382 382');ring.classList.add('app-live-ring');ring.setAttribute('aria-hidden','true');
   ring.innerHTML='<circle cx="191" cy="177" r="137" fill="none" stroke="#d8d3e1" stroke-width="4"/><circle class="app-live-progress" cx="191" cy="177" r="137" fill="none" stroke="#30294f" stroke-width="4" stroke-linecap="round" transform="rotate(-90 191 177)"/><circle class="app-live-handle" r="8" fill="#30294f"/>';dial.append(ring);
  }
  const length=2*Math.PI*137,arc=ring.querySelector('.app-live-progress'),knob=ring.querySelector('.app-live-handle'),angle=value/100*Math.PI*2;
  arc.setAttribute('stroke-dasharray',length);arc.setAttribute('stroke-dashoffset',length*(1-value/100));knob.setAttribute('cx',191+137*Math.sin(angle));knob.setAttribute('cy',177-137*Math.cos(angle));
 }
 function decorate(page,api){
  if(page==='33:207'){
   const closed=data.devices.filter(d=>d.online&&!d.open).length,opened=data.devices.filter(d=>d.online&&d.open).length,online=data.devices.filter(d=>d.online).length;
   api.text('33:230',closed+' closed · '+opened+' open');api.text('33:231',online+' online / '+(data.devices.length-online)+' offline');
   api.text('33:238',data.devices[0].name);api.text('33:246',data.devices[1].name);
   api.text('33:241',data.devices[0].online?(data.devices[0].open?'Open':'Closed'):'Offline');
   api.text('33:249',data.devices[1].online?(data.devices[1].open?'Open':'Closed'):'Offline');
  }
  if(page==='33:269'){
   for(const p of api.stage.querySelectorAll('p'))if(p.textContent.includes('My home ·'))p.textContent='My home · '+data.devices.length+' devices';
   const original=api.one('33:293');const template=original?.cloneNode(true);
   for(const id of ['33:282','33:293','33:304'])api.one(id)?.remove();
   const list=document.createElement('div');list.style.cssText='position:absolute;left:24px;top:210px;width:382px;height:610px;overflow:auto;padding:1px 0 15px;display:flex;flex-direction:column;gap:18px';list.setAttribute('aria-label','Paired devices');
   data.devices.forEach((d,i)=>{if(!template)return;const card=template.cloneNode(true);card.removeAttribute('data-destination');card.removeAttribute('data-node-id');card.style.cssText+=';position:relative;left:0;top:0;flex:none;min-height:150px;width:382px';const text=[...card.querySelectorAll('p')];if(text[0])text[0].textContent=d.name;if(text[1])text[1].textContent=d.online?'Online · '+(d.open?'Open':'Closed'):'Offline · Status unknown';if(text[2])text[2].textContent=d.location;api.bind(card,'select-'+i,'View '+d.name);list.append(card)});api.stage.firstElementChild.append(list);
  }
  if(page==='33:374'){
   for(const [id,f] of [['33:389','All'],['33:391','Unread'],['33:393','Resolved']]){bind(api,id,'notifications-'+f,f+' notifications');const e=api.one(id);if(e)e.style.outline=notificationFilter===f?'2px solid #251b3b':'none'}
   for(const id of ['33:397','33:404','33:411'])api.one(id)?.remove();
   api.text('33:392','Unread '+data.events.filter(e=>!e.read).length);
   const list=document.createElement('div');
   list.className='echo-notifications';
   const rows=data.events.map((e,i)=>{
    if(notificationFilter!=='All' && (notificationFilter==='Resolved')!==!!e.read)return '';
    return `<button type="button" class="eh-row" data-app-action="event-${i}">
     ${eventIcon(e)}
     <span class="eh-detail"><strong>${api.escape(e.text)}</strong><span>${api.escape(e.device)}</span></span>
     <time>${api.escape(e.time)}</time>
    </button>`;
   }).join('');
   list.innerHTML=rows||'<div class="eh-empty">No notifications in this view.</div>';
   api.stage.firstElementChild.append(list);
  }
  if(page==='33:122'){
   api.input('33:151',{name:'device-name',label:'Device name',value:draft.name,width:'275px'});
   api.input('33:156',{name:'device-location',label:'Location',value:draft.location,width:'275px'});
  }
  if(page==='33:166'){bind(api,'33:202','open-test','Simulate opening');const finish=api.one('33:204');if(finish){finish.removeAttribute('role');finish.removeAttribute('tabindex');finish.style.opacity='.42';finish.style.pointerEvents='none';}}
  if(page==='36:20'){bind(api,'36:56','close-test','Simulate closing');const t=api.one('36:56')?.querySelector('p');if(t)t.textContent='Simulate closing';}
  if(page==='36:61')bind(api,'36:98','finish-pair','Finish and monitor');
  if(controls.has(page)){
   const d=device(),root=api.stage.firstElementChild;
   for(const el of root.querySelectorAll('p')){if(['Front door','Kitchen window','Bedroom window'].includes(el.textContent))el.textContent=d.name;}
   const toggle=api.stage.querySelector('[data-component="EchoToggle"]');api.bind(toggle,'monitor',d.monitor?'Pause monitoring':'Resume monitoring');
   toggle?.setAttribute('aria-pressed',String(d.monitor));
   const dial=api.stage.querySelector('[data-name="Circular sensitivity control"]');
   if(dial){
    dial.removeAttribute('role');dial.removeAttribute('tabindex');delete dial.dataset.destination;
    if(d.online&&d.monitor){
     const range=api.controlRange(dial,'sensitivity','Sensor sensitivity',0,100,d.sensitivity);range.classList.add('app-circular-range');
     api.dragRange(dial,range,true,{x:.5,y:177/382});paintSensitivity(api,d.sensitivity);
    }else{
     dial.setAttribute('aria-disabled','true');dial.style.cursor='default';
     for(const name of ['Sensitivity arc','Dial handle']){const decoration=dial.querySelector('[data-name="'+name+'"]');if(decoration)decoration.style.opacity='.2'}
    }
   }
   const label=[...api.stage.querySelectorAll('p')].find(p=>p.textContent==='60%'||p.textContent==='85%');if(label){label.dataset.live='sensitivity';label.textContent=d.sensitivity+'%'}
   // Replace the source slider artwork instead of placing a second slider over it.
   for(const node of root.children){const y=parseFloat(node.style.top);if(y>=770&&y<=800&&['Rectangle','Ellipse'].includes(node.dataset.name))node.style.display='none'}
   const volume=api.controlRange(root,'volume','Alert volume',0,100,d.volume);volume.classList.add('echo-volume-range');volume.style.cssText='position:absolute;left:24px;top:767px;bottom:auto;width:382px;height:32px;accent-color:#251b3b';volume.style.setProperty('--range-fill',d.volume+'%');
   const percent=[...root.querySelectorAll('p')].find(p=>p.textContent==='40%');if(percent){percent.dataset.live='volume';percent.textContent=d.volume+'%'}
   for(const e of root.querySelectorAll('[data-name]'))if(e.dataset.name.startsWith('From ')){api.bind(e,'from','Change monitoring start time');const t=e.querySelector('p');if(t)t.textContent='From '+data.from+':00'}
   button(api,d.online?'Disconnect sensor':'Reconnect sensor','connection');
   button(api,d.open?'Close '+d.name:'Open '+d.name,'hardware');
  }
  if(page==='33:499'){
   for(const [id,seconds]of [['33:522',1],['33:524',3],['33:526',10]]){bind(api,id,'hold-'+seconds,'Hold for '+seconds+' seconds');const el=api.one(id);if(el){el.style.outline=data.hold===seconds?'2px solid #251b3b':'none';el.setAttribute('aria-pressed',String(data.hold===seconds))}}
   for(const [i,toggle]of [...api.stage.querySelectorAll('[data-component="EchoToggle"]')].entries()){const setting=['silent','speaker','sms','location'][i];api.bind(toggle,'setting-'+setting,'Toggle '+setting);toggle.style.opacity=data[setting]?'1':'.4';toggle.setAttribute('aria-pressed',String(data[setting]))}
   bind(api,'33:550','save-settings','Save SOS settings');api.bindText('+ Add contact','add-contact');
  }
  if(page==='33:552'){
   for(const id of ['33:570','33:571','33:573','33:574']){const el=api.one(id);if(el){delete el.dataset.destination;el.removeAttribute('role');el.removeAttribute('tabindex');el.style.pointerEvents='none'}}
   const parent=api.one('33:564'),hold=document.createElement('button');hold.type='button';hold.className='app-hold-target';hold.dataset.hold='sos';hold.setAttribute('aria-label','Hold for '+data.hold+' seconds to confirm a demo request');parent.append(hold);
   api.text('33:567','Hold for '+data.hold+' seconds to confirm.');api.text('33:574','Hold for '+data.hold+' sec');
  }
  if(page==='36:225'){button(api,'View request history','events');}
  if(page==='33:585')history(api);
  if(page==='33:626'||page==='36:348'){
   const root=api.stage.firstElementChild;delete root.dataset.destination;root.removeAttribute('role');root.removeAttribute('tabindex');
   button(api,breathing?'Pause breathing':'Resume breathing','breath-toggle');
  }
  if(page==='33:54'){api.input('33:73',{name:'phone',label:'Demo phone number',value:'13800000000'});api.input('33:75',{name:'code',label:'Demo verification code',value:'123456'});api.bindText('Get code','get-code');}
 }
 function action(op,api){
  if(op==='history-back')return api.back();
  if(op.startsWith('select-')){selected=Number(op.slice(7));return go(detailPage(),api,'View '+device().name,'Controls, status and settings share the current session data.')}
  if(op.startsWith('notifications-')){notificationFilter=op.slice(14);api.render();return api.note('Filter notifications / '+notificationFilter,'Unread and resolved events are separated. Opening an event marks it as read.','Open a notification to view its device.')}
  if(op.startsWith('event-')){const e=data.events[Number(op.slice(6))];if(!e)return;e.read=true;const i=data.devices.findIndex(d=>d.name===e.device);api.persist();if(i>=0){selected=i;return go(detailPage(),api,'View associated sensor','Marked as read. Sensor status and history stay connected.')}return action('events',api)}

  if(op==='added-device'){selected=data.devices.length-1;return go(detailPage(),api,'View new sensor','The tested sensor is now in your device list.')}
  if(op==='open-test'){return go('36:20',api,'Opening detected','First test complete. Confirm closing next.')}
  if(op==='close-test')return go('36:61',api,'Closing detected','Both states are verified. Save to begin monitoring.');
  if(op==='finish-pair'){
   if(adding){let n=draft.name.trim()||'New sensor';const base=n;let i=2;while(data.devices.some(d=>d.name===n))n=base+' '+i++;data.devices.push({name:n,location:draft.location.trim()||'Home',open:false,online:true,monitor:true,sensitivity:60,volume:40});selected=data.devices.length-1;adding=false}
   else{device().open=false;device().online=true}
   log('Pairing','Open and close test completed');api.persist();return go('33:207',api,'Sensor test complete','Device list, overview and history are updated together.');
  }
  if(op==='hardware'){const d=device();d.open=!d.open;if(d.online)log('Door / window',d.open?'Door opened':'Door closed');api.persist();go(detailPage(),api,d.open?'Opening simulated':'Closing simulated',d.online?'Sensor status and overview updated. Event added to history.':'The sensor is offline. Its live state remains unknown.');return}
  if(op==='connection'){device().online=!device().online;log('Connection',device().online?'Device reconnected':'Device disconnected');api.persist();return go(detailPage(),api,device().online?'Connection restored':'Device disconnected',device().online?'Current state refreshed and reconnection recorded.':'Live door position is not inferred while offline.')}
  if(op==='monitor'){device().monitor=!device().monitor;log('Settings',device().monitor?'Monitoring enabled':'Monitoring paused');api.persist();return go(detailPage(),api,device().monitor?'Monitoring resumed':'Monitoring paused','Settings updated for this sensor. Change recorded.')}
  if(op==='from'){data.from=(data.from+1)%24;api.persist();api.render();return api.note('Start time / '+data.from+':00','Saved locally. End time remains tomorrow at '+data.to+':00。','Select again to adjust, or test the sensor.')}
  if(op.startsWith('hold-')){data.hold=+op.slice(5);api.render();return api.note('Hold duration / '+data.hold+' seconds','SOS uses this draft hold duration.','Save settings or open Test SOS.')}
  if(op.startsWith('setting-')){const setting=op.slice(8);data[setting]=!data[setting];api.render();return api.note('SOS preference changed',setting+' is '+(data[setting]?'On':'Off')+'。','Save settings to record this change.')}
  if(op==='save-settings'){api.persist();go('33:433',api,'SOS settings saved','Your hold duration and feedback preferences apply to the next demo request.');return}
  if(op==='events'){filter='All devices';return go('33:585',api,'View event history','Latest device, settings and SOS events appear first.')}
  if(op==='breath-toggle'){breathing=!breathing;api.cancel();api.render();api.note(breathing?'Breathing resumed':'Breathing paused','You can stop and return home at any time.',breathing?'Follow the rhythm or select pause.':'Select Resume breathing to continue.');if(breathing)tickBreath(api);return}
  if(op==='get-code')return api.note('Demo code ready','Use 123456. No text message is sent.','Select Sign in / Sign up to begin pairing.');
  if(op==='add-contact')return api.note('Demo contact ready','The contact demonstrates the SOS flow. Only a local event is created.','Save settings and test SOS.');
 }
 function navigate(dest,api){
  if(['33:329','36:147','36:102'].includes(dest)){selected=dest==='33:329'?0:dest==='36:147'?1:2;go(detailPage(),api,'View '+device().name,'This sensor uses the shared session data.');return true}
  if(dest==='33:83'){adding=true;draft={name:'New sensor',location:'Entrance'};go(dest,api,'Discovering devices','A device is added only after pairing and testing.');return true}
  if(dest==='33:166'){go(dest,api,'Begin sensor test','Verify both opening and closing events.');return true}
  if(dest==='33:585'){filter='All devices';go(dest,api,'View event history','Review the events created during this session.');return true}
  if(dest==='33:552'){confirmed=false;go(dest,api,'Open silent SOS','Not confirmed yet. Hold SOS for '+data.hold+' seconds.');return true}
  if(dest==='33:626'){pulse=0;go(dest,api,'Breathing started','Inhale for four seconds and exhale for six. Text and ring follow the rhythm.');breathing=true;tickBreath(api);return true}
  return false;
 }
 function tickBreath(api){if(!breathing)return;const phase=pulse++%10;const words=[...api.stage.querySelectorAll('p')];const heading=words.find(p=>/Breathe in|Breathe out|Inhale|Exhale|吸气|呼气/.test(p.textContent));if(heading)heading.textContent=(phase<4?'Breathe in · ':'Breathe out · ')+(phase<4?4-phase:10-phase);for(const e of api.stage.querySelectorAll('[data-name="Ellipse"]'))if(e.offsetWidth>120){e.style.transform='scale('+(phase<4?.78+phase*.07:1.06-(phase-4)*.0467)+')';e.style.transition=matchMedia('(prefers-reduced-motion:reduce)').matches?'none':'transform .9s linear'}api.delay(()=>tickBreath(api),1000)}
 function hold(e,api){
  const el=e.target.closest?.('[data-hold]');if(!el||confirmed)return;
  if(e.type==='keydown'&&![' ','Enter'].includes(e.key)||e.type==='keyup'&&![' ','Enter'].includes(e.key))return;
  if(e.type==='pointerdown'||e.type==='keydown'){if(e.repeat)return;if(e.type==='keydown')e.preventDefault();else el.setPointerCapture(e.pointerId);if(holding)return;holding=performance.now();el.classList.add("is-holding");api.note('Confirming request','Hold for '+data.hold+' seconds to record a local event.','Release early to cancel.');const tick=()=>{if(!holding)return;const p=Math.min(1,(performance.now()-holding)/(data.hold*1000));el.style.setProperty('--progress',p*360+'deg');if(p<1)api.delay(tick,30);else{holding=0;confirmed=true;log('SOS','Demo SOS confirmed','This browser');api.persist();go('36:225',api,'Demo request recorded','Recorded in history with its confirmation time.')}};tick()}
  else if(holding){holding=0;api.cancel();el.classList.remove('is-holding');el.style.setProperty('--progress','0deg');api.note('Request cancelled','Released early. No request was recorded.','Hold again or return home.')}
 }
 return {data,home:'33:207',name,next,welcome:['ECHO is ready','Interfaces use your Figma design. Devices, states and history share one session.','Open a sensor card or add a new device.'],scenarios:[['Night overview','33:207'],['Pair a device','33:83'],['SOS settings','33:499'],['Event history','33:585']],scenario(dest,api){if(!navigate(dest,api))go(dest,api)},decorate,action,navigate,hold,
  fallback(dest,api){go('33:207',api,'Back to overview','You are back at the overview. Explore sensors and records.')},
  edit(field,value,api,commit){if(field==='device-name'||field==='device-location'){draft[field==='device-name'?'name':'location']=value;api.note('Edit pairing details','Draft '+(field==='device-name'?'name':'location')+' / '+value+'。','Complete the sensor test to save.',commit);return}if(field==='history-device'){filter=value;api.render();api.note('Device filter / '+value,'Timeline updated for the selected device.','Choose another device or go back.');return}const d=device();d[field]=Number(value);if(field==='sensitivity')paintSensitivity(api,d[field]);if(field==='volume')api.stage.querySelector('[data-edit=volume]')?.style.setProperty('--range-fill',value+'%');const target=api.stage.querySelector('[data-live="'+field+'"]');if(target)target.textContent=value+'%';if(commit)api.persist();api.note(field==='sensitivity'?'Sensitivity / '+value+'%':'Volume / '+value+'%','Applied to this sensor. Values update as you adjust.','Fine-tune the setting or test the sensor.',commit)},
  leave(from,to){if(from!==to){holding=0;breathing=to==='33:626'}},
  pause(api){if(holding||breathing){
   const el=api.stage.querySelector('.app-hold-target');
   if(el){el.classList.remove('is-holding');el.style.removeProperty('--progress')}
   holding=0;breathing=false;api.cancel();api.note('Interaction paused','Breathing and hold timers pause when the page is hidden.','Resume or restart when you return.')}},
  restore(saved){if(saved&&Array.isArray(saved.devices)&&saved.devices.length>=3&&Array.isArray(saved.events)){Object.assign(data,saved);for(const event of data.events){event.type=echoEnglish(event.type);event.text=echoEnglish(event.text);event.device=echoEnglish(event.device)}}}
 };
}
