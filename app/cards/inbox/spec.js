export default {
  key:'inbox', title:'알림센터',
  about:'새로 온 글, 주문, 메시지를 한 줄씩 보여 준다. 줄을 누르면 읽은 것이 된다.',
  input:{type:'object', required:['items'], additionalProperties:false, properties:{
    items:{type:'array', minItems:1, maxItems:4, description:'새것부터', items:{type:'object', required:['kind', 'title', 'when'], additionalProperties:false, properties:{
      kind:{type:'string', maxLength:6, description:'어디서 왔는지: 글, 주문, 메시지'}, title:{type:'string', maxLength:60},
      when:{type:'string', maxLength:10, description:'방금, 2시간 전'}, unread:{type:'boolean'}}}}}},
  sample:{items:[
    {kind:'주문', title:'책상 조명이 도착했어요', when:'방금', unread:true},
    {kind:'글', title:'카드로 대답하는 화면', when:'1시간 전', unread:true},
    {kind:'메시지', title:'저녁에 사진 정리할까요?', when:'3시간 전', unread:true},
    {kind:'주문', title:'원두 500g을 보냈어요', when:'어제', unread:false}]},
};
