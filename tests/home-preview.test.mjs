import test from 'node:test';
import assert from 'node:assert/strict';
import { leadCount, leadOf } from '../lib/post-lead.js';
import { homeTiles, isPublicTile } from '../admin/home-tiles.js';
import { listDay } from '../app/design/card-day.js';

test('글의 앞부분은 글자가 든 보통 문단만 고른다', () => {
  assert.deepEqual(leadOf({html:'<h2>제목</h2>\n<p>첫 <b>문단</b></p>\n<p><img src="a.png"></p><pre>코드</pre><p>둘째</p>'}), ['첫 <b>문단</b>', '둘째']);
  assert.deepEqual(leadOf({paragraphs:[{question:'질문'}, {html:'<p>답</p>'}, {html:'<p><span class="katex">x</span></p>'}]}), ['답']);
  assert.equal(leadOf({html:'<p>글</p>'.repeat(9)}).length, leadCount);
});

test('기능마다 설명이 있고, 공개 기능은 전체 글뿐이다', () => {
  assert.ok(homeTiles.every(tile => tile.about));
  assert.deepEqual(homeTiles.filter(isPublicTile).map(tile => tile.key), ['notes']);
});

test('기능마다 고르는 말과 얼굴의 한마디가 있다', () => {
  assert.ok(homeTiles.every(tile => tile.ask && tile.say));
});

test('목록의 날짜는 서울 날짜를 두 자리로 채운다', () => {
  assert.equal(listDay('2026-12-08T15:00:00Z'), '2026.12.09');
});
