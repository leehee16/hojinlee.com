import Link from 'next/link';
import {siteHeader} from '../lib/site-header';

export function Shell({active, children}) {
  return <>
    <div className="masthead-slot" dangerouslySetInnerHTML={{__html: siteHeader(active)}}/>
    <main className="wrap" id="content" tabIndex="-1">{children}</main>
    <footer className="wrap"><span>hojin</span><nav aria-label="바로 가기"><Link href="/notes/">전체 글</Link><a href="/admin/" data-auth-link>작업공간</a></nav></footer>
  </>;
}
