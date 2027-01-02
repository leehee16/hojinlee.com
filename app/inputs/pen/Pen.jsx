'use client';
import {useRef} from 'react';
import './pen.css';

// value는 그은 선들. 자리는 판의 너비를 1000으로 본 [x, y]라서 판이 커져도 모양이 같다.
const lineOf = points => 'M' + points.map(point => point.join()).join('L') + (points.length === 1 ? 'h.01' : '');
const Lines = ({lines}) => lines.map((points, i) => <path key={i} d={lineOf(points)}/>);

export default function Pen({value = [], onChange}) {
  const drawing = useRef(null);
  const point = event => {
    const box = event.currentTarget.getBoundingClientRect(), scale = 1000 / box.width;
    return [Math.round((event.clientX - box.left) * scale), Math.round((event.clientY - box.top) * scale)];
  };
  const down = event => {
    if (event.button || drawing.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = {id:event.pointerId, before:value, points:[point(event)]};
    onChange([...value, drawing.current.points]);
  };
  const move = event => {
    const now = drawing.current;
    if (now?.id !== event.pointerId) return;
    now.points = [...now.points, point(event)];
    onChange([...now.before, now.points]);
  };
  const up = event => { if (drawing.current?.id === event.pointerId) drawing.current = null; };
  return <>
    <div className="pen-pad" role="img" aria-label="손글씨 판" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <svg viewBox="0 0 1000 1000" aria-hidden="true"><Lines lines={value}/></svg>
    </div>
    {value.length > 0 && <button type="button" className="button button-small button-quiet pen-undo" onClick={() => onChange(value.slice(0, -1))}>한 획 지우기</button>}
  </>;
}

// 그은 만큼만 잘라 카드에 꽉 차게 건다.
export function PenShown({value}) {
  const points = value.flat(), xs = points.map(([x]) => x), ys = points.map(([, y]) => y), pad = 24;
  const left = Math.min(...xs) - pad, top = Math.min(...ys) - pad, width = Math.max(200, Math.max(...xs) - left + pad), height = Math.max(200, Math.max(...ys) - top + pad);
  return <svg className="pen-shown" viewBox={[left, top, width, height].join(' ')} role="img" aria-label="내가 쓴 손글씨"><Lines lines={value}/></svg>;
}
