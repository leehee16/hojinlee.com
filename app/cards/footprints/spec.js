const home = [46, 58];
// 모형의 하루하루: 집에서 나가 돌아오는 길. 실제로 다닌 곳이 아니다.
const walks = [
  [[52, 50], [60, 52]], [[40, 46], [34, 32], [22, 26]], [], [[55, 66], [70, 70], [82, 62]], [[40, 62], [30, 72]], [[50, 40], [58, 26], [74, 20], [84, 28]], [[52, 52]],
  [], [[36, 54], [20, 50], [14, 38]], [[54, 62], [66, 56], [78, 44], [72, 30]], [[48, 70], [56, 80]], [[42, 44], [50, 30]], [[60, 60], [76, 54]], [[38, 48], [28, 40], [32, 24], [52, 18], [66, 32]],
];
export default {
  key:'footprints', title:'발자취',
  about:'날마다 다닌 길을 지도 모양 위에 잇는다. 아래 띠에서 날을 고른다.',
  input:{type:'object', required:['days'], additionalProperties:false, properties:{
    days:{type:'array', minItems:1, maxItems:31, description:'오래된 날부터', items:{type:'object', required:['name', 'places'], additionalProperties:false, properties:{
      name:{type:'string', maxLength:12, description:'1월 2일'},
      places:{type:'array', maxItems:60, description:'들른 차례대로. 자리는 왼쪽 위가 [0, 0], 오른쪽 아래가 [100, 100]', items:{type:'array', minItems:2, maxItems:2, items:{type:'number', minimum:0, maximum:100}}}}}}}},
  sample:{days:walks.map((walk, i) => ({name:`3월 ${i + 1}일`, places:walk.length ? [home, ...walk, home] : [home]}))},
};
