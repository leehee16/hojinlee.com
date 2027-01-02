import './text.css';

export const textLimit = 200;
// Enter는 보내기, Shift+Enter는 줄바꿈. 한글을 짓는 중의 Enter는 글자를 맺는 것이라 보내지 않는다.
export function sendOnEnter(event) {
  if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  event.currentTarget.form.requestSubmit();
}

export default function Text({value = '', onChange}) {
  return <textarea value={value} maxLength={textLimit} placeholder="메시지 입력" aria-label="메시지" enterKeyHint="send" onChange={event => onChange(event.target.value)} onKeyDown={sendOnEnter}/>;
}

// 짧은 글은 크게, 긴 글은 카드에 들어가게 작게 건다.
const sizeOf = text => text.length <= 12 ? 'large' : text.length <= 48 ? 'middle' : 'small';
export function TextShown({value}) {
  const text = value.trim();
  return <p className="text-shown" data-size={sizeOf(text)}>{text}</p>;
}
