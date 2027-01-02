// 대답으로 띄우는 카드의 목록. 그리는 것은 CardView.jsx.
// 대답 하나: {say:'얼굴의 한마디', cards:[{card:'quota', data:{…}}], sample:예시 데이터인지}
// data의 모양은 카드마다의 spec.js에 input(JSON Schema)으로 적혀 있다.
// 새 카드: 폴더에 spec.js와 화면을 만들고 아래 목록과 CardView.jsx에 한 줄씩 더한다.
import quota from './quota/spec.js';
import footprints from './footprints/spec.js';
import inbox from './inbox/spec.js';

export const cards = [quota, footprints, inbox];
