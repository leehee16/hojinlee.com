'use client';
import {usePathname} from 'next/navigation';
import CardRing from '../CardRing';
import {tileAt, useExhibit} from '../Exhibit';

// 짧은 글은 크게, 긴 글은 카드에 들어가게 작게 건다.
const sizeOf = text => text.length <= 12 ? 'large' : text.length <= 48 ? 'middle' : 'small';

// 카드가 도는 무대. 글을 쓰거나 기능을 고르면 한 장이 앞으로 나와 펼쳐지고, 나머지는 뒤에서 계속 돈다.
export default function Stage({children}) {
  const text = useExhibit().text.trim(), feature = Boolean(tileAt(usePathname()));
  return <>
    <div className="stage" data-open={text || feature ? '' : undefined}>
      <CardRing/>
      {text ? <article className="open-card text-card" aria-label="내가 쓴 글"><p data-size={sizeOf(text)}>{text}</p></article> : feature && children}
    </div>
    {!feature && children}
  </>;
}
