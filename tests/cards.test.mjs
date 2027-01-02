import test from 'node:test';
import assert from 'node:assert/strict';
import { cards } from '../app/cards/index.js';
import { ask } from '../app/(split)/ask.js';

test('카드마다 이름과 설명이 있고, 예시 데이터에 꼭 있어야 할 값이 있다', () => {
  assert.equal(new Set(cards.map(card => card.key)).size, cards.length);
  for (const {key, title, about, input, sample} of cards) {
    assert.ok(key && title && about);
    assert.ok(input.required.every(name => name in sample), key);
  }
});

test('보내면 예시라고 표시한 카드가 돌아온다', async () => {
  const reply = await ask('아무 글');
  assert.equal(reply.sample, true);
  assert.deepEqual(reply.cards.map(({card}) => card), cards.map(({key}) => key));
});
