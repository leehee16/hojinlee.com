// 넣은 것({input, value})을 받아 대답을 돌려주는 곳. LLM은 이 함수 안에만 잇는다.
// 대답: {say, cards:[{card, data}], input:{input, data}}. 모두 없어도 된다. input은 왼쪽에 놓을 다음 입력이다. null이면 입력칸을 비우고, 없으면 지금 것을 그대로 둔다.
// tool은 지금 놓여 있는 입력이다. 아직 이은 LLM이 없어 아래 시험 명령 말고는 빈 대답을 돌려준다.
import {inputs} from '../inputs/index.js';

export const testCommand = '/input_test';

// 날짜 띠에 줄 오늘까지의 이레
const lastDays = (today = new Date()) => Array.from({length:7}, (_, i) => {
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + i);
  return (day.getMonth() + 1) + '월 ' + day.getDate() + '일';
});

// 시험: 목록의 입력을 차례로 하나씩 놓는다. 끝이면 null.
export function testStep(step) {
  const input = inputs[step];
  return input ? {input:input.key, data:input.key === 'days' ? {days:lastDays()} : undefined, step, request:testCommand} : null;
}

export async function ask(entry, signal, tool) {
  if (entry.input === 'text' && entry.value.trim() === testCommand) return {input:testStep(0)};
  if (tool?.step !== undefined && entry.input === tool.input) return {input:testStep(tool.step + 1)};
  return {};
}
