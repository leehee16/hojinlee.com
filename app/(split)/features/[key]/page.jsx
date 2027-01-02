import {notFound} from 'next/navigation';
import {homeTiles, isPublicTile} from '../../../../admin/home-tiles.js';
import FeatureArt from '../../FeatureArt';
import Pane from '../../Pane';
import Link from 'next/link';

async function find(params) {
  const {key} = await params;
  return homeTiles.find(tile => tile.key === key) ?? notFound();
}
export async function generateMetadata({params}) {
  const {name, about} = await find(params);
  return {title:name, description:about};
}

// 기능 하나의 설명. 비공개 기능은 작업공간에서 열린다(작업공간은 React 화면이 아니라서 Link가 아닌 a로 간다).
export default async function Feature({params}) {
  const tile = await find(params), open = isPublicTile(tile);
  return <Pane>
    <Link className="pane-back" href="/">← 목록</Link>
    <article className="reading feature">
      <div className="feature-art" aria-hidden="true"><span className="row-stage"><FeatureArt kind={tile.key}/></span></div>
      <small>{open ? '공개' : '비공개 작업공간'}</small>
      <h1>{tile.name}</h1>
      <p>{tile.about}</p>
      <p><a className="button" href={tile.href}>{open ? '전체 글 보기' : '작업공간에서 열기'}</a></p>
      {!open && <small>로그인한 사람만 볼 수 있습니다.</small>}
    </article>
  </Pane>;
}
