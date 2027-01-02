// 넣은 것({input, value})을 받아 대답을 돌려주는 곳. LLM은 이 함수 안에만 잇는다.
// 대답: {say, cards:[{card, data}], input:{input, data}}. 모두 없어도 된다. input은 왼쪽에 놓을 다음 입력이다. null이면 입력칸을 비우고, 없으면 지금 것을 그대로 둔다.
// 아직 이은 것이 없어 빈 대답을 돌려준다. 넣은 것이 걸린 카드만 무대에 남는다.
export async function ask(entry, signal) {
  return {};
}
