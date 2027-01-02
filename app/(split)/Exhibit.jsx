'use client';
// 왼쪽에서 쓴 글이나 부른 카드가 오른쪽 무대에 나오게 둘 사이에서 들고 있는 것. 이 화면에만 있고 어디에도 보내거나 저장하지 않는다.
import {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {usePathname} from 'next/navigation';
import {homeTiles} from '../../admin/home-tiles.js';
import {readReply} from '../cards/index.js';

const Exhibit = createContext(null);
export const useExhibit = () => useContext(Exhibit);
export const tileAt = path => homeTiles.find(tile => path.startsWith('/features/' + tile.key));
// 카드의 무대가 있는 주소: 홈과 기능. 글에는 없다.
export const onStage = path => path === '/' || path.startsWith('/features/');

export function ExhibitProvider({children}) {
  const path = usePathname(), tile = tileAt(path);
  const [text, setText] = useState('');
  const [picked, setPicked] = useState([]);
  const [reply, setReply] = useState(null);

  // 무대에 카드를 띄우는 하나뿐인 입구. 대답의 모양은 app/cards/index.js에 있고, 버튼도 나중의 LLM도 이것을 부른다.
  // 그릴 카드가 없으면 무대를 그대로 둔다. 검사 결과를 돌려주므로 부른 쪽이 problems를 볼 수 있다.
  const show = useCallback(next => {
    const read = readReply(next);
    if (read.cards.length) { setText(''); setReply(read); }
    return read;
  }, []);
  const clear = useCallback(() => { setText(''); setReply(null); }, []);

  // 말을 고르면 쓰던 글은 내리고 그 카드를 펼친다.
  useEffect(() => {
    if (!tile) return;
    clear();
    setPicked(list => list.includes(tile.key) ? list : [...list, tile.key]);
  }, [tile, clear]);

  // 얼굴의 한마디는 맨 위 말풍선 하나에만 나온다. 말풍선은 서버가 그린 헤더 안에 있어 글자만 바꾼다.
  const line = text.trim() ? '걸어 뒀어요' : reply?.say || tile?.say || '안녕하세요';
  useEffect(() => {
    const bubble = document.querySelector('.split .greeting-text');
    if (bubble && bubble.textContent !== line) bubble.textContent = line;
  }, [line]);

  const value = useMemo(() => ({text, setText, picked, reply, show, clear}), [text, picked, reply, show, clear]);
  return <Exhibit.Provider value={value}>{children}</Exhibit.Provider>;
}
