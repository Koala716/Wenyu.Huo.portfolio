import {addEchoDepth} from './echo-editorial.js';
const section=(id,html)=>`<section id="${id}" class="extra-case-section">${html}</section>`;
export function addCaseDepth(host,key){
 if(key==='echo'){addEchoDepth(host);return ()=>{};
 }
 const anchor=host.querySelector('#goal-research');
 anchor?.insertAdjacentHTML('afterend',section('goal-insights',`<span class="extra-kicker">SURVEY / 需求线索</span><div class="extra-grid"><div><h2>先解决<br>“如何继续”。</h2><p>34 份有效问卷与 2 位访谈把问题从“制定计划”推进到“计划被打断后如何接续”。课表、恢复、场景器械与饮食预算成为四类硬约束。</p></div><div class="bar-chart">${[['难坚持，缺少打卡督促','79.41%'],['不知动作标准，担心受伤','50%'],['不会规划训练计划','41.18%'],['记录训练数据麻烦','20.59%']].map(a=>`<div><span>${a[0]}</span><b>${a[1]}</b><i style="width:${a[1]}"></i></div>`).join('')}</div></div><div class="research-cards"><article><b>用户 A / 女大学生</b><h3>目标不清，训练常被课业打断</h3><p>需要把理想形象转换成阶段方向，今天没空时仍知道下一步。</p></article><article><b>用户 B / 男研究生</b><h3>有训练习惯，希望更明确地进阶</h3><p>需要看到调整前后的动作、时长与训练影响。</p></article></div><div class="hmw-box"><b>HMW</b><p>如何在课表、睡眠恢复、食堂空间和生活费预算内动态重排，并展示取舍后交还给用户确认？</p></div>`));
 const ui=host.querySelector('#goal-ui');
 ui?.insertAdjacentHTML('afterend',section('goal-system',`<span class="extra-kicker">DESIGN SYSTEM / 视觉规范</span><h2>用同一套语言，<br>承接不同状态。</h2><div class="token-row"><i style="background:#E4E6E1">背景</i><i style="background:#242721;color:white">结构</i><i style="background:#D6F76A">行动</i><i style="background:#C84747;color:white">警告</i><i style="background:#A96816;color:white">提醒</i></div><div class="spec-lines"><p><b>430 × 932</b> 画布 · 24 px 页边距 · 4 px 基础步进</p><p><b>卡片 24 px / 浮层 32 px</b> · 主按钮 56 px · 正文 16 / 24</p><p><b>运动 / 饮食互切</b> · 双模式相机 · 个人主页首层更新体重 · AI 半屏保留上下文</p></div>`));
 ui?.insertAdjacentHTML('afterend',section('goal-agent',`<span class="extra-kicker">AGENT LOOP / 智能服务框架</span><h2>不是一次生成，<br>而是一轮可接续的对话。</h2><div class="agent-flow"><b>变化发生</b><i>→</i><b>补充条件</b><i>→</i><b>检查约束</b><i>→</i><b>重排并确认</b></div><div class="agent-demo"><label>今天可用<select id="agent-time"><option>20 分钟</option><option>45 分钟</option></select></label><label>所在场景<select id="agent-place"><option>宿舍</option><option>健身房</option></select></label><button id="agent-preview">查看调整示例</button><p id="agent-result">方案会显示前后差异，确认后才更新计划。</p></div>`));
 document.querySelector('#agent-preview')?.addEventListener('click',()=>{const t=document.querySelector('#agent-time').value,p=document.querySelector('#agent-place').value;document.querySelector('#agent-result').textContent=`调整示例：${p} · ${t==='20 分钟'?'15':'40'} 分钟低强度任务。保留行动入口，真实计划仍待确认。`});
 return ()=>{};
}
