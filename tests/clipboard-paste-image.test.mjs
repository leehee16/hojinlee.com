// 이미지와 파일 이름 글자가 함께 오면 이미지를 저장한다.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { pastedFiles } from '../admin/shared/files/clipboard-files.js';

registerHooks({resolve:(name, from, next) => next(name.replace(/^\.\.\/\.\.\/design\//, '../../../app/design/'), from)});
const { readClipboard } = await import('../admin/features/clipboard/paste-button.js');

const image = {name:'image.png', type:'image/png'};
const data = text => ({files:[image], getData:() => text});

test('붙여넣기: 글이 그림 파일 이름 한 줄이면 이미지, 다른 글이면 글', () => {
  assert.deepEqual(pastedFiles(data('IMG_1234.JPG')), [image]);
  assert.deepEqual(pastedFiles(data('')), [image]);
  assert.deepEqual(pastedFiles(data('가\t나\n다\t라')), []);
  assert.deepEqual(pastedFiles(data('회의 메모')), []);
});

test('버튼으로 붙여넣기: 한 항목에 이름과 이미지가 같이 있어도 이미지를 고른다', async t => {
  const clip = text => ({read:async () => [{types:['text/plain', 'image/png'], getType:async type => new Blob([type === 'text/plain' ? text : 'x'], {type})}]});
  const kept = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  t.after(() => Object.defineProperty(globalThis, 'navigator', kept));
  const use = text => Object.defineProperty(globalThis, 'navigator', {value:{clipboard:clip(text)}, configurable:true});
  use('photo.jpeg');
  assert.equal((await readClipboard()).files.length, 1);
  use('회의 메모');
  assert.deepEqual(await readClipboard(), {text:'회의 메모', files:[]});
});
