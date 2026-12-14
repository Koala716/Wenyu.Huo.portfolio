// A shared dashboard and detail layout for the GOAL prototype.
export const meals=[
 ['早餐','牛油果煎蛋吐司','07:30',420,['全麦吐司','鸡蛋','牛油果'],['2 片','1 个','半个'],[21,45,17]],
 ['午餐','香煎鸡胸糙米饭','12:00',580,['香煎鸡胸','糙米饭','西兰花'],['150 g','200 g','100 g'],[46,68,14]],
 ['晚餐','柠檬三文鱼沙拉','18:00',510,['三文鱼','小土豆','混合生菜'],['120 g','180 g','100 g'],[36,42,22]],
 ['加餐','莓果坚果酸奶','15:30',190,['原味酸奶','蓝莓','杏仁'],['120 g','50 g','10 g'],[10,19,8]]
];
export const plans=[
 ['上肢','上肢力量训练','18:30',40,['哑铃划船','俯身飞鸟','平板支撑'],['12 次 × 3 组','12 次 × 3 组','40 秒 × 3 组'],'哑铃 · 瑜伽垫'],
 ['跑步','户外轻松跑','07:00',25,['动态热身','轻松慢跑','慢走放松'],['5 分钟','15 分钟','5 分钟'],'跑鞋'],
 ['核心','核心稳定训练','16:00',18,['死虫式','交替抬腿','侧平板支撑'],['10 次 × 3 组','12 次 × 3 组','30 秒 × 3 组'],'瑜伽垫'],
 ['拉伸','睡前舒缓拉伸','21:30',10,['肩颈放松','猫牛式','婴儿式'],['3 分钟','4 分钟','3 分钟'],'瑜伽垫']
];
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
function badge(i){return '<i style="background:'+tones[i]+'">'+art(i)+'</i>'}
const sections=['运动计划','饮食计划'];
const head=n=>'<div class="gd-head"><strong>'+sections[n]+'</strong><button data-app-action="'+(n?'diet':'sport')+'">查看详情 <span>›</span></button></div>';
const stamp='<div class="gd-status"><b>9:41</b><svg width="76" height="16" viewBox="0 0 76 16" fill="none" stroke="currentColor" stroke-linecap="round"><path stroke-width="3" d="M2 12v-2m5 2V8m5 4V6m5 6V3"/><path stroke-width="2" d="M26 6q7-7 14 0m-11 3q4-4 8 0m-5 3h2"/><rect x="50" y="2" width="22" height="12" rx="3"/><rect x="52" y="4" width="18" height="8" rx="1" fill="currentColor"/><path d="M74 7v2"/></svg></div>';
function dayKey(offset){
 const d=new Date(Date.now()+8*3600000+offset*86400000);
 return [d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),d.getUTCDay()];
}
function week(data){
 const dates=Array.from({length:7},(_,i)=>dayKey(i-6));
 const [y,m,d,w]=dates[6],key=[y,m,d].join('/');
 const done=data.checked===key||[...data.training,...data.meals].some(v=>v.date===key);
 return '<div class="gd-today"><div><small>'+m+' 月 '+d+' 日　星期'+'日一二三四五六'[w]+'</small><div>已坚持 <b>'+(150+(done?1:0))+'</b> 天</div></div><button data-app-action="daily-check" aria-pressed="'+done+'">'+(done?'✓ 已打卡':'＋ 今日打卡')+'</button></div><div class="gd-week">'+dates.map((v,i)=>'<div>周'+'日一二三四五六'[v[3]]+'<b>'+v[2]+'</b><em>'+(i<6||done?'✓':'•')+'</em></div>').join('')+'</div>';
}
function meter(data,today,energy){
 const consumed=1500+data.meals.filter(m=>m.date===today).reduce((s,m)=>s+energy(m),0);
 const burnt=1850+data.training.filter(t=>t.date===today).reduce((s,t)=>s+Math.round(t.seconds/10),0);
 const gap=burnt-consumed,percent=Math.min(100,Math.abs(gap)/4);
 return '<div class="gd-meter"><div><small>今日摄入　/　kcal</small><strong>'+consumed.toLocaleString('en-US')+'</strong><small>已消耗 '+burnt.toLocaleString('en-US')+' kcal</small></div><div class="gd-ring"><svg viewBox="0 0 120 120"><path id="gdArc" d="M24 96 A51 51 0 1 1 96 96" pathLength="100" stroke="#e9ece4"/><path d="M24 96 A51 51 0 1 1 96 96" pathLength="100" stroke="'+(gap>=0?'#f5ae32':'#f17f56')+'" stroke-dasharray="'+percent+' 100"/></svg><b>'+Math.abs(gap)+'</b><small>热量'+(gap>=0?'缺口':'盈余')+'</small></div></div>';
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
 const workout=plans.map(row=>[...row]);
 workout[0][1]=data.plan;workout[0][3]=data.minutes;
 if(data.minutes===10)workout[0]=['徒手',data.plan,'19:10',10,['肩部环绕','徒手深蹲','站姿拉伸'],['2 分钟','5 分钟','3 分钟'],'无需器械'];
 else if(data.minutes<40)workout[0][5]=['12 次 × 2 组','12 次 × 2 组','30 秒 × 2 组'];
 board.classList.add('gd-board');
 let html='';
 if(home){
  html=week(data)+meter(data,today,energy)+head(0)+'<div class="gd-deck">'+[3,0,1,2].map(i=>{const [cat,title,time,min]=workout[i];return '<button data-app-action="plan-'+i+'" style="--tone:'+tones[i]+'">'+art(i)+'<span>'+time+'</span><b>'+api.escape(title)+'</b><small>'+min+' 分钟　↗</small></button>'}).join('')+'</div>'+head(1)+'<div class="gd-list">'+meals.map(([cat,title,time,kcal],i)=>'<button data-app-action="menu-'+i+'">'+badge(i+4)+'<div><b>'+title+'</b><small>'+cat+'　·　'+time+'</small></div><strong>'+kcal+' <small>kcal</small></strong><span>›</span></button>').join('')+'</div>';
 }else{
  const rows=diet?meals:workout,i=diet?state.meal:state.plan;
  const [category,title,time,value,items,amounts,meta]=rows[i];
  html='<div class="gd-curve"></div><div class="gd-bar"><button data-app-action="home" aria-label="返回首页">‹</button>'+sections.map((t,j)=>'<button aria-pressed="'+(j===Number(diet))+'" data-app-action="'+(j?'diet':'sport')+'">'+t+'</button>').join('')+'</div><div class="gd-summary"><small>'+time+'　/　'+category+'</small><strong>'+api.escape(title)+'</strong><span>'+value+(diet?' kcal':' 分钟　·　'+meta)+'</span></div><div class="gd-cats">'+rows.map(([name],j)=>'<button data-app-action="'+(diet?'menu-':'plan-')+j+'" aria-pressed="'+(i===j)+'">'+badge(j+(diet?4:0))+name+'</button>').join('')+'</div><div class="gd-head"><strong>'+(diet?'本餐搭配':'训练安排')+'</strong><button data-app-action="'+(diet?'food-history':'training-history')+'">历史记录 <span>›</span></button></div><div class="gd-items">'+items.map((item,j)=>'<div>'+badge(diet?[8,4,9,10,5,11,6,12,13,14,15,16][i*3+j]:[i,(i+2)%4,3][j])+'<b>'+item+'</b><small>'+amounts[j]+'</small></div>').join('')+'</div>';
  html+=diet?'<div class="gd-macros">'+['蛋白质','碳水','脂肪'].map((v,k)=>'<div>'+v+'<b>'+meta[k]+' g</b></div>').join('')+'</div>':'<button class="gd-prompt" data-app-action="agent">✦　让小 GO 调整主计划　↗</button>';
  html+='<button class="gd-main" data-app-action="'+(diet?'log-menu':'train-plan')+'">'+(diet?'＋ 记录'+category:'开始跟练　→')+'</button>';
 }
 board.innerHTML=stamp+'<div class="gd-scroll '+(home?'':'gd-details')+'">'+html+'</div><div data-name="底部导航"></div><div data-name="可隐藏AI"></div><i class="gd-gesture"></i>';
 const scroll=board.querySelector('.gd-scroll'),deck=board.querySelector('.gd-deck');
 if(deck){
  deck.scrollLeft=state.left??156;scroll.scrollTop=state.top;
  drag(deck,true);drag(scroll,false);
  api.addCleanup(()=>{state.left=deck.scrollLeft;state.top=scroll.scrollTop});
 }
}
