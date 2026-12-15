// A shared dashboard and detail layout for the GOAL prototype.
export const meals=[
 ['早餐','牛油果煎蛋吐司','07:30',420,['全麦吐司','鸡蛋','牛油果'],['2 片','1 个','半个'],[21,45,17]],
 ['午餐','香煎鸡胸糙米饭','12:00',580,['香煎鸡胸','糙米饭','西兰花'],['150 g','200 g','100 g'],[46,68,14]],
 ['晚餐','柠檬三文鱼沙拉','18:00',510,['三文鱼','小土豆','混合生菜'],['120 g','180 g','100 g'],[36,42,22]],
 ['加餐','莓果坚果酸奶','15:30',190,['原味酸奶','蓝莓','杏仁'],['120 g','50 g','10 g'],[10,19,8]]
];
export const plans=[
 ['热身','动态热身','18:30',5,['肩部环绕','髋关节绕环','原地踏步'],[], '无需器械'],
 ['无氧','上肢力量训练','18:35',20,['哑铃划船','俯身飞鸟','平板支撑'],['12 次 × 3 组','12 次 × 3 组','40 秒 × 3 组'],'哑铃 · 瑜伽垫'],
 ['有氧','轻松慢跑','18:55',10,['快走过渡','匀速慢跑','减速慢走'],[],'跑鞋'],
 ['拉伸','全身舒缓拉伸','19:05',5,['肩颈放松','胸背拉伸','腿部拉伸'],[],'瑜伽垫']
];
const cues=[
 ['双脚站稳，双肩缓慢向后绕圈。','双手扶髋，小幅度转动，左右交替。','自然摆臂，逐渐加快步频。'],
 ['髋部后移，手肘贴近身体向后拉。','保持背部平直，双臂向外展开。','手肘在肩部正下方，保持自然呼吸。'],
 ['从快走开始，让步频逐渐稳定。','保持能自然说话的节奏。','逐渐放慢速度，平稳呼吸。'],
 ['放松双肩，头部轻轻向两侧倾斜。','双臂向前伸展，感受上背部舒展。','左右换边，轻柔拉伸腿部。']
];
export function stages(total){
 const durations=({40:[5,20,10,5],30:[5,14,7,4],15:[3,6,4,2],10:[2,3,3,2]})[total]||[5,20,10,5];
 let clock=18*60+30;
 return plans.map(([cat,title,,min,items,amounts,gear],i)=>{
  const time=Math.floor(clock/60)+':'+String(clock%60).padStart(2,'0');
  min=durations[i];clock+=min;
  const edge=Math.floor(min*12);
  if(i!==1)amounts=[edge,60*min-2*edge,edge].map(n=>n%60?n+' 秒':n/60+' 分钟');
  else if(total<40)amounts=['12 次 × 2 组','12 次 × 2 组','30 秒 × 2 组'];
  let tips=cues[i];
  if(i===1&&total<=15){
   title='徒手力量训练';gear='无需器械';items=['靠墙俯卧撑','徒手深蹲','站姿提踵'];
   amounts=items.map(()=>min===3?'1 分钟':'2 分钟');
   tips=['双手扶墙，身体保持一条直线。','双脚站稳，髋部向后坐。','缓慢抬起脚跟，再平稳落下。'];
  }
  return [cat,title,time,min,items,amounts,gear,tips];
 });
}
const glyph=[2,0,1,3];
function schedule(rows,i){
 const row=rows[i];
 return '<div class="gd-schedule">'+row[4].map((item,j)=>'<details><summary><span>0'+(j+1)+'</span><b>'+item+'</b><small>'+row[5][j]+'</small><i></i></summary><div>'+row[7][j]+'</div></details>').join('')+'</div>';
}
const drawings=[
 '<g transform="rotate(-33 24 24)"><path d="M4 24h40" stroke-width="5"/><path d="M7 18v12m6-17v22m22-22v22m6-17v12" stroke-width="4.5"/></g>',
 '<circle cx="31" cy="8" r="3" fill="currentColor"/><path d="m11 21 5-7 10 2 5 9 9-2M26 16l-7 13 10 3-1 10M6 36h9l5-8M4 27h7"/>',
 '<path d="M4 37h40M7 32l14-16 12 15h8m-12-5 8-13"/><circle cx="38" cy="8" r="3" fill="currentColor"/>',
 '<circle cx="25" cy="10" r="3" fill="currentColor"/><path d="M24 18v13M6 20q18 12 36 0M24 32Q2 25 10 36q12 7 27 1 11-10-13-5l-7 4"/>',
 '<path d="M9 33Q3 24 14 15t19-5q10 4 6 18T20 39Z" fill="#fffdf4" stroke="#cf9548" stroke-width="1.6"/><circle cx="24" cy="23" r="8" fill="#ffb328" stroke="none"/>',
 '<path d="M9 23Q11 8 24 10t15 13" fill="#fff" stroke="none"/><path d="M6 22h36Q40 39 24 39T6 22" fill="#2f7554" stroke="none"/><path stroke="#b4e08a" d="m16 17 3-2m5 2 2-2m6 3 1 1"/><path stroke="#f0ae4d" d="M12 28h24"/>',
 '<path fill="#fb916a" stroke="none" d="M5 28Q22 11 34 22l9-7-1 22-8-6Q21 42 5 28Z"/><path stroke="#ffdfb9" d="m22 22-4 11m11-10-3 10"/><circle fill="#30372b" stroke="none" cx="13" cy="27" r="1.6"/>',
 '<path d="M24 17C4 7 5 35 18 40l6-1 6 1C43 36 44 7 24 17" fill="#e85c49" stroke="none"/><path d="M24 16Q23 5 36 6q-2 10-12 10" fill="#3c7e4c" stroke="none"/><path d="M16 21q-3 2-2 6" stroke="#fff1c9"/>'
];
drawings.push(
 '<path d="M11 37V21C1 11 18 5 24 8 39 5 46 16 37 21v16Z" fill="#f8d586" stroke="#bd743c"/><path d="M19 18h9m-7 8h9" stroke="#e7ad65"/>',
 '<path d="M24 7c-6 0-9 10-14 19C4 46 44 46 38 26 33 17 30 7 24 7Z" fill="#d7e87e" stroke="#529456"/><circle cx="24" cy="28" r="7" fill="#a95430" stroke="none"/>',
 '<path d="m15 31-7 7" stroke="#fff" stroke-width="6"/><path d="M12 29C13 8 34 3 39 16S31 36 17 35Z" fill="#dc8741" stroke="none"/><path d="m23 16 4 5m-9 0 4 5" stroke="#9f5327"/>',
 '<path d="M20 39 12 20l10 5 3-10 3 12 9-7-9 19Z" fill="#86b946" stroke="none"/><g fill="#347b4b" stroke="none"><circle cx="14" cy="19" r="8"/><circle cx="33" cy="19" r="9"/><circle cx="23" cy="13" r="9"/></g>',
 '<ellipse cx="24" cy="24" rx="17" ry="12" transform="rotate(-30 24 24)" fill="#edad60" stroke="none"/><path d="M14 24h1m7 6h1m7-13h1" stroke="#a36132"/>',
 '<path d="M24 38C0 32 4 10 17 16 21 0 36 10 33 20 53 16 41 36 24 38" fill="#69aa4a" stroke="none"/><path d="M25 35 24 19m-8 4 8 6 10-4" stroke="#cae891"/>',
 '<path d="M10 15h28l-5 24H15Z" fill="#fff" stroke="#86a3c8"/><path d="M9 14h30" stroke="#5985bd"/><path d="M19 28h10" stroke="#cc83b8"/>',
 '<g fill="#6261a1" stroke="#423f73" stroke-width="1.4"><circle cx="16" cy="27" r="9"/><circle cx="26" cy="16" r="9"/><circle cx="32" cy="30" r="9"/></g><path d="M14 24h1m8-11h1m6 14h1" stroke="#c9c7f0"/>',
 '<path d="M7 28Q5 12 17 7q16 21-2 29ZM24 33q0-16 15-19 8 18-9 26Z" fill="#b06b35" stroke="none"/><path d="M14 17l1 11m16 4 5-10" stroke="#efad6b"/>'
);
function art(i){return '<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">'+drawings[i]+'</svg>'}
const tones=['#dcf780','#d7e8fd','#fce1c9','#e5ddf9','#ffe8b5','#e2efc9','#ffe0d3','#fae0ed','#fff1d4','#eff6d8','#fff1db','#e7f5dc','#fff1d4','#e9f4d6','#e4effe','#edebff','#ffeed9'];
function badge(i){return '<i style="--badge:'+tones[i]+';background:var(--badge)">'+art(i)+'</i>'}
const sections=['运动计划','饮食计划'];
const head=n=>'<div class="gd-head"><strong>'+sections[n]+'</strong><button data-app-action="'+(n?'diet':'sport')+'">查看详情 <span>›</span></button></div>';
const stamp='<div class="gd-status"><b>9:41</b><svg width="76" height="16" viewBox="0 0 76 16" fill="none" stroke="currentColor" stroke-linecap="round"><path stroke-width="3" d="M2 12v-2m5 2V8m5 4V6m5 6V3"/><path stroke-width="2" d="M26 6q7-7 14 0m-11 3q4-4 8 0m-5 3h2"/><rect x="50" y="2" width="22" height="12" rx="3"/><rect x="52" y="4" width="18" height="8" rx="1" fill="currentColor"/><path d="M74 7v2"/></svg></div>';
function dayKey(offset){
 const d=new Date(Date.now()+8*3600000+offset*86400000);
 return [d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),d.getUTCDay()];
}
function week(data){
 const offset=(dayKey(0)[3]+6)%7;const dates=Array.from({length:7},(_,i)=>dayKey(i-offset));
 const [y,m,d,w]=dates[offset],key=[y,m,d].join('/');
 const done=data.checked===key||[...data.training,...data.meals].some(v=>v.date===key);
 return '<div class="gd-today"><div><small>'+m+' 月 '+d+' 日　星期'+'日一二三四五六'[w]+'</small><div>已坚持 <b>'+(150+(done?1:0))+'</b> 天</div></div><button data-app-action="daily-check" aria-pressed="'+done+'">'+(done?'✓ 已打卡':'＋ 今日打卡')+'</button></div><div class="gd-week">'+dates.map((v,i)=>'<div class="'+(i===offset?'today':i>offset?'future':'')+'">周'+'日一二三四五六'[v[3]]+'<b>'+v[2]+'</b><em>'+(i<offset||i===offset&&done?'✓':i===offset?'•':'')+'</em></div>').join('')+'</div>';
}
function meter(data,today,energy){
 const consumed=1500+data.meals.filter(m=>m.date===today).reduce((s,m)=>s+energy(m),0);
 const burnt=1850+data.training.filter(t=>t.date===today).reduce((s,t)=>s+Math.round(t.seconds/10),0);
 const gap=burnt-consumed,percent=Math.min(100,Math.abs(gap)/4);
 return '<div class="gd-meter"><div><small>今日摄入　/　kcal</small><strong>'+consumed.toLocaleString('en-US')+'</strong><small>已消耗 '+burnt.toLocaleString('en-US')+' kcal</small></div><div class="gd-ring"><svg viewBox="0 0 120 120"><path id="gdArc" d="M24 96 A51 51 0 1 1 96 96" pathLength="100" stroke="#e9ece4"/><path d="M24 96 A51 51 0 1 1 96 96" pathLength="100" stroke="'+(gap>=0?'#d6f76a':'#f17f56')+'" stroke-dasharray="'+percent+' 100"/></svg><b>'+Math.abs(gap)+'</b><small>热量'+(gap>=0?'缺口':'盈余')+'</small></div></div>';
}
function drag(el,horizontal){
 const key=horizontal?'scrollLeft':'scrollTop',axis=horizontal?'clientX':'clientY';
 let start,pos,moved=false,cross;
 const other=horizontal?'clientY':'clientX';
 el.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button)return;
  cross=e[other];
  start=e[axis];pos=el[key];moved=false;
 });
 el.addEventListener('pointermove',e=>{
  if(start==null||!e.buttons||Math.abs(start-e[axis])<5)return;
  if(!moved&&Math.abs(e[other]-cross)>Math.abs(e[axis]-start)){start=null;return}
  moved=true;el.setPointerCapture(e.pointerId);el.style.scrollSnapType='none';
  el[key]=pos+(start-e[axis])*el.offsetWidth/el.getBoundingClientRect().width;
  e.stopPropagation();
 });
 const end=()=>{start=null;el.style.scrollSnapType=''};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();moved=false}},true);
}
export function dayLayout(board,id,data,api,state,today,energy){
 const home=id==='156:14702',diet=id==='156:12994';
 const workout=stages(data.minutes);
 board.classList.add('gd-board');
 let html='';
 if(home){
  html=week(data)+meter(data,today,energy)+head(0)+'<div class="gd-deck">'+[0,1,2,3].map(i=>{const [cat,title,time,min]=workout[i];return '<button data-app-action="plan-'+i+'" style="--tone:'+tones[glyph[i]]+'">'+art(glyph[i])+'<span>'+time+'</span><b>'+cat+'</b><small>'+min+' 分钟　↗</small></button>'}).join('')+'</div>'+head(1)+'<div class="gd-list">'+meals.map(([cat,title,time,kcal],i)=>'<button data-app-action="menu-'+i+'">'+badge(i+4)+'<div><b>'+title+'</b><small>'+cat+'　·　'+time+'</small></div>'+(data.settings?.compact?'':'<strong>'+kcal+' <small>kcal</small></strong>')+'<span>›</span></button>').join('')+'</div>';
 }else{
  const rows=diet?meals:workout,i=diet?state.meal:state.plan;
  const [category,title,time,value,items,amounts,meta]=rows[i];
  html='<div class="gd-curve"></div><div class="gd-bar"><button data-app-action="home" aria-label="返回首页">‹</button>'+sections.map((t,j)=>'<button aria-pressed="'+(j===Number(diet))+'" data-app-action="'+(j?'diet':'sport')+'">'+t+'</button>').join('')+'</div><div class="gd-summary"><small>'+time+'　/　'+category+'</small><strong>'+api.escape(title)+'</strong><span>'+value+(diet?' kcal':' 分钟　·　'+meta)+'</span></div><div class="gd-cats">'+rows.map(([name],j)=>'<button data-app-action="'+(diet?'menu-':'plan-')+j+'" aria-pressed="'+(i===j)+'">'+badge(diet?j+4:glyph[j])+name+'</button>').join('')+'</div><div class="gd-head"><strong>'+(diet?'本餐搭配':'训练安排')+'</strong><button data-app-action="'+(diet?'food-history':'training-history')+'">历史记录 <span>›</span></button></div>';
  if(diet)html+='<div class="gd-items">'+items.map((item,j)=>'<div>'+badge([8,4,9,10,5,11,6,12,13,14,15,16][i*3+j])+'<b>'+item+'</b><small>'+amounts[j]+'</small></div>').join('')+'</div>';
  html+=diet?'<div class="gd-macros">'+['蛋白质','碳水','脂肪'].map((v,k)=>'<div>'+v+'<b>'+meta[k]+' g</b></div>').join('')+'</div>':schedule(workout,i);
  html+='<button class="gd-main" data-app-action="'+(diet?'log-menu':'train-plan')+'">'+(diet?'＋ 记录'+category:'开始跟练　→')+'</button>';
 }
 board.innerHTML=stamp+'<div class="gd-scroll '+(home?'':'gd-details')+'">'+html+'</div><div data-name="底部导航"></div><div data-name="可隐藏AI"></div><i class="gd-gesture"></i>';
 const scroll=board.querySelector('.gd-scroll'),deck=board.querySelector('.gd-deck');
 if(!home&&!diet)drag(scroll,false);
 if(deck){
  deck.scrollLeft=state.left??0;scroll.scrollTop=state.top;
  drag(deck,true);drag(scroll,false);
  api.addCleanup(()=>{state.left=deck.scrollLeft;state.top=scroll.scrollTop});
 }
}

