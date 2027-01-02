'use client';
import './days.css';

// 날 하나가 눈금 하나. 고른 날에 가까울수록 눈금이 길다. value는 날의 이름.
export default function Days({data:{days}, value, onChange}) {
  const at = Math.max(0, days.indexOf(value));
  return <>
    <b className="input-day">{days[at]}</b>
    <div className="input-ticks">
      {days.map((day, i) => <i key={day} data-now={i === at || undefined} style={{'--near':Math.max(0, 1 - Math.abs(i - at) / 4)}}/>)}
      <input type="range" min="0" max={days.length - 1} value={at} aria-label="날짜" aria-valuetext={days[at]} onChange={event => onChange(days[Number(event.target.value)])}/>
    </div>
  </>;
}
