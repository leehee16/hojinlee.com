'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {onStage, tileAt, useExhibit} from './Exhibit';

export const textLimit = 200;

// 쓰는 자리. 보내기가 없다. 쓰는 대로 오른쪽 카드에 걸린다.
export function Write() {
  const {text, setText} = useExhibit();
  if (!onStage(usePathname())) return null;
  return <label className="write">
    <span className="sr">카드에 걸 글</span>
    <textarea value={text} maxLength={textLimit} placeholder="아무 말이나 적어 보세요" onChange={event => setText(event.target.value)}/>
  </label>;
}

// 방문자가 고르는 말. 아직 하지 않은 말은 흐리고, 한 말은 진하게 남아 다시 누르면 그 장면으로 돌아간다.
export default function Asks({tiles}) {
  const {text, setText, picked} = useExhibit(), now = text.trim() ? null : tileAt(usePathname())?.key;
  return <ul className="asks" aria-label="말 걸기">
    {tiles.map(({key, ask}) => <li key={key}><Link className="ask-pick" href={'/features/' + key + '/'} scroll={false} onClick={() => setText('')}
      data-picked={picked.includes(key) || undefined} aria-current={now === key ? 'page' : undefined}>{ask}</Link></li>)}
  </ul>;
}
