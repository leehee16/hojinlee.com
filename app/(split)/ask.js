import {cards} from '../cards/index.js';

const days = cards.find(card => card.key === 'footprints').sample.days.map(day => day.name);
const order = ['text', 'days', 'pen', 'file'];

// 넣은 것({input, value})을 받아 대답을 돌려주는 곳. LLM은 이 함수 안에만 잇는다.
// 대답: {say, cards:[{card, data}], input:{input, data}}. input은 왼쪽에 놓을 다음 입력이다. null이면 입력칸을 비우고, 없으면 지금 것을 그대로 둔다.
// 지금은 무엇을 보내도 모형 카드들과, 차례로 바뀌는 다음 입력을 돌려준다.
export async function ask(entry, signal) {
  const next = order[order.indexOf(entry.input) + 1];
  return {sample:true, cards:cards.map(({key, sample}) => ({card:key, data:sample})), input:next ? {input:next, data:next === 'days' ? {days} : {}} : null};
}
