'use client';
import CardView from '../../cards/CardView';
import CardBack from '../CardBack';

// 대답으로 온 카드들을 무대에 띄운다. 한 장씩 차례로 도는 카드에서 나와 제자리에 떠 있는다.
export default function Board({reply:{cards, sample}, day, onClose}) {
  return <section className="board" aria-label="대답으로 뜬 카드">
    <ul className="board-cards">{cards.map(({card, data}, i) => <li key={i} style={{'--order':i}}><div><CardView card={card} data={data} day={day}/><CardBack index={i}/></div></li>)}</ul>
    <p className="board-foot">{sample && <span>예시 데이터예요</span>}<button type="button" className="button button-small button-quiet" onClick={onClose}>카드 접기</button></p>
  </section>;
}