// Keep the coach mark aligned to the same action rows used by the live plan.
export function planGuide(board,page,current,minutes,api){
 const applied=page==='156:15050',preview=page==='156:14919';
 const step=applied?3:preview?2:1;
 const row=stages(minutes)[1],old=stages(current)[1];
 const cta=(action,label)=>'<button type="button" data-app-action="'+action+'">'+label+'</button>';
 let title,body,actions;
 if(applied){
  title='新计划已生效';
  body='今天共 '+minutes+' 分钟。'+row[1]+'安排在 '+row[2]+'，共 '+row[3]+' 分钟。';
  actions=cta('train-plan','开始跟练')+cta('sport','完成引导');
 }else if(preview){
  title='预览调整后的训练';
  body='总时长 '+current+' → '+minutes+' 分钟，无氧 '+old[3]+' → '+row[3]+' 分钟。'+(minutes<=15?'本段采用徒手动作。':'请核对下方动作和组数。');
  actions=cta('apply-plan','确认修改')+cta('agent-time','重新选择');
 }else{
  title='今天能练多久？';
  body='当前计划共 '+current+' 分钟。选一个时长，先看看下方的无氧训练会怎么变。';
  actions=cta('preview-30','30 分钟')+cta('preview-15','15 分钟')+cta('preview-10','10 分钟');
 }
 board.classList.add('gd-guided');
 board.querySelector('[data-name="可隐藏AI"]').remove();
 const scroll=board.querySelector('.gd-scroll');
 scroll.inert=true;
 const overlay=document.createElement('div');
 overlay.className='gd-guide';
 overlay.setAttribute('role','dialog');
 overlay.setAttribute('aria-modal','true');
 overlay.setAttribute('aria-label',title);
 overlay.innerHTML='<button class="gd-shade" data-app-action="agent-close" tabindex="-1" aria-label="关闭引导"></button>'+
  '<div class="gd-spot" aria-hidden="true"></div><div class="gd-hint">'+
  '<div class="gd-count">GOAL AI　 /　 '+step+' · 3</div>'+
  '<button class="gd-exit" type="button" data-app-action="agent-close" aria-label="关闭">×</button>'+
  '<strong>'+title+'</strong><p>'+body+'</p><div class="gd-options">'+actions+'</div>'+
  (!applied?'<button class="gd-keep" data-app-action="keep-plan">保持原计划</button>':'')+
  '<span class="gd-pointer" aria-hidden="true"></span></div>';
 board.append(overlay);
 const target=scroll.querySelector('.gd-schedule');
 function place(){
  const b=board.getBoundingClientRect(),r=target.getBoundingClientRect(),scale=b.width/430;
  const spot=overlay.querySelector('.gd-spot');
  const top=(r.top-b.top)/scale-7;
  Object.assign(spot.style,{top:top+'px',left:((r.left-b.left)/scale-7)+'px',width:(r.width/scale+14)+'px',height:(r.height/scale+14)+'px'});
  overlay.querySelector('.gd-hint').style.bottom=(932-top+45)+'px';
 }
 place();
 const observer=new ResizeObserver(place);
 observer.observe(target);observer.observe(scroll.querySelector('.gd-summary'));
 api.addCleanup(()=>observer.disconnect());
 const focusable=overlay.querySelectorAll('button:not([tabindex="-1"])');
 focusable[1].focus({preventScroll:true});
 overlay.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();api.operation('agent-close')}
  if(e.key!=='Tab')return;
  const first=focusable[0],last=focusable[focusable.length-1];
  if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
 };
}

