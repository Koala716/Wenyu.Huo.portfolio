const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const previewEvents=[{time:'23:42',text:'Front door closed',device:'Front door',type:'Door / window'},{time:'23:40',text:'Bedroom window opened',device:'Bedroom window',type:'Door / window'},{time:'22:16',text:'Kitchen sensor offline',device:'Kitchen window',type:'Connection'}];

const paths={
 back:'M15 5l-7 7 7 7',down:'M5 9l7 7 7-7',
 devices:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 door:'M4 21V3h16v18M8 21V6l8-2v18l-8-1M13 13h.2',
 window:'M3 3h18v18H3z M12 3v18 M3 12h18',
 signal:'M3 3l18 18 M3 8q1-1 2-1.5 M10 5q6-1 11 3 M6 12q2-2 4-2 M15 10q2 .5 3 2 M9 16q3-2 6 0 M12 20h.1',
 sos:'M12 3a9 9 0 1 0 .01 0 M12 7v6 M12 17h.01',
 settings:'M3 8h6m4 0h8M3 16h10m4 0h4 M9 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M13 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 check:'M4 12l5 5L20 6'
};
const icon=name=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

export function eventIcon(e){
 const offline=/offline|disconnected/i.test(e.text);
 const symbol=e.type==='SOS'?'sos':offline?'signal':e.type==='Settings'?'settings':
  e.type!=='Door / window'?'check':/window/i.test(e.device)?'window':'door';
 const tone=symbol==='sos'?'rose':offline?'gray':symbol==='settings'?'purple':/opened/i.test(e.text)?'amber':'green';
 return `<span class="eh-icon ${tone}">${icon(symbol)}</span>`;
}

function eventRow(e){
 return `<article class="eh-row">
  ${eventIcon(e)}
  <div class="eh-detail"><strong>${esc(e.text)}</strong><span>${esc(e.device)} · ${esc(e.type)}</span></div>
  <time>${esc(e.time)}</time>
 </article>`;
}

export function historyMarkup(events=previewEvents,filter='All devices',devices=['Front door','Bedroom window','Kitchen window']){
 const items=events.filter(e=>filter==='All devices'||e.device===filter);
 const options=new Set(['All devices',...devices,...events.map(e=>e.device)]);
 return `<div class="echo-history-native">
  <div class="eh-status" aria-hidden="true">9:41<span>▮▮▮　▰</span></div>
  <div class="eh-heading"><button type="button" class="eh-back" aria-label="Back" data-app-action="history-back">${icon('back')}</button>Event history</div>
  <label class="eh-filter">${icon('devices')}<select data-edit="history-device" aria-label="Filter devices">${[...options].map(n=>`<option value="${esc(n)}" ${n===filter?'selected':''}>${esc(n)}</option>`).join('')}</select>${icon('down')}</label>
  <div class="eh-summary">Recent activity<span aria-live="polite">${items.length} event${items.length===1?'':'s'}</span></div>
  <div class="eh-timeline" tabindex="0" aria-label="Most recent events first">${items.length?items.map(eventRow).join(''):'<div class="eh-empty">No events yet</div>'}</div>
  <div class="eh-footer">Local demo · No live device connection</div>
 </div>`;
}
