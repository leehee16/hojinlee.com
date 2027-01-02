'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useRef, useState} from 'react';
import {onStage, useExhibit} from './Exhibit';
import Pencil from './Pencil';
import SendButton from './SendButton';
import {badgeBox, badgeDrawing} from '../design/badges.js';

const bare = path => path.replace(/\/$/, '');
const sessionKey = 'data-notes-admin'; // admin/auth-session.js의 authStorageKey와 같다

// 위아래 방향키로 줄 사이를 옮겨 다닌다. 여는 것은 Enter.
function move(event) {
  const step = {ArrowDown:1, ArrowUp:-1}[event.key], row = event.target.closest('.row');
  if (!step || !row || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const rows = [...event.currentTarget.querySelectorAll('.row')];
  event.preventDefault();
  rows[rows.indexOf(row) + step]?.focus();
}

// 이 브라우저에 작업공간 로그인이 저장돼 있는지. 서버는 모르므로 화면이 뜬 뒤에 정한다.
function useSignedIn() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const check = () => setSignedIn([() => localStorage, () => sessionStorage].some(store => {
      try { return Boolean(store().getItem(sessionKey)); } catch { return false; }
    }));
    check();
    addEventListener('storage', check);
    addEventListener('pageshow', check);
    return () => { removeEventListener('storage', check); removeEventListener('pageshow', check); };
  }, []);
  return signedIn;
}

// 알약 오른쪽: 로그인 전에는 로그인 화면으로, 로그인했으면 작업공간으로 간다.
function AccountLink() {
  return useSignedIn()
    ? <a className="pill-account" href="/workspace/" aria-label="작업공간"><svg viewBox={badgeBox} width="28" height="28" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{__html:badgeDrawing('toby')}}/></a>
    : <a className="pill-account" href="/admin/" aria-label="로그인"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.9-4 3.8-6 7.5-6s6.6 2 7.5 6"/></svg></a>;
}

// 왼쪽 목록. 줄은 서버가 그린다. 좁은 화면에서는 아래에 뜬 알약으로 열고 아래에서 올라온다(작업공간의 메뉴와 같은 동작, 모양은 split.css).
// 알약은 열린 목록 위에도 남아 같은 자리를 누르면 닫힌다. 넓은 화면에서는 목록이 늘 보이므로 여닫는 버튼 없이 왼쪽 칸 맨 아래에 놓인다.
export function SplitList({hasPosts, children}) {
  const path = usePathname(), {tool, send} = useExhibit();
  const [writing, setWriting] = useState(false); // 알약이 글 칸으로 길어졌는지
  const [open, setOpen] = useState(false);
  const list = useRef(null), pill = useRef(null), opener = useRef(null);
  const dismiss = () => { setOpen(false); opener.current?.focus({preventScroll:true}); };

  // 무대에서는 열어 둔 채 카드가 펼쳐지는 것을 같이 본다.
  useEffect(() => setOpen(was => was && onStage(path)), [path]);
  useEffect(() => { if (!onStage(path)) setWriting(false); }, [path]);
  // 입력이 놓이면 시트를 올려 보여 주고, 치워지면 내린다.
  useEffect(() => { if (!matchMedia('(min-width:64rem)').matches) setOpen(Boolean(tool)); }, [tool]);
  // 키보드가 화면 위에 덮이는 휴대폰에서는 그만큼 알약을 올린다.
  useEffect(() => {
    const view = window.visualViewport;
    if (!writing || !view) return;
    const lift = () => pill.current?.style.setProperty('--keyboard', Math.max(0, innerHeight - view.height - view.offsetTop) + 'px');
    const node = pill.current;
    lift();
    view.addEventListener('resize', lift);
    view.addEventListener('scroll', lift);
    return () => { view.removeEventListener('resize', lift); view.removeEventListener('scroll', lift); node.style.removeProperty('--keyboard'); };
  }, [writing]);
  const grow = next => { setWriting(next); if (next) setOpen(false); };
  const submit = event => { event.preventDefault(); document.activeElement?.blur(); setWriting(false); void send(); };
  useEffect(() => {
    const wide = matchMedia('(min-width:64rem)'), close = () => { setOpen(false); setWriting(false); };
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll('.split > .pane, .split .masthead');
    for (const node of behind) node.inert = true;
    // 쓰는 자리로 바로 보내면 휴대폰 키보드가 올라와 카드를 가리므로 목록에 둔다.
    list.current.focus({preventScroll:true});
    // 묶음 팝업이 떠 있으면 Esc는 팝업만 닫는다.
    const escape = event => { if (event.key === 'Escape' && !document.querySelector('dialog[open]')) dismiss(); };
    document.addEventListener('keydown', escape);
    return () => {
      for (const node of behind) node.inert = false;
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return <>
    <div className="split-scrim" data-open={open || undefined} onClick={dismiss}/>
    <nav className="split-list" id="split-list" tabIndex={-1} aria-label="말 걸기" ref={list} data-open={open || undefined} onKeyDown={move}>{children}</nav>
    <form className="split-pill" ref={pill} data-open={open || undefined} data-writing={writing || undefined} data-pencil={onStage(path) || undefined} data-short={!(tool || hasPosts) || undefined} onSubmit={submit}>
      {onStage(path) && <Pencil writing={writing} setWriting={grow}/>}
      {writing ? <SendButton/> : <>
        {(tool || hasPosts) && <button className="pill-open" type="button" ref={opener} aria-expanded={open} aria-controls="split-list" onClick={() => open ? dismiss() : setOpen(true)}>
          {tool ? '말 걸기' : '목록'}<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 15 6-6 6 6"/></svg>
        </button>}
        <AccountLink/>
      </>}
    </form>
  </>;
}

// 오른쪽 칸에 여는 줄. 지금 열린 것이면 표시한다.
export function RowLink({href, className = '', children}) {
  return <Link className={('row ' + className).trim()} href={href} aria-current={bare(usePathname()) === bare(href) ? 'page' : undefined}>{children}</Link>;
}
