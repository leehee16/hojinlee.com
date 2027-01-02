'use client';
import {useRef} from 'react';
import {flushSync} from 'react-dom';
import {sendOnEnter, textLimit} from '../inputs/text/Text';
import {useExhibit} from './Exhibit';

// 연필과, 누르면 그 옆으로 길어지는 글 칸. 어떤 입력이 놓여 있어도 글을 쓸 수 있게 한다.
export default function Pencil({writing, setWriting}) {
  const {entry, write} = useExhibit(), area = useRef(null), pencil = useRef(null);
  const toggle = () => {
    flushSync(() => setWriting(!writing));
    area.current?.focus({preventScroll:true}); // 누른 바로 그때 옮겨야 휴대폰에서 키보드가 올라온다
  };
  const keys = event => {
    if (event.key === 'Escape') { event.stopPropagation(); setWriting(false); pencil.current.focus({preventScroll:true}); }
    else sendOnEnter(event);
  };
  return <>
    <button type="button" className="pencil" ref={pencil} aria-label={writing ? '글 칸 접기' : '글쓰기'} aria-expanded={writing} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z M14.5 6l3.5 3.5"/></svg>
    </button>
    {writing && <textarea className="pencil-text" ref={area} rows={1} value={entry?.input === 'text' ? entry.value : ''} maxLength={textLimit} placeholder="메시지 입력" aria-label="메시지" enterKeyHint="send"
      onChange={event => write('text', event.target.value)} onKeyDown={keys}/>}
  </>;
}
