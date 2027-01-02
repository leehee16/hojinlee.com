'use client';
// {card, data} 하나를 그린다. day({value, set})가 있으면 날짜가 있는 카드는 그 날을 같이 쓴다.
import {cards} from './index.js';
import Quota from './quota/Quota';
import Footprints from './footprints/Footprints';
import Inbox from './inbox/Inbox';
import './cards.css';

const views = {quota:Quota, footprints:Footprints, inbox:Inbox};

export default function CardView({card, data, day}) {
  const View = views[card], {title} = cards.find(spec => spec.key === card);
  return <section className={'dash-card dash-' + card} aria-label={title}><View title={title} data={data} day={day}/></section>;
}
