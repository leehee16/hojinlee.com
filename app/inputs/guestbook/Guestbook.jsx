'use client';
import {sendOnEnter} from '../text/Text';
import './guestbook.css';

export const lineLimit = 40;

// 방명록: 책장이 촤르륵 넘어간 뒤 오른쪽 쪽에 한 줄을 적는다.
export default function Guestbook({value = '', onChange}) {
  return <div className="book">
    <div className="book-page" aria-hidden="true"><b>방명록</b></div>
    <label className="book-page">
      <span>한 줄 남겨 주세요</span>
      <input value={value} maxLength={lineLimit} autoComplete="off" enterKeyHint="send" aria-label="방명록 한 줄" onChange={event => onChange(event.target.value)} onKeyDown={sendOnEnter}/>
      <small>{value.length}/{lineLimit}</small>
    </label>
    {[0, 1, 2, 3, 4].map(i => <i key={i} className="book-leaf" style={{'--turn':i}} aria-hidden="true"/>)}
  </div>;
}

export function GuestbookShown({value}) {
  return <figure className="book-shown"><blockquote>{value.trim()}</blockquote><figcaption>방명록</figcaption></figure>;
}
