const icons={
 settings:'M10 2h4l.7 2.7 2.2 1.2 2.6-.7 2 3.5-2 2V13l2 2-2 3.5-2.6-.7-2.2 1.3L14 22h-4l-.7-2.9-2.2-1.3-2.6.7-2-3.5 2-2v-2.3l-2-2 2-3.5 2.6.7 2.2-1.2Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 share:'M3 10 21 3l-6 18-4-7-8-4ZM11 14 21 3',
 edit:'m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z M14 6l4 4M13 20h8',
 arrow:'m9 5 7 7-7 7',
 spark:'M11 4C10 10 9 11 3 12c6 1 7 2 8 8 1-6 2-7 8-8-6-1-7-2-8-8Z M19 2v5m-2.5-2.5h5'
};
const svg=k=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
function profile(board,data,api,saved){
 const name=data.nickname||'小健同学',goal=data.weekGoal||'本周目标：稳定训练，控制饮食';
 const today=new Date().toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'});
 const meals=data.meals?.filter(m=>m.date===today).length||0;
 const runs=data.training||[];
 const weight=data.weight??70;
 const rows=[
  ['sport','当前目标',data.plan||'减脂塑形 · 稳定训练','goal-scene.png'],
  ['weight','身体数据',weight+' kg · '+(saved?'体重已更新':'更新体重'),'goal-cover-motion.png'],
  ['training-history','训练记录',runs.length?runs[0].plan+' · '+runs[0].seconds+' 秒':'查看跟练与回放','goal-portrait.webp'],
  ['food-history','饮食管理','今日已记录 '+meals+' 餐','goal-camera-photo.jpg']
 ];
 const group=document.createElement('div');group.className='gp';
 group.innerHTML=`
 <div class="gp-photo"><img src="assets/goal-portrait.webp" alt="运动头像"></div>
 <button class="gp-edit" aria-label="编辑个人资料" data-app-action="edit-profile">${svg('edit')}</button>
 <div class="gp-tools"><button aria-label="个性设置" data-app-action="settings">${svg('settings')}</button><button aria-label="分享进度" data-app-action="share-profile">${svg('share')}</button></div>
 <div class="gp-name"><strong></strong><span>进行中</span></div><div class="gp-goal"></div>
 <div class="gp-stats"><div><b>12<span>天</span></b>连续训练</div><div><b>68%</b>完成率</div><div><b>−1.2<span>kg</span></b>体型变化</div></div>
 <div class="gp-tabs">${['概览','目标与数据','记录'].map((t,i)=>`<button data-app-action="profile-section" data-section="${i}">${t}</button>`).join('')}</div>
 <div class="gp-list"></div>`;
 group.querySelector('strong').textContent=name;
 group.querySelector('.gp-goal').textContent=goal;
 const list=group.querySelector('.gp-list');
 function section(index){
  group.querySelectorAll('.gp-tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  list.classList.remove('gp-history');list.replaceChildren();
  for(const [op,title,detail,photo] of [rows,rows.slice(0,2),rows.slice(2)][index]){
   const b=document.createElement('button');b.type='button';b.dataset.appAction=op;
   b.innerHTML=`<img src="assets/${photo}" alt=""><span><strong></strong><small></small></span>${svg('arrow')}`;
   b.querySelector('strong').textContent=title;b.querySelector('small').textContent=detail;
   list.append(b);
  }
  if(index===2)for(const run of runs){
   const b=document.createElement('button');b.type='button';b.dataset.appAction='run-'+run.id;
   b.textContent=run.date+' · '+run.plan+' · '+run.seconds+' 秒';
   list.append(b);
  }
  list.scrollTop=0;
 }
 section(0);
 board.replaceChildren(board.querySelector('[data-name="Status-bar"]'),group,board.querySelector('[data-name="底部导航"]'));
 if(!api)return;
 group.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.section){e.stopPropagation();section(+b.dataset.section);return}
  if(!['edit-profile','share-profile'].includes(b.dataset.appAction))return;
  e.stopPropagation();
  const edit=b.dataset.appAction==='edit-profile';
  const panel=document.createElement('div');panel.className='gp-panel';
  panel.innerHTML=`<form><strong>${edit?'编辑个人资料':'分享进度'}</strong>
   ${edit?'<label>昵称<input required maxlength="10" name="nickname"></label><label>本周目标<input required maxlength="24" name="goal"></label>':'<textarea readonly aria-label="分享内容"></textarea>'}
   <button type="submit">${edit?'保存':'复制进度'}</button><button type="button">关闭</button></form>`;
  const form=panel.querySelector('form');
  if(edit){form.elements.nickname.value=name;form.elements.goal.value=goal}
  else form.querySelector('textarea').value=name+' · GOAL\n连续训练 12 天，完成率 68%\n'+goal;
  const close=()=>{panel.remove();group.inert=false;board.querySelector('.goal-tabs').inert=false;board.querySelector('.go-float').inert=false;b.focus()};
  panel.querySelector('[type=button]').onclick=close;
  panel.onkeydown=e=>{if(e.key==='Escape')close()};
  form.onsubmit=async e=>{
   e.preventDefault();
   if(edit){
    data.nickname=form.elements.nickname.value.trim()||name;data.weekGoal=form.elements.goal.value.trim()||goal;
    api.persist();api.render();
   }else{
    const text=form.querySelector('textarea'),copy=form.querySelector('[type=submit]');
    try{await navigator.clipboard.writeText(text.value);copy.textContent='已复制'}catch{text.select();copy.textContent='已选中，请手动复制'}
   }
  };
  group.inert=true;board.querySelector('.goal-tabs').inert=true;board.querySelector('.go-float').inert=true;
  board.append(panel);form.querySelector('input,textarea').focus();
 });
}

