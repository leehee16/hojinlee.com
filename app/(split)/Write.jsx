'use client';
import {usePathname} from 'next/navigation';
import InputView from '../inputs/InputView';
import {inputOf, inputs} from '../inputs/index.js';
import {onStage, useExhibit} from './Exhibit';
import SendButton from './SendButton';

const notes = {waiting:'기다리는 중…', failed:'대답을 받지 못했어요. 다시 보내 주세요.'};

// 대답이 정한 입력이 놓이는 곳. 놓인 것이 없으면 비어 있다. 글은 아래 알약의 연필로 쓴다(SplitList.jsx).
export default function Write() {
  const {tool, entry, state, write, clear, skip, send} = useExhibit();
  if (!onStage(usePathname()) || !tool) return null;
  const submit = event => {
    event.preventDefault();
    // 휴대폰에서는 키보드를 내려 무대가 보이게 한다.
    if (matchMedia('(pointer:coarse)').matches) document.activeElement?.blur();
    void send();
  };
  const testing = tool.step !== undefined;
  const title = inputOf(tool.input).title;
  // 입력과 그 요청은 한 덩어리다: 위는 쓰는 곳, 아래 띠는 어떤 요청으로 붙었는지와 할 일.
  return <form className="write" onSubmit={submit}>
    <div className="ask">
      <InputView key={tool.input} {...tool} value={entry?.input === tool.input ? entry.value : undefined} onChange={value => write(tool.input, value)}/>
      <div className="write-foot">
        <p role="status">
          <small>{notes[state] ?? (testing ? title + ' ' + (tool.step + 1) + '/' + inputs.length : title) + ' · 요청'}</small>
          <b>{tool.request}</b>
        </p>
        {testing && <button type="button" className="button button-small button-quiet" onClick={skip}>다음</button>}
        <button type="button" className="ask-close" aria-label="닫기" onClick={clear}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
        <SendButton/>
      </div>
    </div>
  </form>;
}
