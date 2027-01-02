import test from 'node:test';
import assert from 'node:assert/strict';
import { cards } from '../app/cards/index.js';
import { filled, inputOf, inputs } from '../app/inputs/index.js';
import { ask } from '../app/(split)/ask.js';

test('카드마다 이름과 설명이 있고, 예시 데이터에 꼭 있어야 할 값이 있다', () => {
  assert.equal(new Set(cards.map(card => card.key)).size, cards.length);
  for (const {key, title, about, input, sample} of cards) {
    assert.ok(key && title && about);
    assert.ok(input.required.every(name => name in sample), key);
  }
});

test('무엇을 보내도 예시라고 표시한 카드와 띄울 수 있는 다음 입력이 온다', async () => {
  const seen = [];
  for (let input = 'text'; input;) {
    const reply = await ask({input, value:'아무것'});
    assert.equal(reply.sample, true);
    assert.deepEqual(reply.cards.map(({card}) => card), cards.map(({key}) => key));
    input = reply.input?.input;
    if (!input) break;
    const spec = inputOf(input);
    assert.ok(spec, input);
    if (spec.start) assert.ok(spec.start(reply.input.data));
    seen.push(input);
  }
  assert.deepEqual(seen.toSorted(), inputs.map(({key}) => key).toSorted());
});

test('빈 것은 보낼 것이 아니다', () => {
  for (const entry of [null, {input:'text', value:' '}, {input:'pen', value:[]}, {input:'file'}]) assert.equal(filled(entry), false);
  for (const entry of [{input:'text', value:'글'}, {input:'pen', value:[[[1, 1]]]}, {input:'file', value:{name:'a'}}]) assert.equal(filled(entry), true);
});
