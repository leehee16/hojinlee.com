// 대답으로 띄우는 카드의 목록과 입구. 화면 없이 Node에서도 읽힌다. 그리는 것은 CardView.jsx.
// 대답 하나: {say:'얼굴의 한마디', cards:[{card:'quota', data:{…}}], sample:예시 데이터인지}
// 버튼이든 LLM이든 이 모양으로 넘기면 된다. LLM에게는 카드마다의 key, about, input(JSON Schema)을 도구로 알려 준다.
// 새 카드: 폴더에 spec.js와 화면을 만들고 아래 목록과 CardView.jsx에 한 줄씩 더한다.
import {problemOf} from './check.js';
import quota from './quota/spec.js';
import footprints from './footprints/spec.js';
import inbox from './inbox/spec.js';

export const cards = [quota, footprints, inbox];
export const mostCards = 3;
const byKey = new Map(cards.map(spec => [spec.key, spec]));

// 밖에서 온 대답을 검사한다. 형식에 맞는 카드만 남기고, 버린 까닭은 problems에 적는다.
export function readReply(reply) {
  const good = [], problems = [];
  for (const call of Array.isArray(reply?.cards) ? reply.cards : []) {
    const spec = byKey.get(call?.card);
    const problem = !spec ? '없는 카드: ' + call?.card : good.length === mostCards ? '카드는 ' + mostCards + '장까지 띄운다' : problemOf(spec.input, call.data, spec.key);
    if (problem) problems.push(problem); else good.push({card:spec.key, data:call.data});
  }
  return {say:typeof reply?.say === 'string' ? reply.say.slice(0, 20) : '', sample:reply?.sample === true, cards:good, problems};
}

// 지금 띄우는 모형: 카드마다의 예시 데이터를 모은 대답
export const sampleReply = {say:'세 장 띄웠어요', sample:true, cards:cards.map(({key, sample}) => ({card:key, data:sample}))};
