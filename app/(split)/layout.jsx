import Link from 'next/link';
import {homeTiles, isPublicTile, pinnedTiles} from '../../admin/home-tiles.js';
import {homeCards} from '../../lib/home-cards.js';
import {getPosts, publicGroups, withSummaries} from '../../lib/posts';
import {pinnedSlugs, tilePins} from '../../lib/home-pins';
import {siteHeader} from '../../lib/site-header';
import {listDay} from '../design/card-day.js';
import {groupWord} from '../design/glass-card.js';
import {shapeOf} from '../design/post-shape.js';
import WriterName from '../WriterName';
import FeatureArt from './FeatureArt';
import GroupRow from './GroupRow';
import {RowLink, SplitList} from './SplitList';
import './split.css';

export const dynamic = 'force-dynamic';

// 표지가 없는 글은 글마다 정해진 도형이 들어간다.
const Cover = ({post}) => <img className="row-cover" src={post.cover || shapeOf(post.slug)} alt=""/>;

// number: 처음 공개한 글이 01인 차례
function PostRow({post, number, pinned}) {
  return <li><RowLink href={'/notes/' + post.slug + '/'}>
    <span className="row-text">
      <span className="row-tags"><b className="row-number">{String(number).padStart(2, '0')}</b>{pinned && <span>고정</span>}{post.category && <span>{post.category}</span>}</span>
      <h2 className="row-title">{post.title}</h2>
      {post.summary && <span className="row-summary">{post.summary}</span>}
      <span className="row-by">{post.writer && <b><WriterName name={post.writer} badge={post.badge}/></b>}<span className="mono-day">{listDay(post.at)}</span></span>
    </span>
    <Cover post={post}/>
  </RowLink></li>;
}

function PostGroup({group, posts}) {
  const latest = posts.reduce((found, post) => new Date(post.at) > new Date(found.at) ? post : found);
  return <li><GroupRow name={group.name} posts={posts.map(({slug, title, at}) => ({slug, title, at}))}>
    <span className="row-text">
      <span className="row-tags"><span>{groupWord}</span></span>
      <b className="row-title">{group.name}</b>
      <span className="row-by"><span>{posts.length}편</span></span>
    </span>
    <Cover post={latest}/>
  </GroupRow></li>;
}

// 공개 홈과 글의 틀. 왼쪽은 얼굴과 목록, 오른쪽은 콘텐츠 칸(Pane). 줄을 눌러도 왼쪽은 다시 그리지 않는다.
// 목록 순서: 고정한 글 → 나머지 글과 글묶음 → 기능(고정한 기능이 앞). 기능 줄을 누르면 설명이 열린다.
export default async function SplitLayout({children}) {
  const [posts, groups, slugs, tiles] = await Promise.all([getPosts(), publicGroups(), pinnedSlugs(), tilePins()]);
  const numbers = new Map(posts.map((post, i) => [post.slug, posts.length - i]));
  const chosen = homeCards(posts, slugs, groups);
  const full = await withSummaries([...chosen.pinned, ...chosen.cards.flatMap(card => card.post ?? [])]);
  const front = pinnedTiles(tiles), features = [...front, ...homeTiles.filter(tile => !front.includes(tile))];
  return <div className="split">
    <div className="split-side">
      <div className="masthead-slot" dangerouslySetInnerHTML={{__html: siteHeader('홈')}}/>
      <SplitList>
        <ul className="rows rows-post" aria-label="글">
          {chosen.pinned.map(post => <PostRow key={post.slug} post={full(post)} number={numbers.get(post.slug)} pinned/>)}
          {chosen.cards.map(({post, group, posts}) => post ? <PostRow key={post.slug} post={full(post)} number={numbers.get(post.slug)}/> : <PostGroup key={group.id} group={group} posts={posts}/>)}
        </ul>
        {posts.length === 0 && <p className="list-empty">아직 공개한 글이 없습니다.</p>}
        <ul className="rows rows-feature" aria-label="기능">
          {features.map(tile => <li key={tile.key}><RowLink className="row-feature" href={'/features/' + tile.key + '/'}>
            <span className="row-text"><span className="row-tags"><span>{isPublicTile(tile) ? '공개' : '비공개 작업공간'}</span></span><b className="row-title">{tile.name}</b></span>
            <span className="row-art" aria-hidden="true"><span className="row-stage"><FeatureArt kind={tile.key}/></span></span>
          </RowLink></li>)}
        </ul>
        <footer className="split-foot"><span>hojin</span><nav aria-label="바로 가기"><Link href="/notes/">전체 글</Link><a href="/admin/" data-auth-link>작업공간</a></nav></footer>
      </SplitList>
    </div>
    {children}
  </div>;
}
