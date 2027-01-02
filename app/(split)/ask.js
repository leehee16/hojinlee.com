import {cards} from '../cards/index.js';

// 보낸 글을 받아 대답을 돌려주는 곳. LLM은 이 함수 안에만 잇는다.
// 지금은 무엇을 보내도 예시 데이터를 담은 모형 카드들을 돌려준다.
export async function ask(text, signal) {
  return {sample:true, cards:cards.map(({key, sample}) => ({card:key, data:sample}))};
}
