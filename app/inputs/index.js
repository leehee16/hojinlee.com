// 입력칸에 띄우는 입력 컴포넌트의 목록. 그리는 것은 InputView.jsx. 글은 늘 연필로 쓰므로 여기에 없고, 넣은 것으로는 {input:'text', value}이다.
// 대답의 input 하나: {input:'days', data:{…}}. 넣은 것 하나: {input:'days', value}
// start: 띄우자마자 들어 있는 값.
// 새 입력: 폴더에 화면을 만들고 아래 목록과 InputView.jsx에 한 줄씩 더한다.
export const inputs = [
  {key:'days', title:'날짜 띠', about:'날 하나를 고른다. data.days에 날의 이름을 오래된 것부터 준다.', start:data => data.days.at(-1)},
  {key:'secret', title:'비밀 글', about:'LLM이 볼 수 없는 글을 받는다.', private:true},
  {key:'pen', title:'손글씨', about:'손이나 펜으로 쓰고 그린다.'},
  {key:'file', title:'파일', about:'사진이나 파일 하나를 받는다.'},
  {key:'guestbook', title:'방명록', about:'펼친 책에 한 줄을 받는다.'},
];
export const inputOf = key => inputs.find(input => input.key === key);

// LLM에게 넘기는 모양. private인 입력은 넣었다는 사실만 알리고 값은 뺀다.
export const forModel = entry => inputOf(entry.input)?.private ? {input:entry.input, hidden:true} : entry;

// 보낼 것이 들어 있는지
export const filled = entry => Boolean(typeof entry?.value === 'string' ? entry.value.trim() : Array.isArray(entry?.value) ? entry.value.length : entry?.value);
