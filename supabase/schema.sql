-- 불량다방 Supabase 초기 설정
-- Supabase > SQL Editor > New query 에 전체 붙여넣고 Run

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null unique,
  pager_no varchar(4) not null unique check (pager_no ~ '^[0-9]{3,4}$'),
  created_at timestamptz not null default now()
);

create table if not exists public.pager_messages (
  id bigint generated always as identity primary key,
  sender uuid not null references public.profiles(id) on delete cascade,
  recipient uuid not null references public.profiles(id) on delete cascade,
  message varchar(4) not null check (message ~ '^[0-9]{3,4}$'),
  created_at timestamptz not null default now()
);

create table if not exists public.graffiti (
  id bigint generated always as identity primary key,
  character_key text not null check (character_key in ('public','owner','manager') or character_key like 'girl-%'),
  author uuid references public.profiles(id) on delete set null,
  image_data text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.pager_messages enable row level security;
alter table public.graffiti enable row level security;

drop policy if exists "profiles readable by members" on public.profiles;
create policy "profiles readable by members" on public.profiles
for select to authenticated using (true);

drop policy if exists "profile self insert" on public.profiles;
create policy "profile self insert" on public.profiles
for insert to authenticated with check (auth.uid() = id);

drop policy if exists "message sender insert" on public.pager_messages;
create policy "message sender insert" on public.pager_messages
for insert to authenticated with check (auth.uid() = sender);

drop policy if exists "sender or recipient reads message" on public.pager_messages;
create policy "sender or recipient reads message" on public.pager_messages
for select to authenticated using (auth.uid() = sender or auth.uid() = recipient);

drop policy if exists "members read graffiti" on public.graffiti;
create policy "members read graffiti" on public.graffiti
for select to authenticated using (true);

drop policy if exists "members add graffiti" on public.graffiti;
create policy "members add graffiti" on public.graffiti
for insert to authenticated with check (auth.uid() = author);

-- 실시간 삐삐 호출을 위해 Realtime publication에 메시지 테이블 추가
do $$
begin
  alter publication supabase_realtime add table public.pager_messages;
exception when duplicate_object then
  null;
end $$;
