'use client';
import './secret.css';

// LLM이 못 보는 글. 값은 이 화면에만 있고 ask()에는 넘기지 않는다(index.js의 forModel).
export default function Secret({value = '', onChange}) {
  return <label className="secret-field">
    <span>LLM에게는 보내지 않아요</span>
    <input type="password" value={value} autoComplete="off" aria-label="LLM이 못 보는 글" onChange={event => onChange(event.target.value)}/>
  </label>;
}

// 카드에는 글자 수도 드러나지 않게 늘 같은 점을 건다.
export function SecretShown() {
  return <p className="secret-shown"><b aria-hidden="true">••••••</b>LLM은 볼 수 없어요</p>;
}
