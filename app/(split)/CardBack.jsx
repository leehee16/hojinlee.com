import {brandParts} from '../design/brand-symbol.js';
import './card-back.css';

const [jieut, ieung, hat, eye] = brandParts;
// 로고의 ㅇ, ㅎ, ㅈ
const marks = [['105 527 17 19', [ieung]], ['133 519 24 25', [hat, eye]], ['113 539 28 18', [jieut]]];

// 카드의 뒷면. 카드마다 ㅇ, ㅎ, ㅈ이 차례로 하나씩 들어간다. 뒤집혔을 때만 보인다. 꾸미는 그림이라 읽어 주지 않는다.
export default function CardBack({index = 0}) {
  const [box, parts] = marks[index % marks.length];
  return <span className="card-back" aria-hidden="true"><svg viewBox={box} focusable="false">{parts.map(d => <path key={d} d={d}/>)}</svg></span>;
}
