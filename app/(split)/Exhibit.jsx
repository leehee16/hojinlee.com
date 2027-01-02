'use client';
// 왼쪽에 넣은 것과 그 대답을 오른쪽 무대에 나오게 둘 사이에서 들고 있는 것. 이 화면에만 있고 저장하지 않는다. 대답을 받아 오는 것은 ask.js.
import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {homeTiles} from '../../admin/home-tiles.js';
import {filled, forModel, inputOf} from '../inputs/index.js';
import {ask, testStep} from './ask.js';

const Exhibit = createContext(null);
export const useExhibit = () => useContext(Exhibit);
export const tileAt = path => homeTiles.find(tile => path.startsWith('/features/' + tile.key));
// 카드의 무대가 있는 주소: 홈과 기능. 글에는 없다.
export const onStage = path => path === '/' || path.startsWith('/features/');

export function ExhibitProvider({children}) {
  const tile = tileAt(usePathname());
  const [tool, setTool] = useState(null); // 왼쪽에 놓인 입력 {input, data, request, step}. request는 이 입력을 붙인 요청, step은 시험의 차례. 처음에는 연필뿐이다
  const [entry, setEntry] = useState(null); // 넣고 있는 것 {input, value}. 연필로 쓴 글은 놓인 입력이 무엇이든 text다. 보내기 전에는 무대에 나오지 않는다
  const [sent, setSent] = useState(null); // 보낸 것 {input, value, id}. 무대의 카드에 걸린다
  const [reply, setReply] = useState(null);
  const [state, setState] = useState('idle'); // idle, waiting, failed
  const sending = useRef(null);

  // 새로 넣기 시작하면 앞의 물음은 거둔다. 무대는 다음에 보낼 때까지 그대로다.
  const write = useCallback((input, value) => {
    sending.current?.abort();
    sending.current = null;
    setEntry({input, value}); setState('idle');
  }, []);
  const clear = useCallback(() => {
    sending.current?.abort();
    sending.current = null;
    setTool(null); setEntry(null); setSent(null); setReply(null); setState('idle');
  }, []);

  // 배너에서 골라 써보는 입력. 같은 것을 다시 골라도 새로 놓아, 휴대폰에서 내린 시트가 다시 올라온다.
  const open = useCallback(input => { clear(); setTool({input, request:'배너 미리 써보기'}); }, [clear]);

  const place = useCallback((next, request) => {
    const value = next ? inputOf(next.input).start?.(next.data) : undefined;
    setTool(next && {request, ...next}); setEntry(value === undefined ? null : {input:next.input, value});
  }, []);
  // 시험 중에는 넣지 않고도 다음 입력으로 넘긴다.
  const skip = useCallback(() => {
    sending.current?.abort();
    sending.current = null;
    place(testStep(tool.step + 1)); setState('idle');
  }, [tool, place]);

  const send = useCallback(async () => {
    if (!filled(entry) || sending.current) return;
    const request = sending.current = new AbortController();
    // /로 시작하는 글은 명령이라 카드에 걸지 않는다.
    const command = entry.input === 'text' && entry.value.trim().startsWith('/');
    if (!command) setSent(was => ({...entry, id:(was?.id ?? 0) + 1}));
    setReply(null); setState('waiting');
    try {
      const next = await ask(forModel(entry), request.signal, tool);
      if (request.signal.aborted) return;
      setReply(next); setState('idle');
      if (next.input !== undefined) place(next.input, entry.input === 'text' ? entry.value.trim() : tool?.request);
      else if (entry.input === 'text') setEntry(null);
    } catch {
      if (request.signal.aborted) return;
      setState('failed');
    }
    sending.current = null;
  }, [entry, tool, place]);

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

  const value = useMemo(() => ({tool, entry, sent, reply, state, write, clear, open, skip, send}), [tool, entry, sent, reply, state, write, clear, open, skip, send]);
  return <Exhibit.Provider value={value}>{children}</Exhibit.Provider>;
}
