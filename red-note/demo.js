const examples = [
  ['广州散步路线', '这条路线很适合周末去走走。', '11月26日', true],
  ['周末厨房', '收藏了，下次试试这个配方！', '11月22日', true],
  ['胶片摄影入门', '原来阴天也很适合拍照。', '11月20日', false],
  ['周末厨房', '这个温度要提前预热吗？', '11月18日', true],
  ['广州美术馆随记', '想找个周末再来看这场展。', '11月14日', true],
  ['短途出行清单', '轻装出门这个建议很实用。', '11月10日', true],
].map(([note, text, date, available], id) => ({ id, note, text, date, available }));
const select = (id) => document.getElementById(id);
const results = select('results');
const search = select('search');
const dialog = select('dialog');
const selected = new Set();
let comments = [...examples];
let page = 0;
let mode = 'comments';
let managing = false;
let pending = [];
let invoker = null;
const pageSize = 3;

function render() {
  const keyword = search.value.trim().toLowerCase();
  const matches = comments.filter((entry) => (mode === 'notes' ? entry.note : entry.text).toLowerCase().includes(keyword));
  const view = mode === 'notes' ? [...new Map(matches.map((entry) => [entry.note, entry])).values()] : matches;
  const total = Math.max(1, Math.ceil(view.length / pageSize));
  page = Math.min(page, total - 1);
  const visible = view.slice(page * pageSize, (page + 1) * pageSize);
  select('manage').textContent = managing ? '完成' : '管理';
  select('manage').setAttribute('aria-pressed', String(managing));
  select('selection').hidden = !managing;
  select('selected-count').textContent = '已选 ' + selected.size + ' 条';
  select('remove').hidden = !managing;
  select('remove').disabled = !selected.size;
  select('select-page').disabled = !visible.length;
  select('select-all').disabled = !view.length;
  select('previous').disabled = page <= 0;
  select('next').disabled = page >= total - 1;
  select('paging').hidden = total <= 1;
  select('page').textContent = String(page + 1) + ' / ' + total;
  select('select-page').onclick = () => { visible.forEach((entry) => selected.add(entry.id)); updateSelection(); };
  select('select-all').onclick = () => { view.forEach((entry) => selected.add(entry.id)); updateSelection(); };
  results.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'comment';
    empty.textContent = keyword ? '没有找到相关结果。可以换个关键词，或清空搜索。' : '暂无历史评论。';
    results.append(empty);
  }
  for (const entry of visible) {
    const row = document.createElement('div');
    row.className = 'comment';
    const title = document.createElement('button');
    title.type = 'button';
    title.textContent = mode === 'notes' ? entry.note : entry.text;
    title.addEventListener('click', () => entry.available
      ? showMessage(entry.note, '已定位到你的评论「' + entry.text + '」。', [], title)
      : showMessage('笔记不可访问', '这篇笔记已下架或权限变更。你仍可在历史里查看评论摘要。', [], title));
    const date = document.createElement('small');
    date.textContent = mode === 'notes' ? entry.date : entry.note + ' · ' + entry.date;
    row.append(title, date);
    if (managing) {
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.dataset.comment = entry.id;
      box.checked = selected.has(entry.id);
      box.addEventListener('change', () => {
        if (box.checked) selected.add(entry.id);
        else selected.delete(entry.id);
        updateSelection();
      });
      label.append(box, ' 选择此评论');
      row.append(label);
    } else if (mode === 'comments') {
      const removeOne = document.createElement('button');
      removeOne.type = 'button';
      removeOne.textContent = '删除此评论';
      removeOne.addEventListener('click', () => confirmRemoval([entry.id], removeOne));
      row.append(removeOne);
    }
    results.append(row);
  }
}

function updateSelection() {
  select('selected-count').textContent = '已选 ' + selected.size + ' 条';
  select('remove').disabled = !selected.size;
  for (const box of results.querySelectorAll('[data-comment]')) box.checked = selected.has(Number(box.dataset.comment));
}
function showMessage(title, copy, ids, trigger) {
  pending = ids;
  invoker = trigger;
  select('dialog-title').textContent = title;
  select('dialog-copy').textContent = copy;
  select('confirm').hidden = !ids.length;
  dialog.returnValue = '';
  dialog.showModal();
}
function confirmRemoval(ids, trigger) {
  if (!ids.length) return;
  showMessage('删除 ' + ids.length + ' 条评论？', '删除后将从当前示例列表移除。请核对数量后再确认。', ids, trigger);
}
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'confirm' && pending.length) {
    const removed = new Set(pending);
    comments = comments.filter((entry) => !removed.has(entry.id));
    pending.forEach((id) => selected.delete(id));
    select('status').textContent = '已删除 ' + removed.size + ' 条评论。';
    render();
    select('manage').focus();
  } else invoker?.focus();
  pending = [];
});
dialog.setAttribute('aria-labelledby', 'dialog-title');
dialog.setAttribute('aria-describedby', 'dialog-copy');
search.addEventListener('input', () => { page = 0; render(); });
const modes = [...document.querySelectorAll('[data-mode]')];
for (const button of modes) button.addEventListener('click', () => {
  mode = button.dataset.mode;
  managing = false;
  selected.clear();
  page = 0;
  modes.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  render();
});
select('manage').onclick = () => {
  managing = !managing;
  if (managing) {
    mode = 'comments';
    modes.forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.mode === mode)));
  } else selected.clear();
  render();
};
select('previous').onclick = () => { page--; render(); };
select('next').onclick = () => { page++; render(); };
select('remove').onclick = () => confirmRemoval([...selected], select('remove'));
select('reset').onclick = () => {
  comments = [...examples];
  selected.clear();
  page = 0;
  search.value = '';
  select('status').textContent = '示例已恢复。';
  render();
};
if (parent !== self && new URLSearchParams(location.search).has('embedded')) {
  const back = document.querySelector('.back');
  back.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    parent.postMessage({type:'project-navigation',hash:'#projects'},location.origin);
  });
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dialog.open && !event.defaultPrevented) back.click();
  });
}
render();
