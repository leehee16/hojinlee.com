import test from 'node:test';
import assert from 'node:assert/strict';
import { cards, mostCards, readReply, sampleReply } from '../app/cards/index.js';

test('카드마다 설명과 입력 형식이 있고, 예시 데이터가 그 형식에 맞는다', () => {
  assert.ok(cards.every(card => card.key && card.title && card.about && card.input.type === 'object'));
  const {cards:shown, problems, sample} = readReply(sampleReply);
  assert.deepEqual(problems, []);
  assert.deepEqual(shown.map(({card}) => card), cards.map(({key}) => key));
  assert.equal(sample, true);
});

test('대답은 JSON으로 오가도 같다', () => {
  assert.deepEqual(readReply(JSON.parse(JSON.stringify(sampleReply))), readReply(sampleReply));
});

test('틀린 카드는 빼고 까닭을 남기며, 맞는 카드는 그대로 띄운다', () => {
  const inbox = {card:'inbox', data:{items:[{kind:'글', title:'제목', when:'방금'}]}};
  const {cards:shown, problems} = readReply({cards:[
    {card:'weather', data:{}},
    {card:'quota'},
    {card:'quota', data:{windows:[{name:'한도', left:120}], used:[1, 2]}},
    {card:'quota', data:{windows:[{name:'한도', left:NaN}], used:[1, 2]}},
    {card:'inbox', data:{items:[{kind:'글', when:'방금'}]}},
    {card:'inbox', data:{items:[], html:'<b>'}},
    {card:'footprints', data:{days:[{name:'1일', places:[[1, 2, 3]]}]}},
    inbox,
  ]});
  assert.deepEqual(shown, [inbox]);
  assert.equal(problems.length, 7);
  assert.match(problems[2], /quota\.windows\[0\]\.left/);
});

test('대답이 아닌 것에는 카드가 없고, 정한 장수까지만 띄운다', () => {
  for (const reply of [null, undefined, '글', {}, {cards:'글'}, {cards:[null]}]) assert.equal(readReply(reply).cards.length, 0);
  assert.equal(readReply({cards:[...sampleReply.cards, ...sampleReply.cards]}).cards.length, mostCards);
});
