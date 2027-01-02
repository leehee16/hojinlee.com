import Link from 'next/link';
import {notFound} from 'next/navigation';
import {homeTiles, isPublicTile} from '../../../../../admin/home-tiles.js';
import FeatureArt from '../../../FeatureArt';

async function find(params) {
  const {key} = await params;
  return homeTiles.find(tile => tile.key === key) ?? notFound();
}
export async function generateMetadata({params}) {
  const {name, about} = await find(params);
  return {title:name, description:about};
}

// 펼쳐진 카드 한 장. 전시하는 곳이라 작업공간으로 보내지 않는다. 누구나 볼 수 있는 전체 글만 링크가 있다.
export default async function Feature({params}) {
  const tile = await find(params);
  return <article className="open-card">
    <Link className="open-card-close" href="/" scroll={false} aria-label="카드 접기"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></Link>
    <h1>{tile.name}</h1>
    <div className="feature-art" aria-hidden="true"><span className="row-stage"><FeatureArt kind={tile.key}/></span></div>
    <p className="open-card-about">{tile.about}</p>
    {isPublicTile(tile) && <Link className="button" href={tile.href}>전체 글 보기</Link>}
  </article>;
}
