import {copy,echoEnglish} from './echo-english.js?v=1214c';
import translations from './echo-zh.js?v=1214j';
const zh=new Map([...Object.entries(copy).map(([cn,en])=>[en,cn]),...Object.entries(translations),...Object.entries({
 'SOS':'SOS','Silent SOS':'静默求助','All devices':'全部设备','Next /':'下一步 /','Open':'已打开','Closed':'已关闭','Notifications':'通知','Unread':'未读','Online · Open':'在线 · 已打开','Online · Closed':'在线 · 已关闭','Offline · Status unknown':'离线 · 状态未知','Monitoring enabled':'监测已开启','Monitoring paused':'监测已暂停','No notifications in this view.':'暂无相关通知','No events yet.':'暂无事件','Door / window':'门窗开合','Connection':'设备连接','This browser':'此浏览器','Demo SOS confirmed':'已确认模拟求助','SOS settings':'求助设置','Filter devices':'筛选设备','Project chapters':'项目章节','New sensor':'新传感器','Bedroom':'卧室','Kitchen':'厨房','Back':'返回','Hold to confirm':'长按确认','Device online. Check the door if needed.':'设备在线，请按需检查门窗。','Open a sensor card, breathing guide or SOS.':'选择设备卡片、呼吸引导或静默求助。','Hold SOS to confirm. Release early to cancel.':'长按 SOS 确认，提前松开即可取消。','Use the interface controls or go back.':'操作界面控件或返回上一步。','Filter by device to review your latest events.':'按设备筛选，查看最近的事件。','This interface shows the current device or task state.':'查看当前设备或任务状态。','View event history':'查看事件记录','Review the events created during this session.':'回看本次体验中的事件。','Sensor controls':'设备控制','Next / Open a sensor card or add a new device.':'下一步 / 打开设备卡片或添加新设备。','Event history':'事件记录','Home overview':'居家概览','Enlarge':'放大','Home':'首页','Session activity':'操作记录','JUMP TO A TASK':'快速体验','ECHO is ready':'ECHO 已就绪','Interfaces use your Figma design. Devices, states and history share one session.':'设备、状态和历史记录会随操作同步更新。'
})]);
const frames={'11-1':207,'12-0':329,'10-3':166,'11-0':626,'14-1':552,'10-0':54,'10-1':83,'10-2':122};
function chinese(t){
 if(/^Not confirmed yet/.test(t))return '尚未确认，请长按 SOS '+t.match(/\d+/)?.[0]+' 秒。';
 if(/^Next \/ /.test(t))return '下一步 / '+chinese(t.slice(7));
 if(/^(Back to|Return to|Explore|View) /.test(t))return t.replace(/^(Back to|Return to|Explore|View) (.+)$/,(_,v,x)=>({Explore:'体验',View:'查看'}[v]||'返回')+chinese(x));
 if(/^Event \d+ of \d+ recorded/.test(t))return t.replace(/^Event (\d+) of (\d+) recorded.$/,'第 $1 条事件，共 $2 条。');
 if(/^(Long|Short) screw /.test(t))return t.replace('Long screw','长螺丝').replace('Short screw','短螺丝');
 if(/^\d+ devices$/.test(t))return t.replace(' devices',' 台设备');
 if(zh.has(t))return zh.get(t);
 if(/^Hold for [0-9]+ seconds to confirm\.$/.test(t))return "长按 "+t.split(" ")[2]+" 秒确认求助。";

 if(t.includes(' · '))return t.split(' · ').map(chinese).join(' · ');
 return t.replace(/^Unread (\d+)$/,'未读 $1').replace(/^(\d+) events?$/,'$1 条记录').replace(/^(\d+) closed$/,'$1 处关闭').replace(/^(\d+) open$/,'$1 处开启').replace(/^(\d+) online \/ (\d+) offline$/,'$1 在线 / $2 离线').replace(/^My home · (\d+) devices$/,'我的家 · $1 台设备').replace(/^Hold for (\d+) sec$/,'长按 $1 秒').replace(/^Hold for (\d+) seconds to notify your contacts\.$/,'长按 $1 秒通知联系人。').replace(/^From (\d)/,'从 $1').replace(/^To (\d)/,'至 $1').replace(/^Open (.+)$/,(_,name)=>'打开'+chinese(name));
}
export function mountLanguage(host){
 const group=document.createElement('div');
 group.className='echo-language';
 group.setAttribute('role','group');
 group.setAttribute('aria-label','语言 / Language');
 group.innerHTML='<button lang="zh-CN" data-locale="zh">中</button><button lang="en" data-locale="en">EN</button>';
 host.querySelector('.story-header').append(group);
 let lang='en';
 try{if(localStorage.getItem('echo-locale')==='zh')lang='zh'}catch{}
 const originals=new WeakMap();
 function paint(node,attr){
  const raw=attr?node.getAttribute(attr):node.data;
  if(!raw?.trim())return;
  if(!originals.has(node))originals.set(node,{});
  const memo=originals.get(node),old=memo[attr];
  const source=old?.output===raw?old.source:raw;
  const en=echoEnglish(source.trim());
  const output=source.replace(source.trim(),()=>lang==='zh'?chinese(en):en);
  memo[attr]={source,output};
  if(raw!==output){if(attr)node.setAttribute(attr,output);else node.data=output}
 }
 function update(root){
  if(root.nodeType===3){paint(root);return}
  if(root.nodeType!==1||root.matches('script,style'))return;
  for(const img of root.matches('img')?[root]:root.querySelectorAll('img')){
   const src=img.dataset.enSrc||img.getAttribute('src')||'';
   const id=frames[src.match(/echo-(\d+-\d+)\.png$/)?.[1]];
   if(id){img.dataset.enSrc=src;img.src=lang==='zh'?'assets/echo-zh/'+id+'.png':src}
  }
  for(const option of root.querySelectorAll('option:not([value])'))option.value=option.textContent;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let n;while(n=walker.nextNode())if(!n.parentElement.closest('style,script,.echo-language'))paint(n);
  for(const el of [root,...root.querySelectorAll('[aria-label],[placeholder],[title],[alt]')]){
   for(const a of ['aria-label','placeholder','title','alt'])if(el.hasAttribute(a))paint(el,a);
  }
 }
 const observer=new MutationObserver(records=>{
  observer.disconnect();
  for(const r of records)if(r.type==='childList')r.addedNodes.forEach(update);else if(r.type==='attributes')paint(r.target,r.attributeName);else paint(r.target);
  observe();
 });
 function observe(){observer.observe(host,{childList:true,subtree:true,characterData:true,attributeFilter:['aria-label','placeholder','title','alt']})}
 function apply(){
  observer.disconnect();
  host.lang=lang==='zh'?'zh-CN':'en';
  for(const b of group.children)b.setAttribute('aria-pressed',String(b.dataset.locale===lang));
  update(host);observe();
 }
 group.onclick=e=>{
  const next=e.target.dataset.locale;if(!next||lang===next)return;
  const section=[...host.children].find(el=>el.getBoundingClientRect().bottom>100&&el.matches('section,article'));
  const y=section?.getBoundingClientRect().top;
  lang=next;apply();
  if(section)host.scrollBy({top:section.getBoundingClientRect().top-y,behavior:'instant'});
  try{localStorage.setItem('echo-locale',lang)}catch{}
 };
 apply();
}
