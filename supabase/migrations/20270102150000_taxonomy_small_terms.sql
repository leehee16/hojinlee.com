-- taxonomy.term에 작은 분류 목록의 이름을 넣는다. 이름만 복사하고 기존 표, 칸, 화면, 함수는 그대로 둔다.
--   action: 행위. life.fact.type의 32개와 check(확인), answer(답변)
--   entity_kind: 엔티티 유형. blog.entities.kind의 4개와 topic(주제, 태그를 엔티티로 옮길 때 쓸 유형)
--   product_kind: 물건 성격. purchase.product.kind의 3개
-- post_group_type 2개는 20270102130000에서 이미 넣었다.
set local lock_timeout = '5s';

insert into taxonomy.term (scheme, code, label_ko) values
  ('action', 'born', '태어남'),
  ('action', 'move_in', '이사 들어감'),
  ('action', 'move_out', '이사 나감'),
  ('action', 'stay', '머묾'),
  ('action', 'travel', '이동'),
  ('action', 'start', '시작'),
  ('action', 'pause', '쉼'),
  ('action', 'resume', '다시 함'),
  ('action', 'end', '끝남'),
  ('action', 'apply', '지원·접수'),
  ('action', 'take_exam', '응시'),
  ('action', 'result', '결과 나옴'),
  ('action', 'acquire', '자격·면허 취득'),
  ('action', 'receive', '통지·증명서 받음'),
  ('action', 'sign', '계약'),
  ('action', 'participate', '참여'),
  ('action', 'take_on', '역할 맡음'),
  ('action', 'decide', '결정'),
  ('action', 'ask', '요청·제안'),
  ('action', 'present', '발표'),
  ('action', 'study', '공부·연습'),
  ('action', 'research', '조사'),
  ('action', 'review', '검토'),
  ('action', 'check', '확인'),
  ('action', 'answer', '답변'),
  ('action', 'collect', '수집'),
  ('action', 'write', '글쓰기'),
  ('action', 'publish', '발행·배포'),
  ('action', 'create', '만들기'),
  ('action', 'set_up', '설치'),
  ('action', 'change', '고침·바꿈'),
  ('action', 'buy', '구매'),
  ('action', 'consume', '먹기·보기'),
  ('action', 'exercise', '운동'),
  ('entity_kind', 'service', '서비스'),
  ('entity_kind', 'person', '사람'),
  ('entity_kind', 'technology', '기술'),
  ('entity_kind', 'place', '장소'),
  ('entity_kind', 'topic', '주제'),
  ('product_kind', 'durable', '내구재'),
  ('product_kind', 'consumable', '소모품'),
  ('product_kind', 'service', '서비스')
on conflict do nothing;
