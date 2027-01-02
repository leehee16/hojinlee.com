// 입력칸에 띄우는 입력 컴포넌트의 목록. 그리는 것은 InputView.jsx. 글은 늘 연필로 쓰므로 여기에 없고, 넣은 것으로는 {input:'text', value}이다.
// 대답의 input 하나: {input:'days', data:{…}}. 넣은 것 하나: {input:'days', value}
// start: 띄우자마자 들어 있는 값. live: 값을 바꿔도 무대의 카드를 내리지 않고 같이 움직인다.
// 새 입력: 폴더에 화면을 만들고 아래 목록과 InputView.jsx에 한 줄씩 더한다.
export const inputs = [
  {key:'days', title:'날짜 띠', about:'날 하나를 고른다. data.days에 날의 이름을 오래된 것부터 준다.', start:data => data.days.at(-1), live:true},
  {key:'pen', title:'손글씨', about:'손이나 펜으로 쓰고 그린다.'},
  {key:'file', title:'파일', about:'사진이나 파일 하나를 받는다.'},
];
export const inputOf = key => inputs.find(input => input.key === key);

// 보낼 것이 들어 있는지
export const filled = entry => Boolean(typeof entry?.value === 'string' ? entry.value.trim() : Array.isArray(entry?.value) ? entry.value.length : entry?.value);
