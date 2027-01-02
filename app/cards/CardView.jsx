'use client';
// {card, data} 하나를 그린다.
import {cards} from './index.js';
import Quota from './quota/Quota';
import Footprints from './footprints/Footprints';
import Inbox from './inbox/Inbox';
import './cards.css';

const views = {quota:Quota, footprints:Footprints, inbox:Inbox};

export default function CardView({card, data}) {
  const View = views[card], {title} = cards.find(spec => spec.key === card);
  return <section className={'dash-card dash-' + card} aria-label={title}><View title={title} data={data}/></section>;
}
