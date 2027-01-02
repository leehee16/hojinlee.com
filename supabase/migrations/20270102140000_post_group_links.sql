-- 시리즈와 프로젝트에 엔티티와 할 일(작업일지의 일)을 심는다.
set local lock_timeout = '5s';

create table blog.post_group_entities (
  group_id uuid not null references blog.post_groups(id) on delete cascade,
  entity_id uuid not null references blog.entities(id) on delete cascade,
  main boolean not null default false,
  primary key (group_id, entity_id)
);
create index post_group_entities_entity_id on blog.post_group_entities (entity_id);
alter table blog.post_group_entities enable row level security;
revoke all on blog.post_group_entities from public, anon, authenticated;
grant all on blog.post_group_entities to service_role;
grant select, delete on blog.post_group_entities to authenticated;
grant insert (group_id, entity_id), update (main) on blog.post_group_entities to authenticated;
create policy owner_admin_all on blog.post_group_entities to authenticated
  using ((select auth.jwt() -> 'app_metadata' -> 'blog_admin') = 'true'::jsonb
    and exists (select 1 from blog.post_groups g join public.account w on w.key = g.writer where g.id = group_id and w.author_id = (select auth.uid())))
  with check ((select auth.jwt() -> 'app_metadata' -> 'blog_admin') = 'true'::jsonb
    and exists (select 1 from blog.post_groups g join public.account w on w.key = g.writer where g.id = group_id and w.author_id = (select auth.uid()))
    and exists (select 1 from blog.entities x where x.id = entity_id));
create policy workspace_reader on blog.post_group_entities for select to authenticated
  using (exists (select 1 from blog.post_groups g join public.account w on w.key = g.writer where g.id = group_id and w.author_id = (select public.readable_workspace('editor'))));
comment on table blog.post_group_entities is '묶음에 심은 엔티티. 한 줄 = 묶음 하나에 심은 엔티티 하나';
comment on column blog.post_group_entities.group_id is '글묶음 번호(blog.post_groups.id)';
comment on column blog.post_group_entities.entity_id is '엔티티 번호(blog.entities.id)';
comment on column blog.post_group_entities.main is '대표 엔티티면 true. 묶음마다 하나까지';
create unique index post_group_entities_main on blog.post_group_entities (group_id) where main;

create table blog.post_group_tasks (
  group_id uuid not null references blog.post_groups(id) on delete cascade,
  task_id uuid not null references work.task(id) on delete cascade,
  primary key (group_id, task_id)
);
create index post_group_tasks_task_id on blog.post_group_tasks (task_id);
alter table blog.post_group_tasks enable row level security;
revoke all on blog.post_group_tasks from public, anon, authenticated;
grant all on blog.post_group_tasks to service_role;
grant select, delete on blog.post_group_tasks to authenticated;
grant insert (group_id, task_id) on blog.post_group_tasks to authenticated;
create policy owner_admin_all on blog.post_group_tasks to authenticated
  using ((select auth.jwt() -> 'app_metadata' -> 'blog_admin') = 'true'::jsonb
    and exists (select 1 from blog.post_groups g join public.account w on w.key = g.writer where g.id = group_id and w.author_id = (select auth.uid())))
  with check ((select auth.jwt() -> 'app_metadata' -> 'blog_admin') = 'true'::jsonb
    and exists (select 1 from blog.post_groups g join public.account w on w.key = g.writer where g.id = group_id and w.author_id = (select auth.uid()))
    and exists (select 1 from work.task x where x.id = task_id));
create policy workspace_reader on blog.post_group_tasks for select to authenticated
  using (exists (select 1 from blog.post_groups g join public.account w on w.key = g.writer where g.id = group_id and w.author_id = (select public.readable_workspace('editor'))));
comment on table blog.post_group_tasks is '묶음에 심은 할 일. 한 줄 = 묶음 하나에 심은 작업일지의 일 하나';
comment on column blog.post_group_tasks.group_id is '글묶음 번호(blog.post_groups.id)';
comment on column blog.post_group_tasks.task_id is '일 번호(work.task.id)';

notify pgrst, 'reload schema';
