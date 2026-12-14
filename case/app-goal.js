import {dayLayout,plans,meals,stages,planGuide,preferences} from './goal-day.js?v=1214j';
const HOME='156:14702',SPORT='156:12876',DIET='156:12994',PROFILE='156:15796',FOOD='156:13105',EDIT='156:13391',FINAL='156:16956',CAMERA='156:13083',PREP='156:13165',TRAIN='156:13201',PAUSE='156:13233',REPLAY='156:13269';
const labels={
 '20:1201':'个性设置',[HOME]:'首页',[SPORT]:'运动计划',[DIET]:'饮食推荐',[PROFILE]:'个人主页',[CAMERA]:'饮食取景',[FOOD]:'识别结果',[EDIT]:'编辑餐食',[FINAL]:'核对餐食',
 [PREP]:'运动准备',[TRAIN]:'运动跟练',[PAUSE]:'训练暂停',[REPLAY]:'训练回放','156:13616':'完整回放','156:13351':'更新体重','156:13687':'体重已保存',
 '156:14528':'小 GO 对话','156:17634':'时间不足','156:14787':'补充可用时间','156:14919':'原位预览建议','156:15050':'计划更新完成','156:13755':'新运动计划',
 '156:16832':'记录一餐','156:16859':'从相册添加','156:16871':'手动添加食物','156:16900':'正在识别','156:16915':'识别失败','156:16944':'餐食草稿',
 '156:16975':'重复记录确认','156:13451':'饮食已记录','156:17267':'已撤销饮食','156:17091':'饮食历史','156:17106':'这餐的记录','156:17120':'修改历史记录',
 '156:17136':'删除确认','156:13513':'10 秒准备','156:13548':'语音跟练','156:13581':'全屏教练','156:17459':'提前结束','156:17474':'实际完成量','156:17506':'训练已保存'
};
const trainingPages=new Set([TRAIN,'156:13548','156:13581']);
const today=()=>new Date().toLocaleDateString('zh-CN',{timeZone:'Asia/Shanghai'});
const time=()=>new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'});
const aliases={'156:14479':'156:14528','156:14577':'156:14528','156:14626':'156:14528','156:13963':TRAIN,'156:17279':PREP,'156:17413':TRAIN,'156:17426':'156:14528','156:17397':PAUSE,'156:17235':'156:16871','156:14553':'156:14919','156:13338':HOME,'156:14699':PROFILE};
export function createGoalApp(){
 const data={weight:70,minutes:40,plan:'上肢力量训练',meals:[],training:[],previous:null,weights:[]};
 const day={plan:0,meal:0,top:0,left:null};let activePlan=null;
 let manualReps=0;let runNotes=[],agentOrigin=SPORT;
 let draftWeight=70,food={meal:meals[day.meal][0],chicken:1,rice:1,veg:0,kind:'croissant'},editRecord=null,source='camera',seconds=0,count=3,remaining=0,phase='ready',savedRun=null,replayPosition=0,coach='float',reason='时间不足',previewMinutes=30,duplicate=false,manual='鸡胸肉',manualGrams=150,foodFailed=false,photoChoice=0,voice=null,lastTick=performance.now();
 const name=id=>labels[id]||'GOAL';
 const next=id=>({
  [HOME]:'选择运动或饮食，或打开小 GO 和个人主页。',[SPORT]:'打开今日训练卡片开始准备，或找小 GO 调整。',[DIET]:'通过相机、相册或手动添加记录一餐。',
  [PROFILE]:'点击身体数据更新体重，或打开训练与饮食记录。',[PREP]:'选择 3 秒或 10 秒倒计时，点击开始跟练。',[FOOD]:'核对食物、份量与餐次，再确认记录。',
  [FINAL]:'确认后写入今日饮食，或返回修改。','156:14528':'选择时间、器械或不适条件，让小 GO 整理建议。','156:14787':'选择可用时间，或保留原计划。','156:14919':'先核对预览，再点击确认修改。',
  '156:13351':'滑动表盘，点击确认更新才会保存体重。','156:15050':'点击开始训练吧，或完成引导查看新计划。','156:13687':'个人主页已同步，或打开体重变化反馈。','156:16915':'重新拍照、保留草稿，或改用手动输入。','156:16900':'识别期间可取消并保留草稿。','156:13451':'查看历史核对份量，或撤销这次记录。','156:17091':'选择一餐进入详情，也可以继续添加。','156:17106':'编辑份量，或打开删除确认。','156:17120':'调整份量后保存修改，或取消编辑。','156:17136':'确认删除本机条目，或取消返回。','156:17506':'查看本次训练记录，或回到今日计划。','156:13233':'继续训练、提前结束，或用小 GO 调整剩余安排。','156:13269':'拖动回放时间，核对后保存本次训练。','156:13616':'查看各个时刻，再保存训练记录。','156:17474':'核对实际完成量后保存。','156:13513':'准备 10 秒后跟练，也可以切回 3 秒。','156:14528':'选择一个限制生成建议，确认后才更新计划。','156:16871':'输入食物和克重，点击核对结果。','156:16975':'查看已有记录，或确认确实是另一餐。'
 })[id]||'继续当前页面的操作，或返回上一页。';
 const go=(id,api,title,body)=>{api.go(id);api.note(title||'打开'+name(id),body||'界面按设计稿进入对应状态。',next(id))};
 function replaceField(api,contains,field,label,value){
  const p=[...api.stage.querySelectorAll('p')].find(p=>p.textContent.includes(contains));
  if(!p)return;
  const parent=p.parentElement;parent.replaceChildren();
  const text=document.createElement('label');text.className='app-form-label';text.textContent=label;
  const input=document.createElement('input');input.type='number';input.min='0';input.max='1000';input.step='10';input.value=value;input.dataset.edit=field;input.setAttribute('aria-label',label);input.className='app-native-control';input.style.width='110px';text.append(input);parent.append(text);
 }
 function showTrainingHistory(api){
  const list=api.stage.querySelector('.gp-list');
  api.stage.querySelector('[data-section="2"]').click();
  list.classList.add('gp-history');
  list.innerHTML=data.training.length?data.training.map(r=>'<button type="button" data-app-action="run-'+r.id+'"><b>'+api.escape(r.plan)+' · '+r.seconds+' 秒</b><small>'+api.escape((r.notes||[]).join(' · '))+'</small><small>'+api.escape(r.date)+' '+api.escape(r.time)+' · 查看回放</small></button>').join(''):'<p>还没有已保存的训练。完成跟练后，记录会出现在这里。</p>';
 }
 const bind=(api,id,op,label)=>api.bind(api.one(id),op,label);
 function bindText(api,text,op){for(const p of api.stage.querySelectorAll('p'))if(p.textContent.replace(/→/g,'').trim()===text.replace(/→/g,'').trim()){api.bind(p.closest('button')||p,op,text)}}
 function addToolbar(api,label,op){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>action(op,api,b);api.section.querySelector('.studio-controls').append(b)}
 function mealText(m){if(m.kind==='croissant')return m.meal+' · 可颂三明治 '+m.chicken+'份 / 冰咖啡 '+m.rice+'杯';return m.meal+' · 鸡胸肉 '+m.chicken+'g'+(m.rice?' / 米饭 '+m.rice+'g':'')+(m.veg?' / 西兰花 '+m.veg+'g':'')}
 function energy(m){if(m.kind==='croissant')return Math.round(650*m.chicken+130*m.rice);return Math.round(m.chicken*1.33+m.rice*1.16+m.veg*.34)}
 function nutrients(m){if(m.kind==='croissant')return {protein:Math.round(m.chicken*30+m.rice*5),carbs:Math.round(m.chicken*60+m.rice*18),fat:Math.round(m.chicken*30+m.rice*6)};return {protein:Math.round(m.chicken*.24+m.rice*.026+m.veg*.028),carbs:Math.round(m.rice*.256+m.veg*.05),fat:Math.round(m.chicken*.03+m.rice*.003)}}
 function refreshData(api){
  for(const p of api.stage.querySelectorAll('p')){
   if(/^体重[\d.]+kg/.test(p.textContent))p.textContent='体重'+data.weight+'kg / 点击更新体重';
   if(/^今天 \d+月\d+日/.test(p.textContent))p.textContent='今天 '+new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',timeZone:'Asia/Shanghai'});
   if(/^今日已记录\d+餐/.test(p.textContent))p.textContent='今日已记录'+data.meals.filter(m=>m.date===today()).length+'餐';
   if(p.textContent.includes('上肢力量训练')&&data.minutes!==40)p.textContent=p.textContent.replace('18:30–19:10',({10:'19:10–19:20',15:'19:05–19:20',30:'18:50–19:20'})[data.minutes]||'18:30–19:10').replace('上肢力量训练',data.plan);
  }
 }
 function decorate(page,api){
  if(['156:14787','156:14919','156:15050','156:17634'].includes(page)){
   const board=api.stage.firstElementChild;
   const minutes=page==='156:14919'?previewMinutes:data.minutes;
   dayLayout(board,SPORT,{...data,minutes},api,{...day,plan:1},today(),energy);
   planGuide(board,page,data.minutes,minutes,api);
   return;
  }
  if([HOME,SPORT,DIET].includes(page)){
   dayLayout(api.stage.firstElementChild,page,data,api,day,today(),energy);
   return;
  }
  refreshData(api);
  bindText(api,'设置','settings');
  if(page===PROFILE)for(const el of api.stage.querySelectorAll('p,button'))if(el.textContent.trim()==='个性设置')api.bind(el.closest('button')||el,'settings','打开个性设置');
  if(page==='20:1201'){preferences(api.stage.firstElementChild,data.settings||{},data.settings?.timer||3);return}
  if([FOOD,FINAL,'156:13451','156:16900','156:16975'].includes(page))api.stage.firstElementChild.classList.add('gd-blur');
  latestControls(page,api);
  const root=api.stage.firstElementChild;
  const bindLabels=items=>{for(const [label,op] of Object.entries(items))bindText(api,label,op)};
  if(page===PREP||page==='156:13513'||page===CAMERA){
   root.querySelector('[data-name="Mode-switch"]')?.remove();
   const modes=document.createElement('div');
   modes.className='goal-mode';
   modes.innerHTML=['运动','饮食'].map((title,i)=>'<button type="button" data-app-action="'+(i?'food-camera':'prepare')+'" aria-pressed="'+(i===Number(page===CAMERA))+'">'+title+'</button>').join('');
   root.append(modes);
   bindText(api,'‹','sport');
   for(const g of root.querySelectorAll('[data-destination]'))if(g.textContent==='3秒10秒'){
    delete g.dataset.destination;g.removeAttribute('role');g.removeAttribute('tabindex');
   }
  }
  if(trainingPages.has(page)){
   bindLabels({'‹':'pause-training','教练 ↗':'coach-full','退出全屏 ↙':'coach-float','◖ 教练语音指导中':'coach-float'});
  }
  if(page===PAUSE){
   for(const p of root.querySelectorAll('p'))if(p.textContent.startsWith('08:32'))p.textContent='已跟练 '+seconds+' 秒';
   bindText(api,'‹','prepare');
   for(const e of root.querySelectorAll('[data-destination]'))if(e.textContent.includes('中断也是训练'))api.bind(e,'resume-training','继续训练');
  }
  if(page===DIET)bindText(api,'＋ 记录饮食','record-meal');
  if(page==='156:16859')bindText(api,'取消','record-meal');
  if(page==='156:17267')bindLabels({'重新核对':'continue-draft','返回今日饮食':'diet'});
  if(page==='156:17506')bindLabels({'查看本次回放':'replay','调整后续训练':'agent','查看个人主页':'profile','回到今日计划':'home'});
  if(page==='156:17474'){
   bindLabels({'修正并保存':'save-training','返回训练总结':'replay'});
   const fields=[...root.querySelectorAll('p')].filter(p=>/^(哑铃划船|俯身飞鸟|主观感受|不适反馈) +/.test(p.textContent));
   fields.forEach((p,i)=>{
    const [label,value]=p.textContent.split(/ {2,}/);
    const input=document.createElement('input');
    input.className='goal-run-field';input.ariaLabel=label;input.maxLength=16;
    input.value=runNotes[i]??value;runNotes[i]=input.value;
    input.oninput=()=>{runNotes[i]=input.value};
    p.textContent=label+'  ';p.append(input);
   });
  }
  if(page==='156:13616'){
   bindLabels({'删除个人视频':'video-info','未录制说明':'video-info','标准动作 ›':'replay','▶  运动回放中 · 点击返回分析':'replay'});
   const label=api.findText('查看完整回放');if(label)label.textContent='返回训练总结';
  }
  if(page==='156:16915'){
   api.bind(root.querySelector('[data-name="交互 / 重新拍摄"]'),'food-camera','重新拍摄');
   api.bind(root.querySelector('[data-name="交互 / 手动添加"]'),'manual-food','手动添加');
  }
  if(page==='156:17106')api.bind(root.querySelector('[data-name="交互 / 编辑当天"]'),'latest-edit','编辑当天');
  if(page==='156:17091'){
   const list=root.querySelector('.goal-history-list');
   list.insertAdjacentHTML('beforeend','<button type="button" data-app-action="manual-food">＋ 补录饮食</button><button type="button" data-app-action="diet">返回今日饮食</button>');
  }
  if(page==='156:17459')bindLabels({'核对并保存':'save-training','修改实际完成量':'edit-training'});
  if(page==='156:13687'||page===PROFILE){
   bindLabels({'目标与数据':'weight','记录':'training-history','概览':'profile','个性设置':'settings','训练记录':'training-history','饮食管理':'food-history','身体数据':'weight','当前目标':'sport'});
  }
  if(page==='156:13755'){
   for(const b of root.querySelectorAll('button'))api.bind(b,b.textContent.includes('饮食')||b.ariaLabel==='饮食推荐'?'diet':b.textContent.includes('18:')?'prepare':b.dataset.name?.includes('AI')?'agent':'sport',b.textContent||b.dataset.name);
  }
  if(page==='156:14528'){
   bindText(api,'×','agent-close');
   api.bind(root.querySelector('[data-name="点击背景关闭"]'),'agent-close','关闭');
   bindLabels({'有 30 分钟':'preview-30','只有 15 分钟':'preview-15','再告诉小GO一点吧…':'agent-time','再告诉小GO你的想法…':'agent-time'});
  }else{
   for(const e of root.querySelectorAll('button'))if(e.textContent.trim()==='×')api.bind(e,'dismiss-ai','隐藏小 GO');
   for(const e of root.querySelectorAll('[data-name="打开AI"]'))api.bind(e,'agent','小 GO 对话');
  }
  if(['156:17091','156:17106'].includes(page)&&api.stage.firstElementChild?.dataset.figmaNode)return;
  if([FOOD,EDIT,'156:13451'].includes(page)){
   const values=[food.chicken,food.rice,food.veg];
   [...api.stage.querySelectorAll('p')].filter(p=>/^\d+g$/.test(p.textContent)).forEach((p,i)=>{if(i<3)p.textContent=values[i]+'g'});
   for(const p of api.stage.querySelectorAll('p')){
    if(/^预计 \d+ kcal$/.test(p.textContent)){p.dataset.live='kcal';p.textContent='预计 '+energy(food)+' kcal';}
    const macros=nutrients(food);
    for(const [prefix,key] of [['蛋白质 ','protein'],['碳水 ','carbs'],['脂肪 ','fat']])if(p.textContent.startsWith(prefix)&&p.textContent.endsWith('g')){p.dataset.macro=key;p.textContent=prefix+macros[key]+'g';}
   }
  }

  if([HOME,SPORT,PROFILE,DIET,'156:13687','156:13755'].includes(page)){
   if(data.minutes!==40)for(const p of api.stage.querySelectorAll('p'))if(p.textContent==='3组×12')p.textContent='2组×12';
   if(page===PROFILE){bindText(api,'记录','training-history');bindText(api,'训练记录','training-history');bindText(api,'概览','profile');bindText(api,'目标与数据','weight');}
  }
  if(page==='156:13351'){
   draftWeight=data.weight;const dial=api.one('156:13355');if(dial){const input=api.controlRange(dial,'weight','体重滑动表盘',25,150,draftWeight,.1);input.style.bottom='18px';api.dragRange(dial,input);}
   const value=api.findText('69.5');if(value){value.dataset.live='weight';value.textContent=data.weight.toFixed(1)}
   bindText(api,'确认更新','save-weight');bindText(api,'查看本周体重变化反馈','weight-history');
  }
  if(page==='156:14528'){
   bindText(api,'时间不多','reason-time');bindText(api,'器械有限','reason-equipment');bindText(api,'动作不舒服','reason-rest');
   bindText(api,'按这些条件，生成新方案 →','preview');
  }
  if(page===PREP||page==='156:13513'){
   bindText(api,'3秒','count-3');bindText(api,'10秒','count-10');bindText(api,'开始跟练','start-training');
   addToolbar(api,'演示识别不可用','manual-training');
  }
  if(trainingPages.has(page)){
   if(data.settings?.manual)root.insertAdjacentHTML('beforeend','<button class="gd-counter" data-app-action="rep">手动计次　＋1</button>');
   if(activePlan)for(const p of root.querySelectorAll('p')){
    if(p.textContent.startsWith('哑铃划船'))p.textContent=activePlan[1]+' · 分段跟练';
    if(p.textContent.startsWith('背部平直'))p.textContent='保持呼吸，按自己的节奏完成。';
   }
   for(const text of ['Ⅱ 暂停','暂停训练'])bindText(api,text,'pause-training');
   bindText(api,'结束训练','end-training');bindText(api,'打开画面','coach-float');bindText(api,'关掉画面，语音继续指导','coach-voice');
   if(phase!=='ready')drawTraining(api);
   let raf;
   const motion=now=>{if(phase==='running'){const t=seconds+Math.min(1,(now-lastTick)/1000);drawBody(api,t)}raf=requestAnimationFrame(motion)};
   if(!data.settings?.reduced&&!matchMedia('(prefers-reduced-motion:reduce)').matches){raf=requestAnimationFrame(motion);api.addCleanup(()=>cancelAnimationFrame(raf))}

   addToolbar(api,'浮窗教练','coach-float');addToolbar(api,'全屏教练','coach-full');addToolbar(api,'仅语音','coach-voice');
  }
  if(page===PAUSE){bindText(api,'继续训练','resume-training');bindText(api,'结束训练','end-training');bindText(api,'条件有变化','agent-time');}
  if(page===REPLAY||page==='156:13616'){
   const total=data.training.find(t=>t.id===savedRun)?.seconds??seconds;
   const duration=api.findText('时长')?.nextElementSibling;if(duration?.textContent==='18'){duration.textContent=String(total);const unit=duration.nextElementSibling;if(unit?.textContent==='分钟')unit.textContent='秒'}

   bindText(api,'查看完整回放',page===REPLAY?'full-replay':'replay');bindText(api,'保存训练记录','save-training');bindText(api,'核对实际完成量','edit-training');
   drawBody(api,replayPosition,true);
   const root=api.stage.firstElementChild;const input=api.controlRange(root,'replay','训练回放时间',0,Math.max(1,seconds),replayPosition,1);input.style.cssText='position:absolute;left:48px;top:475px;width:332px;accent-color:#b7de48;height:34px';
   for(const p of api.stage.querySelectorAll('p'))if(p.textContent==='18'&&p.style.fontSize==='28px')p.textContent=String(seconds);
   addToolbar(api,'查看训练记录','training-history');
  }
  if(page==='156:17506')addToolbar(api,'查看本次训练记录','training-history');
  if(page==='156:16832'){
   bindText(api,'打开相机','food-camera');bindText(api,'从相册选择','food-album');bindText(api,'手动搜索食物','manual-food');
  }
  if(page===CAMERA){addToolbar(api,'拍摄并识别','recognize');addToolbar(api,'试用模糊样片','food-fail');}
  if(page==='156:16859'){bindText(api,'使用这张照片','recognize');addToolbar(api,'确认样片并识别','recognize');}
  if(page==='156:16915'){bindText(api,'重新拍照','food-camera');bindText(api,'手动搜索添加','manual-food');bindText(api,'保留草稿','save-draft');addToolbar(api,'重试清晰样片','recognize');}
  if(page==='156:16944'){bindText(api,'继续记录','continue-draft');bindText(api,'返回饮食推荐','diet');}
  if(page===FOOD||page===EDIT){
   const ids=page===FOOD?['156:13121','156:13127','156:13133']:['156:13407','156:13413','156:13419'];
   for(const [i,key]of ['chicken','rice','veg'].entries()){
    const possible=api.one(ids[i])||[...api.stage.querySelectorAll('p')].filter(p=>/^\d+g$/.test(p.textContent))[i];
    if(possible)api.input(possible.dataset.nodeId,{name:key,label:['鸡胸肉份量','米饭份量','西兰花份量'][i],type:'number',min:0,max:1000,step:10,value:food[key],width:'75px'});
   }
   for(const p of api.stage.querySelectorAll('p'))if(p.textContent.startsWith('预计 ')){p.dataset.live='kcal';p.textContent='预计 '+energy(food)+' kcal'}
   for(const label of ['早餐','午餐','晚餐','加餐'])bindText(api,label,'meal-'+label);
   bindText(api,'重新拍摄','food-camera');bindText(api,'确认记录','food-final');bindText(api,'＋ 添加食物','manual-food');
  }
  if(page===FINAL){
   api.text('156:16965',food.meal+' · 鸡胸肉饭');api.text('156:16966',mealText(food));api.text('156:16969','约 '+energy(food)+' kcal · 示例估值');
   bindText(api,'确认记录','save-food');bindText(api,'返回核对','edit-food');bindText(api,'修改日期、餐次与份量','edit-food');
  }
  if(page==='156:16975'){
   bindText(api,'查看已有记录','food-history');bindText(api,'是，保留两条','save-second-food');bindText(api,'否，返回拍照','food-camera');
  }
  if(page==='156:13451'){bindText(api,'查看历史','food-history');bindText(api,'撤销这次记录','undo-food');bindText(api,'已记录 ✓','food-history');}
  if(page==='156:17091'){
   for(const p of api.stage.querySelectorAll('p'))if(p.textContent.startsWith('日期    '))p.textContent='日期 / 全部记录';
   const container=api.one('156:17098');if(container){container.classList.add('app-native-list');container.style.maxHeight='250px';container.style.overflow='auto';container.innerHTML=data.meals.length?data.meals.map(m=>'<button type="button" data-app-action="meal-record-'+m.id+'"><b>'+api.escape(m.date)+' · '+api.escape(m.meal)+'</b><small>'+api.escape(mealText(m))+' · '+energy(m)+' kcal</small></button>').join(''):'<p>还没有已保存的餐食。</p>';}
   const meal=data.meals[0];
   for(const p of api.stage.querySelectorAll('p')){if(p.textContent.includes('鸡胸肉饭')&&meal)p.textContent=mealText(meal);if(p.textContent.includes('520 kcal')&&meal)p.textContent='约 '+energy(meal)+' kcal'}
   bindText(api,'查看与修改记录','record-detail');bindText(api,'返回今日饮食','diet');bindText(api,'＋ 补录饮食','manual-food');
   if(!meal){addToolbar(api,'添加第一餐','food-camera');}
  }
  if(page==='156:17106'){
   const meal=data.meals.find(m=>m.id===editRecord)||data.meals[0];
   if(meal){for(const p of api.stage.querySelectorAll('p')){if(p.textContent.includes('鸡胸肉饭'))p.textContent=mealText(meal);if(p.textContent.includes('520 kcal'))p.textContent='约 '+energy(meal)+' kcal';}}
   bindText(api,'编辑份量与时间','record-edit');bindText(api,'删除记录','record-delete');bindText(api,'返回历史','food-history');
  }
  if(page==='156:17120'){
   replaceField(api,'鸡胸肉    ','chicken','鸡胸肉份量',food.chicken);
   replaceField(api,'米饭    ','rice','米饭份量',food.rice);
   addToolbar(api,'米饭改为 100g','rice-100');addToolbar(api,'米饭改为 150g','rice-150');
   bindText(api,'保存修改','save-edited-food');bindText(api,'取消','record-detail');
  }
  if(page==='156:17136'){bindText(api,'确认删除','confirm-delete-food');bindText(api,'取消','record-detail');}
  if(page==='156:16871'){
   root.querySelector('[data-name="内容 / DMANUAL"]')?.remove();
   root.insertAdjacentHTML('beforeend',`<div class="gd-manual"><strong>手动添加食物</strong>
    <label>食物名称<input type="search" value="鸡胸肉" aria-label="食物名称"></label>
    <label>份量（克）<input type="number" value="${manualGrams}" min="1" max="1000"></label>
    <label>餐次<select>${meals.map(([m],i)=>'<option '+(i===day.meal?'selected':'')+'>'+m+'</option>').join('')}</select></label>
    <p aria-live="polite"></p><button data-app-action="manual-next">核对结果</button><button data-app-action="record-meal">返回录入方式</button></div>`);
   const form=root.querySelector('.gd-manual'),[q,g]=form.querySelectorAll('input');
   const update=()=>{
    manual=q.value.trim();manualGrams=Number(g.value);
    const valid=manual==='鸡胸肉'&&g.value&&g.validity.valid;
    form.querySelector('p').textContent=valid?'鸡胸肉　·　约 '+Math.round(manualGrams*1.33)+' kcal':'示例库仅支持鸡胸肉，请填写 1 至 1000 克。';
    form.querySelector('button').disabled=!valid;
   };
   form.oninput=update;update();
  }
 }
 function latestControls(page,api){
  const root=api.stage.firstElementChild;
  const hit=(label,op,x,y,w,h)=>{const b=document.createElement('button');b.type='button';b.className='goal-live-hit';b.setAttribute('aria-label',label);b.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:30;background:transparent;border:0;border-radius:20px;padding:0`;api.bind(b,op,label);root.append(b);return b};
  const value=(text,x,y,w,h,size=17,bg='#f8f9f5')=>{const p=document.createElement('div');p.className='goal-live-value';p.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:12;background:${bg};font:${size}px/1.5 'Noto Sans SC',Arial,sans-serif;color:#242721;display:flex;align-items:center;justify-content:flex-end;padding:0 4px;box-sizing:border-box`;p.textContent=text;root.append(p)};
  if(page==='156:16832'){
   hit('打开相机','food-camera',24,566,382,68);
   hit('从相册选择','food-album',24,664,185,132);
   hit('手动搜索食物','manual-food',221,664,185,132);
   root.insertAdjacentHTML('beforeend','<button class="gd-entry-back" data-app-action="diet" aria-label="返回饮食计划">‹</button>');
  }
  if(page==='156:16859'){
   photoChoice=0;
   for(let i=0;i<6;i++){
    const pick=hit(['可颂三明治','猫','帆船','布丁','水母','小狗'][i],'pick-'+i,24+126*(i%3),505+126*Math.floor(i/3),120,120);
    pick.classList.add('gd-photo');pick.setAttribute('aria-pressed',String(!i));
   }
   const upload=hit('选择样片并识别','album-next',24,758,382,68);
   upload.style.background='#d6f76a';upload.style.color='#242721';upload.textContent='识别选中的样片';
   hit('取消','record-meal',24,839,382,56);
   for(const node of root.querySelectorAll('[data-name^="GOAL/Button"]')){
    const primary=node.dataset.name.endsWith('primary');
    const op=page==='156:16859'?(primary?'recognize':'record-meal'):(primary?'manual-next':'record-meal');
    api.bind(node,op,node.textContent.trim());
    if(page==='156:16871'&&!primary)node.querySelector('p').textContent='返回录入方式';
   }
   const date=api.findText('4月12日 / 午餐');if(date)date.textContent=today()+' / '+meals[day.meal][0];
  }
  if(page===CAMERA){
   hit('切换闪光灯','flash',359,65,54,54);hit('翻转镜头','flip',323,745,65,78);
   hit('拍照识别','recognize',168,728,94,94);hit('从相册添加','food-album',45,746,60,75);hit('返回饮食','diet',20,65,54,54);}
  if(page==='156:16900'){hit('取消识别，保留草稿','save-draft',24,769,382,57);hit('返回饮食','diet',20,65,54,54);}
  if(page===FOOD){
   hit('确认记录这一餐','food-final',24,736,318,58);hit('编辑食物与份量','latest-edit',325,510,81,47);hit('修改餐次','latest-edit',24,375,170,43);hit('返回拍照','food-camera',22,65,50,50);
   if(food.kind==='croissant'){
    value('约 '+energy(food)+' kcal',304,378,102,38,17);value(nutrients(food).protein+' g',34,461,100,35,21,'#e4e6e1');value(nutrients(food).carbs+' g',166,461,100,35,21,'#e4e6e1');value(nutrients(food).fat+' g',300,461,100,35,21,'#e4e6e1');
    value(food.chicken+' 份 · 配料可修改',266,545,140,28,12);value(food.rice+' 杯 · 甜度待核对',266,585,140,28,12);
   }
  }
  if(page===FINAL){
   if(food.kind!=='croissant'){
    root.insertAdjacentHTML('beforeend',`<div class="gd-manual"><strong>核对这餐记录</strong><p>${today()}　/　${food.meal}</p><p>鸡胸肉　${food.chicken} g</p><strong>约 ${energy(food)} kcal</strong><button data-app-action="save-food">确认记录</button><button data-app-action="manual-food">修改食物与份量</button></div>`);
    return;
   }
   hit('核对无误，确认记录','save-food',24,705,382,56);hit('再改一下食物与份量','latest-edit',24,770,382,56);hit('修改日期与餐次','latest-edit',25,386,381,64);hit('返回识别结果','continue-draft',22,65,50,50);
   value(today()+' · '+food.meal,38,391,322,29,15,'#e4e6e1');value(food.kind==='croissant'?food.chicken+' 份':'手动添加',320,461,80,29,13);value(food.kind==='croissant'?food.rice+' 杯':'已核对',320,503,80,29,13);value('约 '+energy(food)+' kcal',275,551,131,37,20);
   for(const [x,key]of [[35,'protein'],[166,'carbs'],[300,'fat']])value(nutrients(food)[key]+' g',x,622,97,24,14,'#e4e6e1');
  }
  if(page==='156:13451'){
   hit('返回今日饮食','diet',24,676,382,56);hit('查看饮食历史','food-history',24,741,382,57);hit('撤销该次记录','undo-food',103,803,225,35);
   value(today()+' · '+food.meal+' · '+time(),40,478,341,29,12,'#e4e6e1');value(food.kind==='croissant'?'可颂三明治 '+food.chicken+'份 + 冰咖啡 '+food.rice+'杯':mealText(food),40,506,341,30,16,'#e4e6e1');value('约 '+energy(food)+' kcal',232,534,160,30,17,'#e4e6e1');
  }
  if(page==='156:17091'){
   const list=document.createElement('div');list.className='goal-history-list';list.style.cssText='position:absolute;left:24px;top:155px;width:382px;height:645px;overflow:auto;z-index:20;border-radius:24px;background:#e4e6e1;padding:15px;box-sizing:border-box;color:#242721';
   list.innerHTML='<h3 style="font-size:21px;margin:5px 0 20px">已确认的饮食记录</h3>'+(data.meals.length?data.meals.map(m=>`<button type="button" data-app-action="meal-record-${m.id}" style="display:block;width:100%;padding:20px 14px;border:0;border-radius:18px;background:#f8f9f5;color:#242721;text-align:left;margin:12px 0;font-size:15px;line-height:1.7"><strong>${api.escape(m.date+' · '+m.meal)}</strong><br>${api.escape(mealText(m))}<br>${energy(m)} kcal</button>`).join(''):'<p>还没有已保存的餐食。</p>');root.append(list);
  }
  if(page==='156:17106'){
   const r=data.meals.find(m=>m.id===editRecord)||data.meals[0];if(r){const box=document.createElement('div');box.style.cssText='position:absolute;left:24px;top:172px;width:382px;min-height:405px;background:#f8f9f5;border-radius:24px;padding:28px;box-sizing:border-box;z-index:20;color:#242721;font-size:17px;line-height:2';box.innerHTML='<h3 style="font-size:24px">'+api.escape(r.meal)+'</h3><p>'+api.escape(r.date+' '+r.time)+'</p><p>'+api.escape(mealText(r))+'</p><strong>'+energy(r)+' kcal</strong>';root.append(box);hit('编辑份量','latest-edit',24,610,382,54).style.background='#d6f76a';const edit=root.lastElementChild;edit.textContent='编辑份量';const del=hit('删除记录','record-delete',24,680,382,54);del.textContent='删除记录';del.style.background='#e4e6e1';}
  }
  if(['156:16915','156:16859','156:16944'].includes(page)){
   if(page==='156:16859'){bindText(api,'选择照片并上传','recognize');addToolbar(api,'选择照片并识别','recognize')}
   if(page==='156:16915'){addToolbar(api,'重新拍照','food-camera');addToolbar(api,'手动添加','manual-food')}
  }

 }
 function editLatestFood(api){
  const original={...food};const root=api.stage.firstElementChild,backdrop=document.createElement('div');backdrop.className='goal-food-editor';backdrop.style.cssText='position:absolute;inset:0;z-index:50;background:#1116;display:flex;align-items:flex-end;color:#242721';
  const panel=document.createElement('form');panel.style.cssText='width:100%;padding:28px 24px 40px;border-radius:32px 32px 0 0;background:#f8f9f5;box-shadow:0 -10px 30px #0002;box-sizing:border-box';panel.innerHTML='<h3 style="font-size:23px;margin:0 0 10px">核对食物与份量</h3><p style="font-size:14px;margin:0 0 24px">修改保持为草稿，确认后再记录。</p>';
  const meal=document.createElement('select');meal.setAttribute('aria-label','餐次');meal.style.cssText='width:100%;padding:15px;border:1px solid #d8dcd3;border-radius:14px;background:#e4e6e1;color:#242721;font-size:17px;margin-bottom:20px';for(const m of ['早餐','午餐','晚餐','加餐']){const o=document.createElement('option');o.value=m;o.textContent=m;o.selected=food.meal===m;meal.append(o)}panel.append(meal);
  const fields=food.kind==='croissant'?[['chicken','可颂三明治份数',.5,5,.5],['rice','冰咖啡杯数',0,5,.5]]:[['chicken','鸡胸肉克重',0,1000,10]];
  for(const [key,label,min,max,step]of fields){const l=document.createElement('label');l.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:20px;font-size:16px;margin:16px 0';l.textContent=label;const input=document.createElement('input');input.type='number';input.min=min;input.max=max;input.step=step;input.value=food[key];input.setAttribute('aria-label',label);input.dataset.portion=key;input.style.cssText='width:95px;padding:14px;background:#e4e6e1;border:0;border-radius:13px;color:#242721;font-size:20px';l.append(input);panel.append(l)}
  const out=document.createElement('p');out.style.cssText='font-size:20px;margin:20px 0';out.textContent='当前估算 '+energy(food)+' kcal';panel.append(out);
  const update=()=>{food.meal=meal.value;for(const input of panel.querySelectorAll('[data-portion]'))food[input.dataset.portion]=Math.max(Number(input.min),Math.min(Number(input.max),Number(input.value)||0));out.textContent='当前估算 '+energy(food)+' kcal';api.note('餐食草稿已修改',mealText(food)+'，尚未保存。','点击完成核对，再确认记录。',false)};
  panel.addEventListener('input',update);panel.addEventListener('change',update);
  const done=document.createElement('button');done.type='submit';done.textContent='完成核对';done.style.cssText='width:100%;padding:17px;border:0;border-radius:28px;background:#d6f76a;font-size:17px;color:#242721;margin:12px 0';panel.append(done);
  const cancel=document.createElement('button');cancel.type='button';cancel.textContent='返回';cancel.style.cssText='width:100%;padding:14px;border:0;background:none;color:#687161;font-size:16px';cancel.onclick=()=>{food=original;backdrop.remove()};panel.append(cancel);
  panel.onsubmit=e=>{e.preventDefault();update();if(api.current()==='156:17106'){const r=data.meals.find(m=>m.id===editRecord);if(r){Object.assign(r,food);api.persist()}go('156:17106',api,'餐食记录已更新','已更新原有条目，没有新增重复记录。')}else go(FOOD,api,'返回识别结果',mealText(food)+'。','点击确认记录这一餐，进入最后核对。')};backdrop.append(panel);root.append(backdrop);
 }
 function prepare(api){count=data.settings?.timer||3;phase='ready';go(count===10?'156:13513':PREP,api,'进入运动准备','当前计划为 '+(activePlan?.[1]||data.plan)+'，计划时长 '+(activePlan?.[3]||data.minutes)+' 分钟。')}
 function drawBody(api,t,replay=false){
  let figure=api.stage.querySelector('.app-train-figure');if(!figure){figure=document.createElement('div');figure.className='app-train-figure';figure.setAttribute('role','img');figure.setAttribute('aria-label','随时间变化的划船动作示意');api.stage.firstElementChild.append(figure)}
  figure.style.top=replay?'300px':'290px';
  if(activePlan&&activePlan[1]!=='上肢力量训练'){
   const segment=Math.min(2,Math.floor(t/4));
   figure.ariaLabel=activePlan[4][segment];
   if(!figure.firstChild)figure.innerHTML='<div class="gd-trainer"><small></small><b></b><progress max="12"></progress></div>';
   const tile=figure.firstChild;
   tile.children[0].textContent=activePlan[1]+'　'+(segment+1)+' / 3';
   tile.children[1].textContent=activePlan[4][segment];
   tile.children[2].value=Math.min(12,t);
   return;
  }
  const lift=(1-Math.cos(t*Math.PI))/2,elbowX=166-40*lift,elbowY=125-27*lift,handX=196-47*lift,handY=158-38*lift;
  figure.innerHTML='<svg viewBox="0 0 240 240" width="220" height="210" aria-hidden="true"><rect x="7" y="9" width="223" height="220" rx="24" fill="#eaf0db" stroke="#29391e" stroke-width="2"/><path d="M25 218h184M25 189h184M25 160h184" stroke="#93a679" opacity=".24"/><circle cx="120" cy="47" r="16" fill="#d5ac7a" stroke="#25311d" stroke-width="2"/><path d="M106 68q14-9 29 0l-4 61h-31z" fill="#bdde65" stroke="#25311d" stroke-width="3"/><path d="M106 130l-12 45 13 41m18-86 25 43-9 43" fill="none" stroke="#465b3d" stroke-width="16" stroke-linecap="round"/><path d="M102 216h18m15 0h20" stroke="#1f2d1a" stroke-width="9" stroke-linecap="round"/><path d="M132 76L'+elbowX+' '+elbowY+'L'+handX+' '+handY+'" fill="none" stroke="#d5ac7a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M'+(handX-13)+' '+handY+'h26m-25-8v16m24-16v16" stroke="#222f1d" stroke-width="7" stroke-linecap="round"/><text x="120" y="25" text-anchor="middle" fill="#425134" font-size="10" font-family="Arial">动作示意</text></svg>';
  let counter=api.stage.querySelector('.app-train-counter');if(!counter){counter=document.createElement('div');counter.className='app-train-counter';api.stage.firstElementChild.append(counter)}counter.textContent=(replay?'回放 ':'跟练 ')+Math.floor(t)+' 秒 · '+(data.settings?.manual?manualReps+' 次':Math.floor(t/2)+' 次示意');
 }
 function drawTraining(api){
  let strip=api.stage.querySelector('.app-session-strip');if(!strip){strip=document.createElement('div');strip.className='app-session-strip';api.stage.firstElementChild.append(strip)}
  drawBody(api,phase==='count'?0:seconds);
  strip.innerHTML='<span>'+(phase==='count'?'准备倒计时':'跟练时长')+'</span><b>'+(phase==='count'?remaining:seconds)+' 秒</b>';
  for(const p of api.stage.querySelectorAll('p'))if(p.textContent.startsWith('08:32')||p.dataset.timer){p.dataset.timer='true';p.textContent='00:'+String(seconds).padStart(2,'0')}
 }
 function tick(api){
  lastTick=performance.now();
  if(!trainingPages.has(api.current()))return;
  if(phase==='count'){remaining--;if(remaining<=0){phase='running';api.note('跟练已开始','准备倒计时结束，开始累计本次训练时长。','可以暂停、切换教练模式或结束训练。',false)}}
  else if(phase==='running'){seconds++;}
  else return;
  drawTraining(api);if(seconds>=12)return endTraining(api);api.delay(()=>tick(api),1000);
 }
 function endTraining(api){api.cancel();phase='ended';replayPosition=0;if(!seconds){go(SPORT,api,'已取消准备','训练尚未开始，不生成训练记录。');return}go(REPLAY,api,'本轮训练已结束','本次累计 '+seconds+' 秒，处于回放与核对阶段，点击保存后写入记录。')}
 function foodComplete(api,allowDuplicate=false){
  const previous=data.meals.find(m=>m.date===today()&&m.meal===food.meal&&m.chicken===food.chicken&&m.rice===food.rice&&m.veg===food.veg);
  if(previous&&!allowDuplicate){duplicate=true;go('156:16975',api,'检测到相似餐食','同一天同一餐次已有相同份量。需要主动确认才会新增。');return}
  const entry={...food,id:Date.now().toString(36),date:today(),time:time()};data.meals.unshift(entry);editRecord=entry.id;api.persist();go('156:13451',api,'餐食记录已保存','今日饮食与历史同步增加一条记录，份量为 '+mealText(entry)+'。');
 }
 function action(op,api){
  if(op==='daily-check'){data.checked=today();api.persist();api.render();api.note('今日已打卡','今天的打卡已保存。','继续查看今日计划。');return}
  if(op.startsWith('plan-')||op.startsWith('menu-')){
   const diet=op.startsWith('menu-'),index=Number(op.slice(5));
   day[diet?'meal':'plan']=index;
   const dest=diet?DIET:SPORT;
   if(api.current()===dest)api.render();else go(dest,api,'查看'+(diet?meals:plans)[index][0]+'计划','点击上方圆形分类可以切换计划。');
   return;
  }
  if(op==='log-menu'){food.meal=meals[day.meal][0];return action('record-meal',api)}
  if(op==='train-plan'){activePlan=stages(data.minutes)[day.plan];return prepare(api)}

  if(op==='video-info')return api.note('未录制个人视频','跟练使用动作示意，未调用摄像头，也没有可删除的视频。','可返回训练总结或保存记录。');
  if(op==='record-meal')return go('156:16832',api,'记录一餐','选择拍照、相册或手动记录。');
  if(op==='agent-close')return go(api.current()==='156:15050'?SPORT:agentOrigin,api);
  if(op==='agent'){agentOrigin=api.current();previewMinutes=30;}
  if(op==='agent')return go('156:14528',api,'小 GO 对话','先选择想调整的条件。');
  if(op==='dismiss-ai'){
   const floating=api.stage.querySelector('.go-float');if(floating)floating.hidden=true;
   for(const e of api.stage.querySelectorAll('[data-name*="AI悬浮"],[data-name="可隐藏AI"],[data-name="打开AI"],[data-app-action="dismiss-ai"]'))e.hidden=true;
   addToolbar(api,'显示小 GO','restore-ai');return
  }
  if(op==='restore-ai'){api.stage.querySelector('.go-float').hidden=false;return}
  if(['preview-10','preview-15','preview-30'].includes(op)){previewMinutes=Number(op.slice(8));return action('preview',api)}
  if(op==='replay')return go(REPLAY,api,'训练回放','查看本次动作和时长。');
  if(op==='settings')return go('20:1201',api,'个性设置','跟练、首页和显示偏好保存在当前浏览器。')
  if(op==='prefs-back')return api.back();
  if(op==='rep'){if(phase==='running'){manualReps++;drawTraining(api)}return}
  if(op.startsWith('pref-')){
   const key=op.slice(5);data.settings??={};
   if(key==='reset'){data.settings={};count=3}
   else if(['3','10'].includes(key))count=data.settings.timer=Number(key);
   else data.settings[key]=!data.settings[key];
   api.persist();api.render();api.note('偏好已保存','只在本机生效。');return;
  }
  if(op==='home'){activePlan=null;go(HOME,api,'回到首页','已确认的数据保留。');return}
  if(op==='latest-edit'){if(api.current()==='156:17106'){const r=data.meals.find(m=>m.id===editRecord);if(r)food={...r}}return editLatestFood(api);}
  if(op==='profile'){go(PROFILE,api,'返回个人概览','显示当前身体数据与计划状态。');return}
  if(op==='weight'){go('156:13351',api,'更新身体数据','拨动表盘预览当前体重，确认后写入本机记录。');return}
  if(op.startsWith('meal-record-')){editRecord=op.slice(12);return action('record-detail',api)}
  if(op.startsWith('run-')){const r=data.training.find(r=>r.id===op.slice(4));if(!r)return;activePlan=stages(r.duration||40).find(v=>v[1]===r.plan)||null;seconds=r.seconds;runNotes=[...(r.notes||[])];savedRun=r.id;replayPosition=0;phase='ended';go(REPLAY,api,'打开历史训练回放',r.date+' '+r.time+' · '+r.plan+'，累计 '+r.seconds+' 秒。');return}

  if(op==='sport'){go(SPORT,api,'查看运动计划','展示当前已确认的训练内容。');return}
  if(op==='diet'){go(DIET,api,'查看饮食推荐','可从拍摄、相册和手动输入进入一餐记录。');return}
  if(op==='reason-time'||op==='reason-equipment'||op==='reason-rest'){
   reason=op==='reason-time'?'时间不足':op==='reason-equipment'?'器械有限':'动作不适';previewMinutes=op==='reason-rest'?10:30;if(op!=='reason-time'&&api.stage.querySelector('.go-dialog')){
    const dialog=api.stage.querySelector('.go-dialog');
    dialog.querySelector('[data-name="用户消息"] p').textContent='调整今天的训练 · '+reason;
    const reply=dialog.querySelectorAll('[data-name="AI回复"] p');
    reply[0].textContent='小 GO · '+reason;
    reply[1].textContent=op==='reason-rest'?'先暂停不舒服的动作。可以预览 10 分钟轻量活动，或关闭窗口保留原计划。':'可以减少器械训练的组数。先查看 30 分钟的调整方案，确认后再应用。';
    dialog.querySelector('[data-app-action="preview"] p').textContent='预览 '+previewMinutes+' 分钟方案 →';
    api.note('调整条件 · '+reason,'原计划尚未更改。','预览后再决定是否应用。');
    return;
   }
   go(op==='reason-time'?'156:14787':'156:17634',api,'提交限制 · '+reason,'原计划仍在首页，接下来先生成一份预览。');return
  }
  if(op==='agent-time'){if(api.current()===PAUSE)agentOrigin=PAUSE;go('156:14787',api,'补充今天可用时间','选择今天可以投入的时间。');return}
  if(op==='time-10'||op==='time-30'){previewMinutes=op==='time-10'?10:30;return api.note('可用时间设为 '+previewMinutes+' 分钟','现在只记录限制条件，首页计划尚未改变。','点击生成预览或就练30分钟。')}
  if(op==='keep-plan'){go(SPORT,api,'保留原计划','本次建议未应用，原来的 '+data.minutes+' 分钟计划继续生效。');return}
  if(op==='preview'){go('156:14919',api,'先预览调整结果','建议将 '+data.minutes+' 分钟调整为 '+previewMinutes+' 分钟。确认后才替换首页。');return}
  if(op==='apply-plan'){day.plan=1;day.left=null;activePlan=null;data.previous={minutes:data.minutes,plan:data.plan};data.minutes=previewMinutes;data.plan=stages(previewMinutes)[1][1];api.persist();go('156:15050',api,'新计划已应用','当前训练改为 '+data.minutes+' 分钟，运动计划页同步更新。');return}
  if(op==='prepare'){if(api.current()===CAMERA)activePlan=null;return prepare(api)}
  if(op==='count-3'||op==='count-10'){count=op==='count-3'?3:10;
   const timer=api.stage.querySelector('.run-timer');
   if(timer){
    for(const b of timer.children)b.setAttribute('aria-pressed',String(b.dataset.appAction===op));
    api.note('倒计时设为 '+count+' 秒','开始训练前会预留这段准备时间。','点击快门开始跟练。');return
   }
   go(count===3?PREP:'156:13513',api,'倒计时设为 '+count+' 秒','开始训练前会预留这段准备时间。');return}
  if(op==='manual-training'){return api.note('已选择教练与手动记录','动作识别不可用时仍可跟随示范，完成后核对实际时长。','点击开始跟练。')}
  if(op==='start-training'){
   manualReps=0;seconds=0;savedRun=null;runNotes=[];remaining=count;phase='count';lastTick=performance.now();api.go(TRAIN);drawTraining(api);api.note('准备倒计时 '+count+' 秒','本次跟练压缩为 12 秒演示，便于走完暂停、结束和保存流程。','倒计时结束后开始；可从返回按钮取消。');api.delay(()=>tick(api),1000);return
  }
  if(op==='pause-training'){api.cancel();phase='paused';go(PAUSE,api,'训练已暂停','累计时长停在 '+seconds+' 秒，暂停时间不计入本轮。');return}
  if(op==='resume-training'){phase=remaining>0?'count':'running';lastTick=performance.now();api.go(TRAIN);api.note('继续训练','从 '+seconds+' 秒继续累计时长。','可结束并查看回放。');api.delay(()=>tick(api),1000);return}
  if(op==='end-training')return endTraining(api);
  if(op.startsWith('coach-')){
   coach=op.slice(6);const page=coach==='full'?'156:13581':coach==='voice'?'156:13548':TRAIN;api.go(page);
   if(coach==='voice'&&'speechSynthesis'in window){speechSynthesis.cancel();voice=new SpeechSynthesisUtterance(activePlan?'保持呼吸，按自己的节奏完成。':'背部平直，核心稳稳收紧。');voice.lang='zh-CN';speechSynthesis.speak(voice)}
   api.note('教练切换为 '+({float:'浮窗',full:'全屏',voice:'语音'})[coach],phase==='running'?'当前计时从原来的位置继续。':'保留当前准备或暂停状态。','继续跟练或结束。');if(['running','count'].includes(phase))api.delay(()=>tick(api),1000);return
  }
  if(op==='full-replay'){go('156:13616',api,'打开完整回放','回放用于查看动作示意，拖动时间轴不会改写训练时长。');return}
  if(op==='edit-training'){go('156:17474',api,'核对实际完成量','当前完成时长为 '+seconds+' 秒。','确认后保存。');addToolbar(api,'保存当前 '+seconds+' 秒','save-training');return}
  if(op==='save-training'){
   if(!savedRun){savedRun=Date.now().toString(36);data.training.unshift({id:savedRun,seconds,date:today(),time:time(),duration:data.minutes,plan:activePlan?.[1]||data.plan})}
   const saved=data.training.find(r=>r.id===savedRun);if(saved)saved.notes=[...runNotes];api.persist();
   go('156:17506',api,'训练记录已保存','已保存 '+seconds+' 秒。重复查看或返回此页不会重复新增。');return
  }
  if(op==='training-history'){
   const runs=data.training;go(PROFILE,api,'本机训练记录',runs.length?runs.map(r=>r.date+' '+r.time+' · '+r.plan+' '+r.seconds+' 秒').join('；'):'本次 App 还没有已保存的训练。');showTrainingHistory(api);addToolbar(api,'开始训练','prepare');return
  }
  if(op==='save-weight'){data.weight=draftWeight;data.weights.unshift({value:draftWeight,time:time(),date:today()});api.persist();go('156:13687',api,'体重已保存',draftWeight.toFixed(1)+' kg 已同步到个人主页。');return}
  if(op==='weight-history')return api.note('查看本机体重记录',data.weights.length?data.weights.slice(0,4).map(r=>r.date+' '+r.value+' kg').join('；'):'当前还没有新记录，先在表盘上确认一次体重。','点击确认更新保存当前值。');
  if(op==='flash'||op==='flip'){
   const frame=api.stage.firstElementChild;
   const on=frame.classList.toggle('goal-'+op);
   api.note(op==='flash'?'闪光灯预览':'镜头预览',on?'已开启样片效果。':'已恢复原样片。',frame.classList.contains('run-camera')?'点击快门开始跟练。':'点击拍照识别。');return
  }
  if(op==='food-camera'){foodFailed=false;if(food.kind!=='croissant')food={meal:meals[day.meal][0],chicken:1,rice:1,veg:0,kind:'croissant'};go(CAMERA,api,'打开饮食取景','相机画面用于本地样片演示，可通过旁边的条件按钮测试成功和失败。');return}
  if(op.startsWith('pick-')){
   photoChoice=Number(op.slice(5));api.stage.querySelectorAll('.gd-photo').forEach((p,i)=>p.setAttribute('aria-pressed',String(i===photoChoice)));
   return;
  }
  if(op==='album-next')return action(photoChoice?'food-fail':'recognize',api);
  if(op==='food-album'){food={meal:meals[day.meal][0],chicken:1,rice:1,veg:0,kind:'croissant'};source='album';go('156:16859',api,'从相册选择','确认样片后将进入同一识别与核对流程。');return}
  if(op==='recognize'||op==='food-fail'){
   foodFailed=op==='food-fail';go('156:16900',api,'正在识别这餐','进入等待状态，可取消并保留草稿。');api.delay(()=>{if(foodFailed)go('156:16915',api,'识别失败','样片不够清楚，没有新增饮食记录。');else go(FOOD,api,'识别结果已就绪','示例餐食为可颂三明治和冰咖啡，份量与餐次仍可修改。')},850);return
  }
  if(op==='manual-food'){go('156:16871',api,'手动添加食物','可以绕过照片识别，通过食物名称与克重继续记录。');return}
  if(op==='manual-next'){day.meal=api.stage.querySelector('.gd-manual select').selectedIndex;if(manual!=='鸡胸肉')return api.note('请核对食物名称','当前演示食物库支持鸡胸肉。','将食物名称改为鸡胸肉，或改用相册样片。');food={meal:meals[day.meal][0],chicken:manualGrams,rice:0,veg:0};go(FINAL,api,'手动餐食已准备','手动输入的鸡胸肉 '+manualGrams+'g 进入最终核对。');return}
  if(op==='food-final'){go(FINAL,api,'最后核对这餐','确认前可以再次修改餐次与份量。');return}
  if(op==='edit-food'){go(EDIT,api,'修改识别结果','输入后的克重用于最终核对与本机记录。');return}
  if(op.startsWith('meal-')){food.meal=op.slice(5);api.note('餐次改为 '+food.meal,'本次餐食尚未保存。','核对份量后确认记录。');return}
  if(op==='save-food')return foodComplete(api);
  if(op==='save-second-food')return foodComplete(api,true);
  if(op==='food-history'){editRecord=data.meals[0]?.id||null;go('156:17091',api,'饮食历史',data.meals.length?'本机共有 '+data.meals.length+' 条餐食记录。最近一餐是 '+mealText(data.meals[0])+'。':'本机暂时没有已保存餐食。');return}
  if(op==='record-detail'){
   const record=data.meals.find(m=>m.id===editRecord)||data.meals[0];if(!record)return api.note('暂无可查看记录','本机还未确认任何餐食。','先保存一餐。');editRecord=record.id;go('156:17106',api,'打开这餐记录',record.date+' '+record.time+' · '+mealText(record)+'。');return
  }
  if(op==='record-edit'){const record=data.meals.find(m=>m.id===editRecord);if(!record)return;food={...record};go('156:17120',api,'编辑已保存的餐食','当前为编辑草稿，保存时才会改写历史。');return}
  if(op==='rice-100'||op==='rice-150'){food.rice=op==='rice-100'?100:150;api.note('米饭份量调整为 '+food.rice+'g','编辑草稿的营养估值同步重算。','点击保存修改。');return}
  if(op==='save-edited-food'){const record=data.meals.find(m=>m.id===editRecord);if(record){Object.assign(record,food);api.persist();go('156:17106',api,'餐食记录已更新','原记录的份量已改写，本次没有新增记录。')}return}
  if(op==='record-delete'){go('156:17136',api,'确认删除本机记录','当前只是询问，餐食仍保留。');return}
  if(op==='confirm-delete-food'){data.meals=data.meals.filter(m=>m.id!==editRecord);api.persist();go('156:17091',api,'餐食记录已删除','本机历史与今日记录数量已更新。');return}
  if(op==='undo-food'){data.meals=data.meals.filter(m=>m.id!==editRecord);api.persist();go('156:17267',api,'已撤销这次记录','本次新增条目已移除，今日数量重新计算。');return}
  if(op==='save-draft'){go('156:16944',api,'草稿已保留','当前未计入饮食记录，再次进入可继续核对。');return}
  if(op==='continue-draft'){go(FOOD,api,'继续餐食草稿','保留了刚才选择的餐次和份量。');return}
 }
 function navigate(dest,api,el){
  if(dest===CAMERA){action('food-camera',api);return true}
  if(dest===PREP||dest==='156:17279'){prepare(api);return true}
  if(dest==='156:13963'||dest.startsWith('156:13999')||dest==='156:14036'){action('start-training',api);return true}
  if(dest===PAUSE){action('pause-training',api);return true}
  if(dest==='156:17413'){action('resume-training',api);return true}
  if(dest===REPLAY||dest==='156:17459'){action('end-training',api);return true}
  if(dest==='156:16900'){action('recognize',api);return true}
  if(dest==='156:13451'){action('save-food',api);return true}
  if(dest==='156:13687'){action('save-weight',api);return true}
  if(dest==='156:15050'){action('apply-plan',api);return true}
  if(dest==='156:14528'||['156:14479','156:14577','156:14626'].includes(dest)){agentOrigin=api.current();previewMinutes=30;go('156:14528',api,'打开小 GO','原计划在确认建议前保持当前值。');return true}
  if(dest==='156:17106'){action('record-detail',api);return true}
  if(dest==='156:17091'){action('food-history',api);return true}
  if(dest==='156:16944'){action('save-draft',api);return true}
  if(dest==='156:13105'){go(dest,api,'打开识别结果','示例食物与克重可以逐项核对。');return true}
  if(dest==='156:15796'||dest===HOME||dest===SPORT||dest===DIET){go(dest,api,'进入'+name(dest),'已确认的数据在各个页面同步。');return true}
  return false;
 }
 return {data,home:HOME,name,next,welcome:['GOAL App 已就绪','训练、饮食与体重记录在整个 App 内共享，修改先预览，确认后才保存。','切换运动与饮食，或打开个人主页。'],scenarios:[['今日计划',HOME],['运动跟练',PREP],['饮食推荐',DIET],['AI 改计划','156:14528'],['记录一餐','156:16832'],['身体数据',PROFILE],['更新体重','156:13351'],['饮食历史','156:17091']],scenario(dest,api){if(dest==='156:14528')return action('agent',api);go(dest,api,'进入'+name(dest),'从所选入口继续完整流程。')},decorate,action,navigate,
  fallback(dest,api,el){const alias=aliases[dest];if(alias){go(alias,api,'进入'+name(alias),'沿当前操作进入对应流程。');return}if(dest==='156:14553'||dest==='156:17965')return action('preview',api);go(HOME,api,'回到今日计划','可以从运动、饮食或个人主页继续。')},
  edit(field,value,api,commit){
   if(field==='manual-name'){manual=value;api.note('搜索食物',value==='鸡胸肉'?'匹配到示例食物鸡胸肉。':'当前示例库支持鸡胸肉，请用此名称继续。','确认克重后核对结果。',commit);return}
   if(field==='manual-grams'){manualGrams=Math.max(0,Math.min(1000,+value||0));api.note('手动份量为 '+manualGrams+'g','当前只更新输入草稿。','点击核对结果。',commit);return}
   if(field==='weight'){draftWeight=Math.max(25,Math.min(150,+value));const p=api.stage.querySelector('[data-live=weight]');if(p)p.textContent=draftWeight.toFixed(1);api.note('体重预览 '+draftWeight.toFixed(1)+' kg','当前只更新滑盘预览，点击确认更新才会保存。','确认当前体重。',commit);return}
   if(field==='replay'){replayPosition=+value;drawBody(api,replayPosition,true);const display=[...api.stage.querySelectorAll('p')].find(p=>p.textContent.includes('━━━━━━━━━━━'));if(display)display.textContent='00:'+String(replayPosition).padStart(2,'0')+' ━━━━━━━━━━━ '+seconds+' s';api.note('回放定位到 '+replayPosition+' 秒','回放指针已更新，训练记录的时长保持保存值。','继续拖动或保存训练。',commit);return}
   if(['chicken','rice','veg'].includes(field)){const n=Number(value);food[field]=Number.isFinite(n)?Math.max(0,Math.min(1000,n)):0;const el=api.stage.querySelector('[data-live=kcal]');if(el)el.textContent='预计 '+energy(food)+' kcal';for(const p of api.stage.querySelectorAll('[data-macro]')){const prefix={protein:'蛋白质 ',carbs:'碳水 ',fat:'脂肪 '}[p.dataset.macro];p.textContent=prefix+nutrients(food)[p.dataset.macro]+'g'}if(commit){const input=api.stage.querySelector('[data-edit="'+field+'"]');if(input)input.value=food[field]}api.note('份量已修改',mealText(food)+'，尚未计入今日记录。','最终确认这餐。',commit)}
  },
  leave(from,to,api){if(trainingPages.has(from)&&!trainingPages.has(to)&&to!==PAUSE){api.cancel();if(phase==='running'||phase==='count')phase='paused'}},
  pause(api){if(trainingPages.has(api.current())&&(phase==='running'||phase==='count'))action('pause-training',api)},
  dispose(){if(voice)window.speechSynthesis?.cancel()},
  syncTimer(api){for(const b of api.stage.querySelectorAll(".run-timer button"))b.setAttribute("aria-pressed",String(b.dataset.appAction==="count-"+count))},
  restore(saved){if(saved&&Array.isArray(saved.meals)&&Array.isArray(saved.training)&&typeof saved.weight==='number')Object.assign(data,saved);count=data.settings?.timer||3}
 };
}