function floatingAgent(board,data,api){
 const btn=document.createElement('button');
 btn.hidden=!!data.settings?.hideAgent;btn.className='go-float';btn.type='button';btn.dataset.appAction='agent';
 btn.ariaLabel='小 GO 助手，点击打开，拖动或用方向键移动';
 btn.innerHTML=svg('spark');board.append(btn);
 const toggle=document.createElement('button');
 toggle.type='button';toggle.textContent=btn.hidden?'显示小 GO':'隐藏小 GO';
 toggle.onclick=()=>{btn.hidden=!btn.hidden;toggle.textContent=btn.hidden?'显示小 GO':'隐藏小 GO'};
 api.section.querySelector('.studio-controls').append(toggle);
 let x,y,drag,moved=false;
 function place(a,b){
  x=Math.min(378,Math.max(8,a));y=Math.min(792,Math.max(42,b));
  btn.style.left=x+'px';btn.style.top=y+'px';
 }
 const check=board.querySelector('.gd-today button');
 const defaultX=check?244:364,defaultY=check?73:board.querySelector('.gd-details')?143:226;
 const pos=data.agentPosition;
 // Keep the daily action accessible when restoring a saved assistant position.
 if(check&&pos&&pos.x>250&&pos.y<122)place(defaultX,defaultY);
 else place(pos?.x??defaultX,pos?.y??defaultY);
 if(!api)return;
 const save=()=>{data.agentPosition={x,y};api.persist()};
 btn.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  moved=false;drag={id:e.pointerId,x,y,cx:e.clientX,cy:e.clientY,scale:board.getBoundingClientRect().width/430};
  btn.setPointerCapture(e.pointerId);
 };
 btn.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;
  const dx=e.clientX-drag.cx,dy=e.clientY-drag.cy;
  if(!moved&&Math.hypot(dx,dy)<5)return;
  moved=true;btn.classList.add('moving');place(drag.x+dx/drag.scale,drag.y+dy/drag.scale);
 };
 btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=e=>{
  if(e.pointerId!==drag?.id)return;
  drag=null;btn.classList.remove('moving');if(moved)save();
 };
 btn.addEventListener("touchend",e=>{
  if(e.cancelable&&!e.touches.length){e.preventDefault();if(!moved)btn.click()}
 },{passive:false});
 btn.onclick=e=>{if(moved&&e.detail){e.stopPropagation();e.preventDefault()}moved=false};
 btn.onkeydown=e=>{
  const delta={ArrowUp:[0,-10],ArrowDown:[0,10],ArrowLeft:[-10,0],ArrowRight:[10,0]}[e.key];
  if(!delta)return;
  e.preventDefault();e.stopPropagation();place(x+delta[0],y+delta[1]);save();
 };
}
export function prepareGoalBoard(board,id,data={},api){
 const isProfile=['156:15796','156:13687'].includes(id);
 const legacy=board.querySelectorAll('[data-name="可隐藏AI"],[data-name*="AI悬浮"],[data-name="AI入口 / 今日训练"]');
 legacy.forEach(el=>el.remove());
 if(isProfile)profile(board,data,api,id==='156:13687');
 if((isProfile||legacy.length||id==='156:14702')&&!['156:14787','156:14919','156:15050'].includes(id))floatingAgent(board,data,api);
}
