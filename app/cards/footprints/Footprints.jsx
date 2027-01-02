'use client';
import {useEffect, useRef, useState} from 'react';
import './footprints.css';

const lengthOf = places => places.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - places[i][0], y - places[i][1]), 0);
// 0~100의 자리를 100×80 지도 안쪽에 놓는다. 둘레를 비워 두어 칸이 조금 좁아져도 길이 잘리지 않는다.
const onMap = ([x, y]) => [8 + x * .84, 6 + y * .68];
const pathOf = places => 'M' + places.map(place => onMap(place).join()).join('L');

export default function Footprints({title, data:{days}, day:shared}) {
  const [own, setOwn] = useState(days.length - 1), found = shared ? days.findIndex(day => day.name === shared.value) : -1;
  const at = found < 0 ? own : found, day = days[at];
  const pick = i => { setOwn(i); shared?.set(days[i].name); };
  const lengths = days.map(({places}) => lengthOf(places)), longest = Math.max(...lengths) || 1;
  // 왼쪽에서 날을 움직이면, 카드를 옆으로 넘겨 보는 좁은 화면에서 이 카드가 보이게 한다.
  const map = useRef(null), before = useRef(shared?.value);
  useEffect(() => {
    if (!shared || shared.value === before.current) return;
    before.current = shared.value;
    map.current.scrollIntoView({inline:'center', block:'nearest', behavior:'smooth'});
  }, [shared]);
  // 그날 들른 곳이 없으면 점을 찍지 않는다.
  const last = day.places.length > 0 && onMap(day.places.at(-1));
  return <>
    <h2>{title}</h2>
    <svg ref={map} className="dash-map" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice" role="img" aria-label={day.name + '에 다닌 길'}>
      <path className="dash-water" d="M-5 68C18 60 30 75 52 71S82 57 105 62"/>
      <path className="dash-roads" d="M-5 35 38 40 105 29M24-5 32 40 26 85M68-5 62 37 70 85M-5 11 105 50"/>
      {days.map(({places}, i) => i !== at && places.length > 1 && <path key={i} className="dash-walk" d={pathOf(places)}/>)}
      {day.places.length > 1 && <path key={'day' + at} className="dash-walk dash-walk-now" pathLength="100" d={pathOf(day.places)}/>}
      {last && <circle cx={last[0]} cy={last[1]} r="2.4"/>}
    </svg>
    <div className="dash-days">
      <b>{day.name}</b>
      <div className="dash-bars" aria-hidden="true">{lengths.map((length, i) => <i key={i} data-now={i === at || undefined} style={{height:Math.max(8, length / longest * 100) + '%'}}/>)}</div>
      {days.length > 1 && <input type="range" min="0" max={days.length - 1} value={at} aria-label="날짜" aria-valuetext={day.name} onChange={event => pick(Number(event.target.value))}/>}
    </div>
  </>;
}
