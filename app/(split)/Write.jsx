'use client';
import {usePathname} from 'next/navigation';
import {onStage, useExhibit} from './Exhibit';

const textLimit = 200;
const notes = {waiting:'기다리는 중…', failed:'대답을 받지 못했어요. 다시 보내 주세요.'};

// 쓰는 자리. 쓰는 대로 오른쪽 카드에 걸리고, 보내면 대답이 무대에 뜬다. Enter는 보내기, Shift+Enter는 줄바꿈.
export default function Write() {
  const {text, state, write, send} = useExhibit();
  if (!onStage(usePathname())) return null;
  // 한글을 짓는 중의 Enter는 글자를 맺는 것이라 보내지 않는다.
  const enter = event => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    event.currentTarget.form.requestSubmit();
  };
  const submit = event => {
    event.preventDefault();
    // 휴대폰에서는 키보드를 내려 무대가 보이게 한다.
    if (matchMedia('(pointer:coarse)').matches) document.activeElement?.blur();
    void send();
  };
  return <form className="write" onSubmit={submit}>
    <textarea value={text} maxLength={textLimit} placeholder="메시지 입력" aria-label="메시지" enterKeyHint="send" onChange={event => write(event.target.value)} onKeyDown={enter}/>
    <div className="write-foot">
      <p role="status">{notes[state]}</p>
      <button type="submit" aria-label="보내기" disabled={!text.trim() || state === 'waiting'}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
    </div>
  </form>;
}