export function preferences(board,prefs,count){
 board.classList.add('gd-board');
 const toggle=(key,title,help)=>`<button role="switch" aria-checked="${!!prefs[key]}" data-app-action="pref-${key}"><span>${title}<small>${help}</small></span><i></i></button>`;
 board.innerHTML=stamp+`<div class="gd-scroll gd-prefs">
 <div class="gd-today"><button aria-label="返回" data-app-action="prefs-back">‹</button><b>个性设置</b><small>自动保存</small></div>
 <h4>01　运动跟练</h4><section>
 <div>准备倒计时<span>${[3,10].map(n=>`<button aria-pressed="${count===n}" data-app-action="pref-${n}">${n} 秒</button>`).join('')}</span></div>
 ${toggle('manual','手动计次','跟练时可自己点击记录次数')}
 ${toggle('recording','保留训练录像','仅保存偏好，演示不会录制视频')}</section>
 <h4>02　首页与饮食</h4><section>
 ${toggle('compact','隐藏餐食热量','首页只显示餐名和用餐时间')}
 ${toggle('hideAgent','隐藏小 GO','收起页面上的悬浮助手')}</section>
 <h4>03　显示与操作</h4><section>
 ${toggle('reduced','减弱动效','减少页面切换和跟练动画')}
 <button data-app-action="pref-reset">还原默认偏好<small>保留全部训练和饮食记录</small></button></section>
 <button class="gd-main" data-app-action="prefs-back">完成</button></div><i class="gd-gesture"></i>`;
}

