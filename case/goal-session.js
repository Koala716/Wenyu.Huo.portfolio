const route='assets/goal-route.webp';
const clock=s=>'00:'+String(Math.floor(s)).padStart(2,'0');
const button=(op,label,primary=false)=>`<button type="button" data-app-action="${op}" class="${primary?'primary':''}">${label}</button>`;

export function showSession(api,state){
 const board=api.stage.firstElementChild;
 const {page,paused,seconds,plan,notes,manual}=state;
 const live=paused||state.live,full=page==='156:13616',edit=page==='156:17474',saved=page==='156:17506';
 const back=live?(paused?'prepare':'pause-training'):full||saved||edit?'replay':'sport';
 const top=board.querySelector('[data-app-action="sport"]');
 top.dataset.appAction=back;top.ariaLabel=live&&!paused?'暂停训练':'返回';
 board.querySelectorAll('.goal-mode,.run-timer,.run-labels,.run-control:not(:has([data-name="Back"]))').forEach(el=>el.remove());
 const panel=document.createElement('div');panel.className='session-panel';board.append(panel);
 if(live){
  board.querySelector('.run-photo').src=state.photo;
  board.classList.toggle('goal-flip',state.flip);
  board.classList.toggle('goal-flash',state.flash);
  panel.innerHTML=`<div class="session-clock"></div><div class="session-count"></div>
   <div class="session-plan">${api.escape(plan)}</div>
   <div class="session-tools">${paused?button('agent-time','条件有变化 ↗'):button('cue','语音提示')}${manual&&!paused?button('rep','手动计次 ＋1'):''}</div>
   <div class="session-actions">${paused?button('resume-training','▶　继续训练',true):button('pause-training','Ⅱ　暂停',true)}${button('end-training','结束训练')}</div>`;
  return;
 }
 board.classList.add('session-summary');
 board.querySelector('[data-name="Framing-corners"]').remove();
 board.querySelector('.run-photo').src=route;
 panel.innerHTML=`<strong>${edit?'核对实际完成量':saved?'训练已保存':full?'完整回放':'本人训练回放'}</strong>
  <div class="route-image"><img src="${route}" alt="Run Route · 跑步路线静态样片"></div>
  <div class="session-details"><h3>${api.escape(plan)}</h3><span>跟练时长　${clock(seconds)}　·　${state.reps?state.reps+" 次　·　":""}静态样片</span></div>
  <div class="session-actions"></div>`;
 const actions=panel.querySelector('.session-actions');
 if(edit){
  panel.classList.add('session-edit');
  const form=document.createElement('div');form.className='session-fields';
  ['哑铃划船','俯身飞鸟','主观感受','不适反馈'].forEach((label,j)=>{
   const row=document.createElement('label');row.textContent=label;
   const input=document.createElement('input');input.maxLength=16;input.value=notes[j]||'';input.placeholder=j<2?'填写实际组数':'选填';
   input.oninput=()=>notes[j]=input.value;row.append(input);form.append(row);
  });
  panel.append(form);
  actions.innerHTML=button('replay','返回总结')+button('save-training','修正并保存',true);
 }else if(saved){
  actions.innerHTML=button('replay','查看本次回放')+button('home','回到今日计划',true);
  panel.insertAdjacentHTML('beforeend','<div class="session-more">'+button('agent','调整后续训练')+button('training-history','查看训练记录')+'</div>');
 }else{
  const slider=api.controlRange(panel,'replay','训练回放时间',0,seconds,state.position);
  const time=document.createElement('output');panel.append(time);
  slider.oninput=()=>time.textContent=clock(slider.value)+' / '+clock(seconds);
  slider.oninput();
  actions.innerHTML=button('edit-training','核对实际完成量')+button('save-training',state.savedRun?'更新训练记录':'保存训练记录',true);
  panel.insertAdjacentHTML('beforeend','<div class="session-more">'+(full?button('replay','返回训练总结'):button('full-replay','查看完整回放 ↗'))+'</div>');
  if(full)panel.classList.add('session-full');
 }
}
export function updateClock(api,phase,remaining,seconds,reps){
 const panel=api.stage.querySelector('.session-panel');
 if(!panel)return;
 panel.querySelector('.session-clock').textContent=(phase==='paused'?'已暂停':remaining?'准备倒计时':'跟练中')+'　'+clock(remaining||seconds);
 panel.querySelector('.session-count').textContent=phase==='paused'?'Ⅱ':remaining||'';
 const rep=panel.querySelector('[data-app-action="rep"]');
 if(rep){rep.disabled=phase!=='running';rep.textContent='计次 '+reps+'　＋1'}
}
