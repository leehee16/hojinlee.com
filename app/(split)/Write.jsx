'use client';
import {usePathname} from 'next/navigation';
import InputView from '../inputs/InputView';
import {onStage, useExhibit} from './Exhibit';
import SendButton from './SendButton';

const notes = {waiting:'기다리는 중…', failed:'대답을 받지 못했어요. 다시 보내 주세요.'};

// 대답이 정한 입력이 놓이는 곳. 놓인 것이 없으면 비어 있다. 글은 아래 알약의 연필로 쓴다(SplitList.jsx).
export default function Write() {
  const {tool, entry, state, write, clear, send} = useExhibit();
  if (!onStage(usePathname()) || !tool) return null;
  const submit = event => {
    event.preventDefault();
    // 휴대폰에서는 키보드를 내려 무대가 보이게 한다.
    if (matchMedia('(pointer:coarse)').matches) document.activeElement?.blur();
    void send();
  };
  return <form className="write" onSubmit={submit}>
    <InputView key={tool.input} {...tool} value={entry?.input === tool.input ? entry.value : undefined} onChange={value => write(tool.input, value)}/>
    <div className="write-foot">
      <p role="status">{notes[state]}</p>
      <button type="button" className="button button-small button-quiet" onClick={clear}>닫기</button>
      <SendButton/>
    </div>
  </form>;
}