export function mealHistory(board,records,selected,api,energy,mealText,nutrients){
 board.classList.add('gd-board');
 const back=selected?'food-history':'diet';
 const row=m=>`<button data-app-action="meal-record-${api.escape(m.id)}">${badge(m.kind==='croissant'?4:5)}<div><b>${api.escape(mealText(m))}</b><small>${api.escape(m.date+'　'+m.time)}</small></div><strong>${energy(m)} <small>kcal</small></strong><span>›</span></button>`;
 const header=`<div class="gd-history-head"><button aria-label="返回" data-app-action="${back}">‹</button>${selected?'餐食详情':'饮食历史'}</div>`;
 let body;
 if(selected){
  const m=selected,n=nutrients(m);
  body=`<section class="gd-record"><small>${api.escape(m.date+'　/　'+m.time)}</small>
   <h2>${api.escape(m.meal)}</h2>${badge(m.kind==='croissant'?4:5)}
   <strong>${energy(m)} kcal</strong><p>${api.escape(mealText(m).split(' · ').pop())}</p></section>
   <div class="gd-macros"><div>蛋白质<b>${n.protein} g</b></div><div>碳水<b>${n.carbs} g</b></div><div>脂肪<b>${n.fat} g</b></div></div>
   <button class="gd-main" data-app-action="latest-edit">编辑份量</button>
   <button class="gd-main gd-remove" data-app-action="record-delete">删除记录</button>`;
 }else{
  body=`<div class="gd-head"><strong>已记录 ${records.length} 餐</strong><button data-app-action="manual-food">＋ 补录饮食</button></div>
   <div class="gd-list">${records.map(row).join('')}</div>
   <button class="gd-main" data-app-action="record-meal">${records.length?'记录下一餐':'记录第一餐'}</button>`;
 }
 board.innerHTML=stamp+'<div class="gd-scroll gd-history">'+header+body+'</div><div data-name="底部导航"></div><i class="gd-gesture"></i>';
}
