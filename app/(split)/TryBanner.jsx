'use client';
import {usePathname, useRouter} from 'next/navigation';
import {inputOf} from '../inputs/index.js';
import {onStage, useExhibit} from './Exhibit';

const icons = {
  secret:'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z',
  file:'M12 15V4M7 9l5-5 5 5M4 15v5h16v-5',
  pen:'M4 20l1-5L16 4l4 4L9 19z',
  guestbook:'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',
};

// 입력 미리 써보기를 알리는 배너. 누르면 그 입력이 바로 놓인다.
export default function TryBanner() {
  const {tool, open} = useExhibit(), path = usePathname(), router = useRouter();
  const pick = input => {
    if (!onStage(path)) router.push('/');
    open(input);
  };
  return <section className="banner" aria-labelledby="try-title">
    <p id="try-title"><b>입력 미리 써보기</b><span>눌러서 바로 써보세요</span></p>
    <div>{Object.entries(icons).map(([key, d]) => <button key={key} type="button" aria-pressed={tool?.input === key} onClick={() => pick(key)}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={d}/></svg>{inputOf(key).title}
    </button>)}</div>
  </section>;
}
