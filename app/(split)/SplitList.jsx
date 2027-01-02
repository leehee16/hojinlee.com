'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

const bare = path => path.replace(/\/$/, '');

// 위아래 방향키로 줄 사이를 옮겨 다닌다. 여는 것은 Enter.
function move(event) {
  const step = {ArrowDown:1, ArrowUp:-1}[event.key], row = event.target.closest('.row');
  if (!step || !row || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const rows = [...event.currentTarget.querySelectorAll('.row')];
  event.preventDefault();
  rows[rows.indexOf(row) + step]?.focus();
}

// 왼쪽 목록. 줄은 서버가 그린다.
// 홈에서는 목록이 본문이라 '본문으로 건너뛰기'가 여기로 온다. 글을 열면 오른쪽 칸(Pane)이 본문이다.
export function SplitList({children}) {
  const home = bare(usePathname()) === '';
  return <div className="split-list" onKeyDown={move} {...(home && {id:'content', role:'main', tabIndex:-1})}>{children}</div>;
}

// 오른쪽 칸에 여는 줄. 지금 열린 것이면 표시한다.
export function RowLink({href, className = '', children}) {
  return <Link className={('row ' + className).trim()} href={href} aria-current={bare(usePathname()) === bare(href) ? 'page' : undefined}>{children}</Link>;
}
