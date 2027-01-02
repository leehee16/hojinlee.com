import test from 'node:test';
import assert from 'node:assert/strict';
import { cards } from '../app/cards/index.js';
import { filled, forModel, inputs } from '../app/inputs/index.js';
import { ask } from '../app/(split)/ask.js';

test('카드마다 이름과 설명이 있고, 예시 데이터에 꼭 있어야 할 값이 있다', () => {
  assert.equal(new Set(cards.map(card => card.key)).size, cards.length);
  for (const {key, title, about, input, sample} of cards) {
    assert.ok(key && title && about);
    assert.ok(input.required.every(name => name in sample), key);
  }
});

test('LLM을 잇기 전에는 무엇을 보내도 지어낸 카드나 입력이 오지 않는다', async () => {
  for (const input of ['text', 'days', 'pen', 'file']) assert.deepEqual(await ask({input, value:'아무것'}), {});
});

test('빈 것은 보낼 것이 아니다', () => {
  for (const entry of [null, {input:'text', value:' '}, {input:'pen', value:[]}, {input:'file'}]) assert.equal(filled(entry), false);
  for (const entry of [{input:'text', value:'글'}, {input:'pen', value:[[[1, 1]]]}, {input:'file', value:{name:'a'}}]) assert.equal(filled(entry), true);
});

test('비밀 글의 값은 LLM에게 넘기지 않는다', () => {
  assert.deepEqual(forModel({input:'secret', value:'열쇠'}), {input:'secret', hidden:true});
  assert.deepEqual(forModel({input:'text', value:'안녕'}), {input:'text', value:'안녕'});
});

test('/input_test는 목록의 입력을 하나씩 놓고 끝나면 비운다', async () => {
  let {input:tool} = await ask({input:'text', value:'/input_test'});
  const seen = [];
  while (tool) {
    seen.push(tool.input);
    ({input:tool} = await ask({input:tool.input, value:'x'}, undefined, tool));
  }
  assert.deepEqual(seen, inputs.map(input => input.key));
});
