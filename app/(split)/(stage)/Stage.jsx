'use client';
import {usePathname} from 'next/navigation';
import {filled} from '../../inputs/index.js';
import {EntryView} from '../../inputs/InputView';
import CardBack from '../CardBack';
import CardRing from '../CardRing';
import {tileAt, useExhibit} from '../Exhibit';
import Board from './Board';

// 카드가 도는 무대. 대답으로 온 카드, 넣은 것, 주소로 연 기능 차례로 하나가 앞으로 나오고, 나머지는 뒤에서 계속 돈다.
export default function Stage({children}) {
  const {entry, reply, state, write, clear} = useExhibit(), feature = Boolean(tileAt(usePathname()));
  // 날짜 띠와 날짜가 있는 카드는 어느 쪽을 움직여도 같이 움직인다.
  const day = entry?.input === 'days' ? {value:entry.value, set:value => write('days', value)} : null;
  const front = reply?.cards?.length ? <Board reply={reply} day={day} onClose={clear}/>
    : filled(entry) ? <article className="open-card entry-card" aria-label="내가 넣은 것" aria-busy={state === 'waiting'}><EntryView entry={entry}/><CardBack/></article> : feature && children;
  return <>
    <div className="stage" data-open={front ? '' : undefined}>
      <CardRing/>
      {front}
    </div>
    {!feature && children}
  </>;
}
