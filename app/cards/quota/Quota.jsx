import './quota.css';

function Ring({name, left, note}) {
  return <li>
    <div className="dash-ring">
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="30" cy="30" r="26" pathLength="100"/>
        {left > 0 && <circle className="dash-ring-left" cx="30" cy="30" r="26" pathLength="100" strokeDasharray={left + ' 100'} transform="rotate(-90 30 30)"/>}
      </svg>
      <b>{Math.round(left)}%<small>남음</small></b>
    </div>
    <span>{name}</span>{note && <small>{note}</small>}
  </li>;
}

export default function Quota({title, data:{windows, used, note}}) {
  const points = used.map((value, i) => [i / (used.length - 1) * 100, 100 - value]), line = points.map(point => point.join()).join(' '), [x, y] = points.at(-1);
  return <>
    <h2>{title}</h2>
    <ul className="dash-rings">{windows.map((item, i) => <Ring key={i} {...item}/>)}</ul>
    <div className="dash-graph" role="img" aria-label={`사용량 그래프, 지금 ${Math.round(used.at(-1))}%`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points={`0,100 ${line} 100,100`}/><polyline points={line}/></svg>
      <i style={{left:x + '%', top:y + '%'}}/>
    </div>
    {note && <p className="dash-graph-note">{note}</p>}
  </>;
}
