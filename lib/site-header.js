import {brandSymbol} from '../app/design/brand-symbol.js';
// Every interpolated label and destination below is defined here, never taken from a request.
export function siteHeader(active) {
  // Workspace pages only open after sign-in, so their last link is the workspace, not 로그인.
  const workspacePage = typeof active === 'string' && !['홈', '전체 글', '로그인'].includes(active);
  // 공개 화면에는 메뉴가 없다. 로고가 홈으로 간다.
  // 로그인 화면과 작업공간의 메뉴는 큰 화면·휴대폰 모두 세 줄 버튼 하나. 누르면 홈·전체 글·작업공간이 아래로 펼쳐진다(public/site-menu.js).
  const destinations = [['홈', '/'], ['전체 글', '/notes/'], ['작업공간', workspacePage ? '/workspace/' : '/admin/']];
  // 작업공간은 로그인해야 열리므로, 로그인 전에는 이름 뒤에 자물쇠를 붙인다.
  const lock = '<svg class="nav-lock" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg><span class="sr">로그인 필요</span>';
  const linkHtml = ([label, path]) => {
    const workspace = label === '작업공간';
    const current = label === active || (workspace && (workspacePage || active === '로그인')) ? ' aria-current="page"' : '';
    const text = workspace && active === '로그인'
      ? `<span class="signed-out">작업공간${lock}</span><span class="signed-in">작업공간</span>`
      : label;
    return `<a class="nav-link" href="${path}"${current}>${text}</a>`;
  };
  const menuLinks = destinations.map(linkHtml).join('');
  // 밝은 화면·어두운 화면 바꾸기(public/theme.js). 메뉴 왼쪽의 해·달 버튼이고, 누르면 갈 쪽의 그림만 보인다.
  const themeIcon = (cls, label, d) => `<span class="${cls}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg><span class="sr">${label}</span></span>`;
  const themeSwitch = `<button class="theme-switch" type="button" data-theme-switch>${themeIcon('to-light', '밝은 화면', 'M16.5 12 a4.5 4.5 0 1 1 -9 0 a4.5 4.5 0 1 1 9 0 M12 2.5 V4.5 M12 19.5 V21.5 M2.5 12 H4.5 M19.5 12 H21.5 M5.3 5.3 L6.7 6.7 M17.3 17.3 L18.7 18.7 M5.3 18.7 L6.7 17.3 M17.3 6.7 L18.7 5.3')}${themeIcon('to-dark', '어두운 화면', 'M20 14.2 A8.3 8.3 0 1 1 9.8 4 A6.6 6.6 0 0 0 20 14.2 Z')}</button>`;
  // 홈에서는 로고 옆에 인사하는 말풍선을 둔다. 홈이 말풍선의 글자를 바꾼다(app/(split)/Exhibit.jsx).
  const shape = (cls, box, d) => `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  const greeting = active === '홈'
    ? `<p class="greeting">${shape('greeting-shape', '0 0 120 50', 'M15,6.5 C38,3 78,5.5 107,3.8 C114.5,3.6 117.2,8.5 116.6,15.5 C117.8,25 115.6,33 116.3,40.5 C116,46.2 110.5,47.6 101.5,46.4 C76,47.8 44,44.6 20.5,46.9 C14.2,47.4 12.1,43 12.6,37.2 L12.3,31.5 L2.8,27.6 L12.4,21.2 C11.2,14.6 10.4,7.4 15,6.5 Z')}<span class="greeting-text">안녕하세요</span></p>`
    : '';
  return `<a class="skip" href="#content">본문으로 건너뛰기</a><header class="masthead"><div class="bar wrap">
    <div class="brand-hello"><a class="brand" aria-label="${workspacePage ? '작업공간' : '홈'}" href="${workspacePage ? '/workspace/' : '/'}">${brandSymbol({size:42, motion:'repeat', trackPointer:true})}</a>${greeting}</div>
    <div class="menu-slot">${themeSwitch}${workspacePage || active === '로그인' ? `<button class="menu-open" type="button" aria-label="메뉴" aria-expanded="false" aria-controls="site-menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4.2 6.8 C9 6 14.5 7.4 19.8 6.3 M3.8 12.2 C8.6 12.9 14.8 11.4 20.1 12.1 M4.4 17.6 C9.4 16.9 14.2 18.3 19.6 17.4"/></svg></button><nav class="site-menu" id="site-menu" aria-label="주 메뉴" hidden>${shape('hand-shape', '0 0 120 100', 'M6.5,4.2 C40,2.6 84,5 114.6,3.6 C117.2,3.8 117.8,6.6 117.4,10.8 C116.8,38 118.2,64 117,91.8 C116.9,95.6 114.8,96.6 111.4,96.2 C80,95 40,97.4 8.8,96 C5,96.1 3.4,94 3.6,89.6 C4.4,62 2.8,36 3.4,9.8 C3.5,6.2 4.3,4.4 6.5,4.2 Z')}${menuLinks}</nav>` : ''}</div></div></header>`;
}
