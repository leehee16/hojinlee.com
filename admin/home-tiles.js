// 메인 홈 카드 목록. 홈(Next)과 작업공간 홈 관리가 같이 읽는다.
// ask: 홈에서 고르는 말. say: 골랐을 때 얼굴이 말풍선으로 하는 한마디.
// about: 홈에서 기능을 열었을 때 보이는 설명.
// key는 home.tile_pins.tile_key에 그대로 저장되므로 바꾸면 기존 고정이 풀린다.
export const homeTiles = [
  {key:'clipboard', name:'클립보드 AI 정리', href:'/clipboard/', ask:'복사해 둔 건 다 어디로 가?', say:'여기 다 모여요', about:'텍스트와 파일을 한곳에 저장하고 분류합니다. 저장한 것은 검색으로 다시 찾고, 다 쓴 것은 보관합니다.'},
  {key:'timeline', name:'타임라인', href:'/timeline/', ask:'어제 무슨 일이 있었더라?', say:'하루씩 모아 뒀어요', about:'주문과 배송, 메일, 클립보드, 글처럼 흩어진 일을 날짜별로 한 줄씩 모읍니다.'},
  {key:'things', name:'물건', href:'/things/', ask:'이 물건 언제 샀지?', say:'산 날부터 적어 둬요', about:'가진 물건과 그 물건의 이력을 기록합니다. 주문부터 도착, 소유가 바뀐 일까지 시간순으로 봅니다.'},
  {key:'notes', name:'글', href:'/notes/', ask:'요즘 무슨 글을 써?', say:'천천히 쓰고 있어요', about:'공개한 글을 모았습니다. 제목과 설명으로 검색하고 카테고리로 거릅니다.'},
  {key:'worklog', name:'작업일지', href:'/worklog/', ask:'오늘 뭐 했어?', say:'한 줄씩 적어요', about:'그날 한 일을 한 줄씩 적고, 결과와 요구사항, 확인한 사실을 함께 남깁니다.'},
  {key:'garden', name:'트래커', href:'/trackers/', ask:'매일 하는 일은 어떻게 기억해?', say:'하루 한 번 눌러요', about:'했는지 안 했는지를 하루 한 번 누르고, 주간 칸과 달력으로 돌아봅니다.'},
];

// 로그인하지 않아도 열리는 기능인가. 나머지는 작업공간 안에 있다.
export const isPublicTile = tile => tile.href === '/notes/';

// 저장된 고정 목록(행)에서 지금 있는 카드만 고정한 순서대로 돌려준다.
export function pinnedTiles(rows) {
  const byKey = new Map(homeTiles.map(tile => [tile.key, tile]));
  return (Array.isArray(rows) ? rows : [])
    .map(row => byKey.get(row?.tile_key))
    .filter(Boolean);
}
