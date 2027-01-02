'use client';
import {useState} from 'react';
import './inbox.css';

// 읽은 표시는 이 화면에만 남는다.
export default function Inbox({title, data:{items}}) {
  const [read, setRead] = useState(() => items.map(item => !item.unread)), left = read.filter(done => !done).length;
  return <>
    <h2>{title}{left > 0 && <span className="dash-count" aria-label={'안 읽음 ' + left}> {left}</span>}</h2>
    <ul className="dash-lines">{items.map((item, i) => <li key={i}>
      <button type="button" aria-pressed={read[i]} aria-label={`${item.kind}, ${item.title}, ${item.when}, 읽음`} onClick={() => setRead(list => list.map((done, k) => k === i ? !done : done))}>
        <small><span>{item.kind}</span>{item.when}</small>
        <b>{item.title}</b>
      </button>
    </li>)}</ul>
  </>;
}
