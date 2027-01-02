import Link from 'next/link';
import {notFound} from 'next/navigation';
import {homeTiles, isPublicTile} from '../../../../admin/home-tiles.js';
import FeatureArt from '../../FeatureArt';
import Pane from '../../Pane';

async function find(params) {
  const {key} = await params;
  return homeTiles.find(tile => tile.key === key) ?? notFound();
}
export async function generateMetadata({params}) {
  const {name, about} = await find(params);
  return {title:name, description:about};
}

// 기능 하나를 전시하는 화면. 그림과 설명만 두고 작업공간으로 보내지 않는다. 누구나 볼 수 있는 전체 글만 링크가 있다.
export default async function Feature({params}) {
  const tile = await find(params);
  return <Pane>
    <article className="reading feature">
      <div className="feature-art" aria-hidden="true"><span className="row-stage"><FeatureArt kind={tile.key}/></span></div>
      <h1>{tile.name}</h1>
      <p>{tile.about}</p>
      {isPublicTile(tile) && <p><Link className="button" href={tile.href}>전체 글 보기</Link></p>}
    </article>
  </Pane>;
}
