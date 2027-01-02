'use client';
import Link from 'next/link';
import {usePathname, useRouter} from 'next/navigation';
import {useState} from 'react';
import {sampleReply} from '../cards/index.js';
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
  const {text, picked, reply, show, clear} = useExhibit(), path = usePathname(), router = useRouter();
  const [asked, setAsked] = useState(false); // 대시보드를 부른 적이 있는지
  const now = text.trim() || reply ? null : tileAt(path)?.key;
  // 대시보드는 홈의 무대에 뜬다. 다른 주소에 있었으면 홈으로 간다.
  const dashboard = () => { show(sampleReply); setAsked(true); if (path !== '/') router.push('/', {scroll:false}); };
  return <ul className="asks" aria-label="말 걸기">
    <li><button type="button" className="ask-pick" data-picked={asked || undefined} aria-pressed={Boolean(reply && !text.trim())} onClick={dashboard}>대시보드 좀 보여 줘</button></li>
    {tiles.map(({key, ask}) => <li key={key}><Link className="ask-pick" href={'/features/' + key + '/'} scroll={false} onClick={clear}
      data-picked={picked.includes(key) || undefined} aria-current={now === key ? 'page' : undefined}>{ask}</Link></li>)}
  </ul>;
}
