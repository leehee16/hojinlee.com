-- 글 묶음 종류를 둘로 정한다: 시리즈(폴더 역할)와 프로젝트. 이름은 taxonomy에 올린다.
insert into taxonomy.term (scheme, code, label_ko) values
  ('post_group_type', 'series', '시리즈'),
  ('post_group_type', 'project', '프로젝트')
on conflict do nothing;

-- 지금 있는 묶음은 모두 시리즈
update blog.post_groups set type = 'series' where type <> 'series';

comment on column blog.post_groups.type is '종류(taxonomy.term의 post_group_type). series(시리즈: 폴더 역할), project(프로젝트: 여러 글·메모·엔티티를 모아 보는 곳)';
