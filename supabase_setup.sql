-- guestbook_posts 테이블 생성
create table if not exists guestbook_posts (
  id uuid primary key default gen_random_uuid(),
  name text default '익명',
  message text not null,
  emoji text default '✨',
  color text default 'purple',
  created_at timestamp with time zone default now()
);

-- RLS(Row Level Security) 활성화
alter table guestbook_posts enable row level security;

-- 누구나 조회 가능
create policy "누구나 읽기 가능"
on guestbook_posts
for select
using (true);

-- 누구나 작성 가능
create policy "누구나 작성 가능"
on guestbook_posts
for insert
with check (true);
