'use client';
import Link from 'next/link';
import {usePathname, useSearchParams} from 'next/navigation';
import {useEffect, useState} from 'react';

const kinds = [['all', '전체'], ['post', '글'], ['feature', '기능']];
const bare = path => path.replace(/\/$/, '');

// 위아래 방향키로 보이는 줄 사이를 옮겨 다닌다. 여는 것은 Enter.
function move(event) {
  const step = {ArrowDown:1, ArrowUp:-1}[event.key], row = event.target.closest('.row');
  if (!step || !row || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const rows = [...event.currentTarget.querySelectorAll('.row')].filter(one => one.getClientRects().length);
  event.preventDefault();
  rows[rows.indexOf(row) + step]?.focus();
}

// 왼쪽 목록의 소개와 거르기. 줄은 서버가 그리고, 고른 종류가 아닌 줄은 split.css가 숨긴다.
// 홈에서 고른 것은 주소(?tab=post)에 남는다. 글을 연 동안에는 마지막에 고른 것을 그대로 둔다.
// 홈에서는 목록이 본문이라 '본문으로 건너뛰기'가 여기로 온다. 글을 열면 오른쪽 칸(Pane)이 본문이다.
export function SplitList({children}) {
  const home = bare(usePathname()) === '', tab = useSearchParams().get('tab');
  const asked = kinds.some(([kind]) => kind === tab) ? tab : 'all';
  const [kept, setKept] = useState(home ? asked : 'all');
  useEffect(() => { if (home) setKept(asked); }, [home, asked]);
  const show = home ? asked : kept;
  function choose(kind) {
    // 상태로 null을 넘겨야 Next가 주소가 바뀐 것을 알고 useSearchParams를 고친다.
    if (home) history.replaceState(null, '', kind === 'all' ? '/' : '/?tab=' + kind);
    else setKept(kind);
  }
  return <div className="split-list" data-show={show} onKeyDown={move} {...(home && {id:'content', role:'main', tabIndex:-1})}>
    <p className="split-intro">일상의 데이터를 모으고 가공해 쓰는 개인 데이터 플랫폼입니다.</p>
    <div className="split-filter">
      <div role="group" aria-label="목록 거르기">
        {kinds.map(([kind, name]) => <button key={kind} className="chip" type="button" aria-pressed={show === kind} onClick={() => choose(kind)}>{name}</button>)}
      </div>
      <Link className="split-search" href="/notes/" aria-label="글 검색" title="글 검색"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg></Link>
    </div>
    {children}
  </div>;
}

// 오른쪽 칸에 여는 줄. 지금 열린 것이면 표시한다.
export function RowLink({href, className = '', children}) {
  return <Link className={('row ' + className).trim()} href={href} aria-current={bare(usePathname()) === bare(href) ? 'page' : undefined}>{children}</Link>;
}
