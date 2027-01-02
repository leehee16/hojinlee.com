import Link from 'next/link';
import {articleBody, getPosts, withSummaries} from '../../lib/posts';
import {leadOf} from '../../lib/post-lead.js';
import {pinnedSlugs} from '../../lib/home-pins';
import {listDay} from '../design/card-day.js';
import CardRing from './CardRing';
import Pane from './Pane';

export const metadata = {title: '홈', description: '호진이 공개한 글과 작업공간에서 만들어 쓰는 기능을 둘러보세요.'};

// 홈의 오른쪽 칸: 도는 카드, 그 아래에 고정한 글, 없으면 가장 새 글의 앞부분. 본문을 못 읽으면 요약까지만 보인다.
export default async function Home() {
  const [posts, pins] = await Promise.all([getPosts(), pinnedSlugs()]);
  const pinned = posts.find(post => pins.includes(post.slug)), post = pinned ?? posts[0];
  if (!post) return <Pane home><h1 className="sr">hojin</h1><CardRing/></Pane>;
  const [full, body] = await Promise.all([withSummaries([post]), articleBody(post).catch(() => null)]);
  const {summary} = full(post), lead = body ? leadOf(body) : [], href = '/notes/' + post.slug + '/';
  return <Pane home>
    <CardRing/>
    <article className="reading preview">
      {post.cover && <div className="cover-band" aria-hidden="true"><img src={post.cover} alt=""/></div>}
      <small>{pinned ? '고정한 글' : '최근 글'}{post.category && ' · ' + post.category} · <time className="mono-day" dateTime={post.date}>{listDay(post.at)}</time></small>
      <h1><Link href={href}>{post.title}</Link></h1>
      {summary && <p className="preview-summary">{summary}</p>}
      {lead.length > 0 && <div className="preview-lead">{lead.map((html, i) => <p key={i} dangerouslySetInnerHTML={{__html:html}}/>)}</div>}
      <Link className="button button-primary" href={href}>전체 읽기</Link>
    </article>
  </Pane>;
}
