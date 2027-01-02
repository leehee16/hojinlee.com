import {brandParts} from '../design/brand-symbol.js';
import './mascot.css';

const [jieut, ieung, hat, eye] = brandParts;
// 카드의 그림: 로고의 ㅇ, ㅎ, ㅈ
const marks = [['105 527 17 19', [ieung]], ['133 519 24 25', [hat, eye]], ['113 539 28 18', [jieut]]];
const count = 9;

// 감은 눈. 로고의 두 ㅇ 자리에 아래로 휜 선을 긋는다.
const Eye = ({d}) => <g className="brand-eye-position"><path className="mascot-eye" d={d}/></g>;

// 로고 얼굴에 손과 발만 붙인 캐릭터. 몸은 배경과 같은 색이라 보이지 않고, 뒤로 도는 카드만 가린다. 카드 아홉 장이 앞뒤로 돈다(CSS 3D라서 앞뒤 순서는 브라우저가 가린다).
// 얼굴은 헤더의 로고처럼 마우스를 따라 돌아본다(.brand-stage를 public/brand-gaze.js가 찾는다).
export default function Mascot() {
  return <div className="mascot" role="img" aria-label="눈을 감고 카드에 둘러싸여 떠 있는 호진의 캐릭터">
    <div className="mascot-scene">
      <div className="mascot-body" aria-hidden="true">
        <svg className="mascot-limbs" viewBox="0 0 300 400" focusable="false">
          <path className="mascot-hide" d="M148 8 C214 3 262 46 268 112 C273 170 264 222 234 246 C212 262 178 266 148 264 C114 266 82 260 62 241 C35 214 27 166 32 108 C39 48 88 12 148 8 Z"/>
          <path className="mascot-arm-left" d="M14 186 C-4 181 -16 170 -22 154"/>
          <path className="mascot-arm-right" d="M286 188 C303 184 315 174 322 159"/>
          <path className="mascot-leg-left" d="M122 284 C122 298 122 306 119 314 C115 321 106 322 96 321"/>
          <path className="mascot-leg-right" d="M178 292 C178 306 178 314 181 322 C185 329 194 330 204 329"/>
        </svg>
        <span className="brand-stage"><svg className="brand-symbol" viewBox="106 520 49 38" focusable="false"><g className="brand-face">
          <path data-part="lower" d={jieut}/>
          <Eye d="M107.6 534 Q113.6 543.4 119.6 534"/>
          <path data-part="upper" d={hat}/>
          <Eye d="M138.8 535 Q145 544.4 151.2 535.4"/>
        </g></svg></span>
      </div>
      <div className="mascot-tilt" aria-hidden="true"><div className="mascot-ring">
        {Array.from({length:count}, (_, i) => {
          const [box, parts] = marks[i % marks.length];
          return <div key={i} className="mascot-card" style={{'--turn':360 / count * i + 'deg'}}>
            <span className="mascot-front"><svg viewBox={box} focusable="false">{parts.map(d => <path key={d} d={d}/>)}</svg></span>
            <span className="mascot-back"/>
          </div>;
        })}
      </div></div>
    </div>
  </div>;
}
