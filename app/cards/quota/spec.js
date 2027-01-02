export default {
  key:'quota', title:'Claude 사용량',
  about:'한도가 얼마나 남았는지 고리로, 하루 동안 쓴 양을 선으로 보여 준다.',
  input:{type:'object', required:['windows', 'used'], additionalProperties:false, properties:{
    windows:{type:'array', minItems:1, maxItems:2, description:'한도마다 고리 하나', items:{type:'object', required:['name', 'left'], additionalProperties:false, properties:{
      name:{type:'string', maxLength:12}, left:{type:'number', minimum:0, maximum:100, description:'남은 %'}, note:{type:'string', maxLength:20, description:'초기화까지 남은 시간'}}}},
    used:{type:'array', minItems:2, maxItems:48, description:'같은 간격으로 잰 사용량 %, 오래된 것부터', items:{type:'number', minimum:0, maximum:100}},
    note:{type:'string', maxLength:24, description:'그래프 아래 한 줄'}}},
  sample:{windows:[{name:'5시간 한도', left:64, note:'2시간 14분 뒤'}, {name:'주간 한도', left:38, note:'3일 6시간 뒤'}],
    used:[0, 6, 14, 15, 28, 41, 0, 3, 19, 33, 52, 58, 0, 9, 22, 36], note:'시간당 8%씩 쓰는 중'},
};
