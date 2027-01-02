'use client';
import {usePathname} from 'next/navigation';
import CardRing from '../CardRing';
import {tileAt, useExhibit} from '../Exhibit';
import Board from './Board';

// 짧은 글은 크게, 긴 글은 카드에 들어가게 작게 건다.
const sizeOf = text => text.length <= 12 ? 'large' : text.length <= 48 ? 'middle' : 'small';

// 카드가 도는 무대. 대답으로 온 카드, 쓴 글, 주소로 연 기능 차례로 하나가 앞으로 나오고, 나머지는 뒤에서 계속 돈다.
export default function Stage({children}) {
  const {text:typed, reply, state, clear} = useExhibit(), text = typed.trim(), feature = Boolean(tileAt(usePathname()));
  const front = reply?.cards?.length ? <Board reply={reply} onClose={clear}/>
    : text ? <article className="open-card text-card" aria-label="내가 쓴 글" aria-busy={state === 'waiting'}><p data-size={sizeOf(text)}>{text}</p></article> : feature && children;
  return <>
    <div className="stage" data-open={front ? '' : undefined}>
      <CardRing/>
      {front}
    </div>
    {!feature && children}
  </>;
}
