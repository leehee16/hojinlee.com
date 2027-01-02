import test from 'node:test';
import assert from 'node:assert/strict';
import { siteHeader } from '../lib/site-header.js';

test('세 줄 메뉴는 로그인 화면과 작업공간에만 있다', () => {
  for (const active of ['홈', '전체 글', undefined]) assert.ok(!siteHeader(active).includes('menu-open'));
  for (const active of ['로그인', '작업일지']) assert.ok(siteHeader(active).includes('menu-open'));
});

test('로고는 현재 영역의 첫 화면으로 이동한다', () => {
  for (const active of ['홈', '전체 글', '로그인', undefined])
    assert.ok(siteHeader(active).includes('class="brand" aria-label="홈" href="/"'));
  for (const active of ['작업공간', '글', '작업일지'])
    assert.ok(siteHeader(active).includes('class="brand" aria-label="작업공간" href="/workspace/"'));
});
