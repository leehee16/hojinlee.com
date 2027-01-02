import {brandParts} from '../design/brand-symbol.js';
import './card-ring.css';

const [jieut, ieung, hat, eye] = brandParts;
// 카드의 그림: 로고의 ㅇ, ㅎ, ㅈ
const marks = [['105 527 17 19', [ieung]], ['133 519 24 25', [hat, eye]], ['113 539 28 18', [jieut]]];
const count = 9;

// 둥글게 늘어선 카드 아홉 장이 돈다. CSS 3D라서 앞뒤 순서는 브라우저가 가린다. 꾸미는 그림이라 읽어 주지 않는다.
export default function CardRing() {
  return <div className="card-ring" aria-hidden="true">
    <div className="card-ring-scene"><div className="card-ring-tilt"><div className="card-ring-turn">
      {Array.from({length:count}, (_, i) => {
        const [box, parts] = marks[i % marks.length];
        return <div key={i} className="card-ring-card" style={{'--turn':360 / count * i + 'deg'}}>
          <span className="card-ring-front"><svg viewBox={box} focusable="false">{parts.map(d => <path key={d} d={d}/>)}</svg></span>
          <span className="card-ring-back"/>
        </div>;
      })}
    </div></div></div>
  </div>;
}
