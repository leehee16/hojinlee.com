import CardBack from './CardBack';
import './card-ring.css';

const count = 9;

// 둥글게 늘어선 카드 아홉 장이 돈다. 앞면은 비어 있고 뒷면에 ㅇ, ㅎ, ㅈ이 있다. CSS 3D라서 앞뒤 순서는 브라우저가 가린다. 꾸미는 그림이라 읽어 주지 않는다.
export default function CardRing() {
  return <div className="card-ring" aria-hidden="true">
    <div className="card-ring-scene"><div className="card-ring-tilt"><div className="card-ring-turn">
      {Array.from({length:count}, (_, i) => <div key={i} className="card-ring-card" style={{'--turn':360 / count * i + 'deg'}}><span className="card-ring-side"/><span className="card-ring-side"/><span className="card-ring-rim"/><span className="card-ring-rim"/><span className="card-ring-front"/><CardBack index={i}/></div>)}
    </div></div></div>
  </div>;
}
