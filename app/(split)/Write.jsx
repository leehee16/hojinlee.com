'use client';
import {usePathname} from 'next/navigation';
import {useEffect, useState} from 'react';
import InputView from '../inputs/InputView';
import {onStage, useExhibit} from './Exhibit';
import Pencil from './Pencil';
import SendButton from './SendButton';

const notes = {waiting:'기다리는 중…', failed:'대답을 받지 못했어요. 다시 보내 주세요.'};

// 입력칸. 대답이 정한 입력이 놓이고, 처음에는 글 칸이다. 글 칸이 아닐 때는 아래 연필로 글을 쓴다.
export default function Write() {
  const {tool, entry, state, write, send} = useExhibit();
  const [writing, setWriting] = useState(false);
  useEffect(() => setWriting(false), [tool]);
  if (!onStage(usePathname())) return null;
  const submit = event => {
    event.preventDefault();
    // 휴대폰에서는 키보드를 내려 무대가 보이게 한다.
    if (matchMedia('(pointer:coarse)').matches) document.activeElement?.blur();
    void send();
  };
  return <form className="write" onSubmit={submit}>
    <InputView key={tool.input} {...tool} value={entry?.input === tool.input ? entry.value : undefined} onChange={value => write(tool.input, value)}/>
    <div className="write-foot" data-writing={writing || undefined}>
      {tool.input !== 'text' && <div className="foot-pencil"><Pencil writing={writing} setWriting={setWriting}/></div>}
      <p role="status">{notes[state]}</p>
      <SendButton/>
    </div>
  </form>;
}
