// 묶음에 심은 엔티티와 할 일(작업일지의 일). 묶음 페이지 안의 두 칸과 고르는 팝업.
// 표 blog.post_group_entities, blog.post_group_tasks. 못 읽는 칸(권한이 없거나 표가 아직 없음)은 숨긴다.
import { button, el, field } from '../../design/ui.js';
import { popup } from '../../design/popup.js';
import { matching } from './group-logic.js';

const SHOWN = 50; // 고르는 팝업에 한 번에 보이는 수

export function mountGroupLinks(client, {notice}) {
  const element = el('div', null, 'group-links');
  let group = null, canManage = false, busy = false, token = 0;
  const must = ({data, error}) => { if (error) throw error; return data; };
  const blog = name => client.schema('blog').from(name);

  const kinds = [
    {title:'엔티티', table:'post_group_entities', key:'entity_id',
      all:() => blog('entities').select('id,name,aliases').is('archived_at', null).order('name'),
      some:ids => blog('entities').select('id,name,aliases').in('id', ids).order('name'),
      text:row => row.name, words:row => [row.name, ...(row.aliases ?? [])]},
    {title:'할 일', table:'post_group_tasks', key:'task_id',
      all:() => client.schema('work').from('task').select('id,number,title,done_on').order('done_on', {ascending:false}).order('number', {ascending:false}),
      some:ids => client.schema('work').from('task').select('id,number,title,done_on').in('id', ids).order('number', {ascending:false}),
      text:row => '#' + row.number + ' ' + row.title, words:row => ['#' + row.number, row.title]},
  ];

  for (const kind of kinds) {
    kind.box = el('section');
    const head = el('div', null, 'group-order-bar');
    kind.add = el('button', '넣기', 'ui-text');
    kind.add.type = 'button';
    kind.add.addEventListener('click', () => void openPicker(kind));
    head.append(el('h3', kind.title), kind.add);
    kind.list = el('ul', null, 'group-link-list');
    kind.box.append(head, kind.list);
    kind.box.hidden = true;
    element.append(kind.box);
  }

  function line(kind, row, link) {
    const item = el('li', null, 'group-link');
    item.append(el('span', kind.text(row), 'group-link-name'));
    const project = group.type === 'project' && kind.key === 'entity_id';
    if (project && link.main) item.append(el('small', '대표'));
    if (!canManage) return item;
    if (project && !link.main) item.append(button('대표로', {small:true, onClick:() => void save(kind, async () => {
      must(await blog(kind.table).update({main:false}).eq('group_id', group.id).eq('main', true));
      must(await blog(kind.table).update({main:true}).eq('group_id', group.id).eq(kind.key, row.id));
    })}));
    const remove = button('빼기', {small:true, onClick:() => void save(kind, async () => must(await blog(kind.table).delete().eq('group_id', group.id).eq(kind.key, row.id)))});
    remove.setAttribute('aria-label', kind.text(row) + ' 빼기');
    item.append(remove);
    return item;
  }

  async function read(kind) {
    const mine = token, id = group.id;
    try {
      const links = must(await blog(kind.table).select(kind.key === 'entity_id' ? 'entity_id,main' : 'task_id').eq('group_id', id));
      const rows = links.length ? must(await kind.some(links.map(link => link[kind.key]))) : [];
      if (mine !== token) return;
      const linkOf = new Map(links.map(link => [link[kind.key], link]));
      rows.sort((a, b) => Number(Boolean(linkOf.get(b.id).main)) - Number(Boolean(linkOf.get(a.id).main)));
      kind.linked = new Set(linkOf.keys());
      kind.list.replaceChildren(...rows.map(row => line(kind, row, linkOf.get(row.id))));
      kind.add.hidden = !canManage;
      kind.box.hidden = !canManage && !rows.length;
    } catch { if (mine === token) kind.box.hidden = true; }
  }

  async function save(kind, run) {
    if (busy) return false;
    busy = true;
    notice.busy('저장 중…');
    try { await run(); await read(kind); notice.clear(); return true; }
    catch { notice.bad('저장하지 못했어요. 다시 눌러 주세요.'); return false; }
    finally { busy = false; }
  }

  // 고르는 팝업 하나를 엔티티와 할 일이 같이 쓴다
  let picking = null, found = [];
  const chosen = new Set();
  const search = el('input', null, 'control'), choices = el('div', null, 'public-choices'), more = el('p', '', 'draft-meta-context');
  search.type = 'search';
  const picker = popup({changed:() => chosen.size > 0, onClose:() => notice.clear('bad'), onSubmit:async () => {
    const kind = picking, ids = [...chosen];
    if (!ids.length) { picker.close(); return; }
    if (await save(kind, async () => must(await blog(kind.table).insert(ids.map(id => ({group_id:group.id, [kind.key]:id})))))) picker.close();
  }});
  picker.body.append(field('찾기', search), choices, more);
  picker.foot.append(button('취소', {onClick:picker.requestClose}), button('넣기', {primary:true, submit:true}));
  function drawChoices() {
    const rows = matching(found, search.value, picking.words);
    choices.replaceChildren(...rows.slice(0, SHOWN).map(row => {
      const label = el('label', null, 'public-choice'), input = el('input');
      Object.assign(input, {type:'checkbox', value:row.id, checked:chosen.has(row.id)});
      input.addEventListener('change', () => { input.checked ? chosen.add(row.id) : chosen.delete(row.id); });
      label.append(input, el('span', picking.text(row)));
      return label;
    }));
    more.textContent = rows.length > SHOWN ? '더 있어요. 검색해서 좁혀 주세요.' : rows.length ? '' : '넣을 것이 없어요.';
  }
  search.addEventListener('input', drawChoices);
  async function openPicker(kind) {
    const mine = token;
    try {
      const rows = must(await kind.all());
      if (mine !== token) return;
      picking = kind;
      found = rows.filter(row => !kind.linked?.has(row.id));
      chosen.clear();
      search.value = '';
      picker.heading.textContent = kind.title + ' 넣기';
      drawChoices();
      picker.open(search);
    } catch { notice.bad('목록을 불러오지 못했어요.'); }
  }

  // 묶음 페이지를 그릴 때마다 부른다. 같은 묶음이면 다시 읽지 않는다.
  function show(next, manage) {
    if (group?.id === next.id && group.type === next.type && canManage === manage) return;
    token++;
    group = next;
    canManage = manage;
    for (const kind of kinds) { kind.box.hidden = true; kind.linked = null; void read(kind); }
  }
  function clear() { token++; group = null; picker.close(); }
  return {element, show, clear, popup:picker};
}
