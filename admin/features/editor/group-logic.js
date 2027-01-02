// 글묶음의 셈. 화면 없이 Node 테스트로 확인한다.
// 묶음에 든 글. links: [{group_id, draft_id}]. 휴지통의 글은 빠진다.
// positions: [{group_id, draft_id, position}]. 정한 자리부터 놓고, 자리가 없는 글(새로 든 글)은 뒤에 먼저 쓴 글부터.
export function groupPosts(group, links, drafts, positions = []) {
  const inside = new Set(links.filter(link => link.group_id === group.id).map(link => link.draft_id));
  const place = new Map(positions.filter(row => row.group_id === group.id).map(row => [row.draft_id, row.position]));
  const at = draft => place.get(draft.id) ?? Number.MAX_SAFE_INTEGER;
  return drafts.filter(draft => inside.has(draft.id) && !draft.trashed_at)
    .sort((a, b) => at(a) - at(b) || new Date(a.created_at) - new Date(b.created_at) || a.id.localeCompare(b.id));
}
export const groupKinds = [{value:'project', label:'프로젝트'}, {value:'series', label:'시리즈'}];
export const kindName = type => groupKinds.find(kind => kind.value === type)?.label ?? '묶음';
// 글은 시리즈 한 곳에만 든다. 새 시리즈(newId)에 넣을 때 지금 든 다른 시리즈에서는 뺀다.
// inside: 글이 든 묶음 번호. decisions: [{id, included}] 아직 저장하지 않은 것
export function intoNewSeries(groups, inside, decisions, newId) {
  const now = new Set(inside);
  for (const {id, included} of decisions) included ? now.add(id) : now.delete(id);
  const left = new Set(groups.filter(group => group.type === 'series' && group.id !== newId && now.has(group.id)).map(group => group.id));
  return [...decisions.filter(({id}) => !left.has(id)), ...[...left].map(id => ({id, included:false})), {id:newId, included:true}];
}
// 찾는 말이 든 줄. words(row): 그 줄에서 찾아볼 말들. 대소문자와 띄어쓰기는 보지 않는다.
export function matching(rows, term, words) {
  const key = value => String(value).normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const wanted = key(term);
  return wanted ? rows.filter(row => words(row).some(word => key(word).includes(wanted))) : rows;
}
// 저장할 줄. ids: 화면에 놓인 차례의 글 번호
export const positionRows = (groupId, ids) => ids.map((draft_id, i) => ({group_id:groupId, draft_id, position:i + 1}));
// 목록에서 한 줄을 한 칸 옮긴다. step: -1 위, 1 아래. 끝이면 그대로
export function moved(ids, id, step) {
  const from = ids.indexOf(id), to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return ids;
  const next = [...ids];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}
