# 데이터 작업 노트 디자인 시스템

검은 캔버스 위에 제목, 본문, 조작 영역 순서가 읽히도록 구성한다. 홈의 명조 제목과 구리색 읽기 링크는 대표 글에 시선을 모은다. 같은 성격의 요소는 공개 화면과 관리자 화면에서 같은 클래스를 쓴다.

## 원본 파일

- [토큰](app/design/tokens.css)에서 값을 정한다. 캔버스·표면·입력은 `--bg / --panel / --field`, 본문·보조 글자는 `--ink / --quiet`, 강조·오류·포커스는 `--accent / --bad / --focus`를 쓴다.
- 화면은 어두운 화면과 밝은 화면 둘이다. 처음은 어두운 화면이고 헤더의 해·달 버튼을 누르면 [theme.js](public/theme.js)가 `<html data-theme="light">`를 적고 기억한다. 밝은 값은 토큰 파일의 `:root[data-theme="light"]` 한 곳에 있다(분류색은 [parts.css](app/design/parts.css)). 새 화면은 토큰 이름만 쓰면 두 화면에 다 맞는다. 새 색 토큰을 만들면 밝은 값도 함께 적는다.
- 코멘트 상자는 누가 썼든 같은 손그림 테두리([hand-card](app/design/hand-card.js))를 두르고, 글보다 눈에 띄지 않게 가늘고 옅은 선을 쓴다. 누가 쓴 것인지는 상자 모양이 아니라 이름 앞 배지로 알린다.
- 이름이 보이는 곳에는 사용자 배지([badges](app/design/badges.js))를 이름 앞에 붙인다. 작업공간은 `writerName(이름, 배지)`, 공개 화면은 [WriterName](app/WriterName.jsx)을 쓴다. 누구의 배지인지는 `account.badge`에 있고, 빈칸이면 이름만 보인다. 색은 두 화면에서 같다.
- 글꼴은 UI·한글 본문 `--sans`(Pretendard), 제목 `--display`, 코드 `--mono`다. 글 속 제목(#, ##)은 본문처럼 `--sans`를 쓴다. 본문·메타·읽기·섹션·표제에 대응하는 `--type-*`를 선택한다. 간격은 `--space-xs`에서 `--space-xl`, 카드 안쪽은 `--pad`, 모서리는 `--radius-control / --radius / --radius-pill`이다.
- [프리미티브](app/design/primitives.css)는 공통 동작과 상태를, [화면 스타일](app/theme.css)은 배치와 홈 일러스트를 담당한다. Next가 공개 CSS를 묶고, [관리자 에셋 준비](scripts/admin-assets.mjs)가 동일한 파일을 로그인·복구·콜백에 제공한다. 생성 디렉터리의 파일을 직접 편집하지 않는다.

| 부품 | 적용 규칙 | 실제 사용처 |
|---|---|---|
| 버튼·링크 버튼 | 작업에는 button, 이동에는 href가 있는 a에 `.button`. 화면의 주 동작 하나에 `.button-primary`를 더한다. | 검색, 초기화, 로그인, 임시저장, 복구 후 돌아가기 |
| 폼 | `.field`인 label 안에 `.control`인 input·select·textarea를 넣는다. 떨어진 라벨은 for/id로 연결한다. 플레이스홀더는 보조 설명이다. | 전체 글 필터, 로그인, 편집기 |
| 필터 칩 | `.chip`에 목적지 URL을 준다. 선택한 항목 한 개에만 aria-current="true"를 준다. | [전체 글 필터](app/notes/Archive.jsx) |
| 태그 | 태그 이름은 [tagMark](app/design/tag.js)로만 그린다. `#이름` 알약이고, 누르는 태그는 `as:'button'`, 고른 것은 aria-pressed="true"다. | 글 읽기, 글 필터, 휴지통, 작업일지, 프로덕트 태그 탭 |
| 표면·카드 | `.surface`가 배경·반경·기본 여백을 소유한다. 카드 내부 정보 구조는 TopicCards·PostCard에 둔다. 링크 안에 별도 버튼을 넣지 않는다. | 주제 카드, 글 카드, 필터, 인증·편집 폼 |
| 상태 | `.status`와 role="status"를 쓴다. 작업 중에는 data-state="loading", 실패 시 "error". 문구로 결과와 다음 행동을 전달한다. | 검색 개수, 저장 버튼 옆 피드백, OAuth 콜백 |
| 헤더·폭 | [siteHeader](lib/site-header.js)와 `.nav-link`가 공통 탐색을 제공한다. `.wrap`은 셸 폭, 글·로그인·편집기는 각각 전용 폭 토큰을 사용한다. | 공개 React 셸과 관리자 HTML |

## 배치·키보드·상태

- 공개 홈과 글은 왼쪽(5분의 2)이 말을 거는 곳, 오른쪽(5분의 3)이 대답이 펼쳐지는 무대다([layout](app/(split)/layout.jsx), 모양은 [split.css](app/(split)/split.css)). 왼쪽은 위에서부터 공통 헤더, 입력 미리 써보기 배너([TryBanner](app/(split)/TryBanner.jsx): 비밀 글·파일·손글씨·방명록을 누르면 쓰는 자리에 놓인다. 비밀 글의 값은 `ask()`에 넘기지 않는다. 입력 바로 밑에는 그 입력을 붙인 요청을 적는다. 연필로 `/input_test`를 보내면 입력이 하나씩 놓인다), 공개한 글의 줄, 쓰는 자리([Write](app/(split)/Write.jsx)) 순서다. 대답을 글로 쌓지 않는다. LLM의 한마디는 맨 위 말풍선 하나에만 나온다. 미리 지어 둔 물음이나 대사로 대화를 흉내 내지 않는다.
- 무대([Stage](app/(split)/(stage)/Stage.jsx))에서는 카드들이 돈다([CardRing](app/(split)/CardRing.jsx)). 카드는 5:7의 얇은 카드이고 외곽선, 그림자, 질감 없이 같은 계열의 단색(뒷면, 조금 밝은 앞면, 옆면, 글자)으로만 그린다([card-back.css](app/(split)/card-back.css)). 앞면은 비어 있고 ㅇ, ㅎ, ㅈ은 카드마다 하나씩 [뒷면](app/(split)/CardBack.jsx)에 있다. 펼쳐지는 카드도 뒷면을 보이며 나와 뒤집힌다. 배너와 카드는 무채색 토큰만 쓰고, 넓은 화면의 왼쪽 칸은 작업공간의 사이드바와 같은 `--side`다. 쓰는 동안에는 무대가 바뀌지 않는다. Enter나 보내기를 누르면 보낸 글이 카드 한 장에 걸리고, 대답에 카드가 있으면 그 카드들이 대신 뜬다. 쓴 글은 저장하지 않는다. 기능의 카드는 `/features/…` 주소로 연다. 펼쳐진 카드는 전시라서 작업공간으로 가는 버튼이나 로그인 안내를 두지 않는다. 동작 줄이기를 켠 기기에서는 돌거나 펼쳐지는 움직임이 없다.
- 대답으로 뜨는 카드는 [app/cards](app/cards/index.js)에 있고 홈 화면을 모른다. 카드마다 폴더 하나에 설명, 값의 형식(JSON Schema), 예시 데이터를 적은 `spec.js`와 화면, CSS가 있다. 지금의 사용량, 발자취, 알림센터는 모형이고 홈에 나오지 않는다. 예시 데이터로 띄울 때는 '예시 데이터예요'라고 적는다. 공개 화면에 실제 개인 기록을 넣지 않는다.
- 입력칸에 놓는 입력 컴포넌트는 [app/inputs](app/inputs/index.js)에 있다. 날짜 띠, 손글씨, 파일이 폴더 하나씩이고 서로 모른다. 넣은 것은 넣는 대로 무대의 카드에 걸린다. 날짜 띠는 무대의 카드를 내리지 않고 발자취와 같이 움직인다.
- 대답은 [ask.js](app/(split)/ask.js)의 `ask({input, value})`가 `{say, cards:[{card, data}], input:{input, data}}`로 돌려준다. `input`은 왼쪽에 놓을 다음 입력이다. LLM은 이 함수 안에만 잇는다. 아직 이은 것이 없어 빈 대답이 온다.
- 글은 늘 [연필](app/(split)/Pencil.jsx)로 쓴다. 처음에는 글 칸을 펼쳐 두지 않고 연필만 보인다. 누르면 옆으로 길어져 글 칸이 된다. 알약은 넓은 화면과 좁은 화면이 같다. 연필과 로그인이 있고, 넓은 화면에서는 왼쪽 칸 맨 아래 가운데에 놓인다.
- 기능 카드의 설명(`about`)은 [home-tiles](admin/home-tiles.js)에 있다.
- 64rem 미만에서는 무대나 글만 보이고, 왼쪽은 입력이 놓이면 아래에서 올라온다. 알약 가운데 버튼으로 여닫고, 놓인 입력도 글도 없으면 그 버튼이 없다. 무대에서는 반만 올라와 카드가 바뀌는 것이 같이 보인다. 알약 오른쪽은 로그인 전에는 로그인, 로그인했으면 작업공간으로 간다. 공개 화면에는 세 줄 메뉴와 스크롤바가 없고. 푸터와 전체 글 링크도 없다.
- 글처럼 주소가 있는 콘텐츠는 `app/(split)/` 아래에 페이지를 만들고 [Pane](app/(split)/Pane.jsx)으로 감싼다. 무대에 펼칠 것은 `app/(split)/(stage)/` 아래에 둔다. 넓은 화면에서 오른쪽은 창의 스크롤을 쓰므로 칸에 따로 스크롤을 만들지 않는다.
- 글 줄은 번호(처음 공개한 글이 01), 카테고리, 제목, 짧은 요약, 쓴 사람과 날짜, 표지를 보인다. 표지가 없으면 글마다 정해진 [도형](app/design/post-shape.js)이 들어간다. 묶음 줄은 이름과 편수, 가장 새 글의 표지를 보이고, 누르면 든 글이 팝업에 나온다. 공개한 글이 있으면 홈의 무대 아래에 고정한 글이나 가장 새 글의 앞부분이 보인다.
- 글 관리에서 묶음을 누르면 묶음 페이지(`/editor/?group=`)가 열린다. 글 관리의 글 목록은 줄만 쓰고, 이미지 카드는 글 관리의 '묶음' 탭이 가진다([glass-card](app/design/glass-card.js), 모양은 [glass.css](app/design/glass.css)). 넓은 화면에서는 검색과 탐색을 가로로, 전체 글의 필터는 결과 옆에 둔다. 54rem 미만에서는 검색과 필터를 순차 배치하고 긴 제목은 줄바꿈한다.
- 조작 영역은 기본 44px 이상, 모바일 로그인 입력은 48px 이상이다. Tab 순서는 읽는 순서를 따르고 `:focus-visible`의 2px 외곽선과 3px 간격을 유지한다.
- hover는 명도 또는 밑줄로 표시한다. 네이티브 disabled는 조작을 막는다. 저장처럼 포커스를 보존해야 할 때는 aria-disabled와 이벤트 중복 방지 검사를 함께 쓴다.
- 작업 중 버튼에는 aria-busy, 옆의 상태 영역에는 진행 문구를 준다. 실패하면 입력을 유지하고 오류 문구를 읽어 준다. 오류 필드는 필요할 때 aria-invalid와 aria-describedby로 메시지를 연결한다. 상태를 색만으로 전달하지 않는다.

## 새 화면에 적용하는 예

아래는 현재 전체 글의 필터 컴포넌트에서 쓰는 조합이다. 관리자 HTML에서는 className을 class로 바꾼다.

```jsx
<label className="field">
  글 검색
  <input className="control" type="search" value={filters.q}
    onChange={event => update({q: event.target.value})} />
</label>
<button className="button" type="button"
  onClick={() => update({q: '', topic: '', sort: 'new'})}>초기화</button>
<p className="status" role="status">글 {results.length}개</p>
```

[375px 실제 화면](_review/system-375.webp) · [1440px 실제 화면](_review/system-1440.webp)

## ㅇㅎㅈ 심볼과 모션

[SVG 렌더러](app/design/brand-symbol.js)가 원본 네 획을 그린다. 기본값은 정적·장식용이며 너비 32px다. React에서는 같은 렌더러를 사용하는 컴포넌트를 가져온다.

```jsx
import BrandSymbol from './design/BrandSymbol';

<BrandSymbol size={48} motion="blink" />
<BrandSymbol size={32} label="ㅇㅎㅈ" />
```

서버에서 HTML이나 Liquid를 렌더할 때는 같은 옵션으로 `brandSymbol({size: 48, motion: 'blink'})`의 반환값을 템플릿에 넣는다. 두 방식 모두 사이트 테마 CSS를 로드한다. 크기는 너비(px)로 지정하며 높이는 원본 비율을 따른다. 위치와 여백은 부모 레이아웃이 정한다. 주변 제목과 의미가 겹치면 label을 생략하고, 독립적인 이미지일 때만 이름을 준다.

`motion="blink"`는 나타난 뒤 1초 후 200ms 동안 두 눈만 한 번 감았다 뜬다. 한 번 재생한 뒤 정지한다. 동작 시간과 이징은 [토큰](app/design/tokens.css), 움직임은 [모션 CSS](app/design/motion.css)에서 관리한다. 모션 줄이기를 선택한 기기에서는 정지한다. 공통 헤더는 `brandSymbol({size:42, motion:'repeat', trackPointer:true})`를 사용한다. 첫 깜빡임 이후 6초마다 두 눈이 약 200ms 동안 닫혔다 열린다.

시선 추적은 선택 사항이다. HTML과 React 모두 [공통 모듈](public/brand-gaze.js)을 페이지에 한 번 로드한다. 창 너비와 기본 입력 장치에 관계없이 실제 마우스 입력이 들어오면 SVG 내부의 `.brand-face` 그룹이 좌우 최대 8도, 상하 최대 4도로 돌아간다. 중심 8px 안에서는 정면을 보고 약 0.2초에 걸쳐 방향을 따라간다. 포인터가 화면을 벗어나면 정면으로 돌아온다. 얼굴 뒤 14 SVG 단위의 축을 기준으로 이동과 너비·높이 변화를 계산한다. 좌우 회전 시 가까운 쪽과 먼 쪽의 눈 크기를 최대 6.7%씩 보정하고 정면에서는 변환을 해제한다.

ㅈ을 기준으로 ㅎ 윗획은 최대 0.2px, 눈 그룹은 최대 0.4px 더 이동한다. 깜빡임은 그룹 안의 두 눈 경로에만 적용한다. 터치에서는 깜빡임만 재생하며 시스템 모션 줄이기를 켜면 모든 움직임이 멈춘다.

### 갱신 아이콘 버튼

- `createRefreshButton(label)`은 일반 버튼의 스타일과 Lucide 새로고침 아이콘을 재사용한다. 의미가 담긴 접근성 이름과 44px 터치 영역을 유지한다.
- 갱신 중에는 아이콘만 회전한다. 동작 줄이기 환경에서는 회전 대신 흐리게 표시한다. 이전 데이터는 그대로 유지하고, 로딩 문구로 카드 높이를 바꾸지 않는다.
- Claude 사용량 카드의 표시 코드는 `admin/features/dashboard/quota-card.js`, 값 고르기는 `quota-logic.js`에 있다. Supabase 조회는 같은 폴더의 `quota.js`가 맡는다.
