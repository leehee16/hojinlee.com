'use client';
// 왼쪽에서 쓴 글과 그 대답을 오른쪽 무대에 나오게 둘 사이에서 들고 있는 것. 이 화면에만 있고 저장하지 않는다. 대답을 받아 오는 것은 ask.js.
import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {homeTiles} from '../../admin/home-tiles.js';
import {ask} from './ask.js';

const Exhibit = createContext(null);
export const useExhibit = () => useContext(Exhibit);
export const tileAt = path => homeTiles.find(tile => path.startsWith('/features/' + tile.key));
// 카드의 무대가 있는 주소: 홈과 기능. 글에는 없다.
export const onStage = path => path === '/' || path.startsWith('/features/');

export function ExhibitProvider({children}) {
  const tile = tileAt(usePathname());
  const [text, setText] = useState('');
  const [reply, setReply] = useState(null);
  const [state, setState] = useState('idle'); // idle, waiting, failed
  const sending = useRef(null);

  // 글을 고치면 앞의 물음과 대답은 내린다.
  const write = useCallback(next => {
    sending.current?.abort();
    sending.current = null;
    setText(next); setReply(null); setState('idle');
  }, []);
  const clear = useCallback(() => write(''), [write]);

  const send = useCallback(async () => {
    const asked = text.trim();
    if (!asked || sending.current) return;
    const request = sending.current = new AbortController();
    setReply(null); setState('waiting');
    try {
      const next = await ask(asked, request.signal);
      if (request.signal.aborted) return;
      setReply(next); setState('idle');
    } catch {
      if (request.signal.aborted) return;
      setState('failed');
    }
    sending.current = null;
  }, [text]);

  useEffect(() => { if (tile) clear(); }, [tile, clear]);
  useEffect(() => () => sending.current?.abort(), []);

  // LLM의 한마디는 맨 위 말풍선에 나온다. 말풍선은 서버가 그린 헤더 안에 있어 글자만 바꾸고, 대답을 내리면 되돌린다.
  const say = reply?.say;
  useEffect(() => {
    const bubble = say && document.querySelector('.split .greeting-text');
    if (!bubble) return;
    const before = bubble.textContent;
    bubble.textContent = say;
    return () => { bubble.textContent = before; };
  }, [say]);

  const value = useMemo(() => ({text, reply, state, write, clear, send}), [text, reply, state, write, clear, send]);
  return <Exhibit.Provider value={value}>{children}</Exhibit.Provider>;
}
