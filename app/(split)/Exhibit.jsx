'use client';
// 왼쪽에 넣은 것과 그 대답을 오른쪽 무대에 나오게 둘 사이에서 들고 있는 것. 이 화면에만 있고 저장하지 않는다. 대답을 받아 오는 것은 ask.js.
import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {homeTiles} from '../../admin/home-tiles.js';
import {filled, inputOf} from '../inputs/index.js';
import {ask} from './ask.js';

const Exhibit = createContext(null);
export const useExhibit = () => useContext(Exhibit);
export const tileAt = path => homeTiles.find(tile => path.startsWith('/features/' + tile.key));
// 카드의 무대가 있는 주소: 홈과 기능. 글에는 없다.
export const onStage = path => path === '/' || path.startsWith('/features/');

export function ExhibitProvider({children}) {
  const tile = tileAt(usePathname());
  const [tool, setTool] = useState(null); // 왼쪽에 놓인 입력 {input, data}. 처음에는 연필뿐이다
  const [entry, setEntry] = useState(null); // 넣은 것 {input, value}. 연필로 쓴 글은 놓인 입력이 무엇이든 text다
  const [reply, setReply] = useState(null);
  const [state, setState] = useState('idle'); // idle, waiting, failed
  const sending = useRef(null);

  // 넣은 것을 고치면 앞의 물음은 거두고, 대답도 내린다. live인 입력은 대답으로 온 카드를 움직이는 것이라 그대로 둔다.
  const write = useCallback((input, value) => {
    sending.current?.abort();
    sending.current = null;
    setEntry({input, value}); setState('idle');
    if (!inputOf(input)?.live) setReply(null);
  }, []);
  const clear = useCallback(() => {
    sending.current?.abort();
    sending.current = null;
    setTool(null); setEntry(null); setReply(null); setState('idle');
  }, []);

  const send = useCallback(async () => {
    if (!filled(entry) || sending.current) return;
    const request = sending.current = new AbortController();
    setState('waiting');
    try {
      const next = await ask(entry, request.signal);
      if (request.signal.aborted) return;
      setReply(next); setState('idle');
      if (next.input !== undefined) {
        const value = next.input ? inputOf(next.input.input).start?.(next.input.data) : undefined;
        setTool(next.input); setEntry(value === undefined ? null : {input:next.input.input, value});
      }
    } catch {
      if (request.signal.aborted) return;
      setState('failed');
    }
    sending.current = null;
  }, [entry]);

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

  const value = useMemo(() => ({tool, entry, reply, state, write, clear, send}), [tool, entry, reply, state, write, clear, send]);
  return <Exhibit.Provider value={value}>{children}</Exhibit.Provider>;
}
