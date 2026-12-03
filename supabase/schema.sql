-- Supabase SQL Editor에서 실행
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null unique,
  pager_no char(4) not null unique,
  created_at timestamptz not null default now()
);
create table if not exists public.pager_messages (
  id bigint generated always as identity primary key,
  sender uuid not null references public.profiles(id) on delete cascade,
  recipient uuid not null references public.profiles(id) on delete cascade,
  message varchar(80) not null,
  created_at timestamptz not null default now()
);
create table if not exists public.graffiti (
  id bigint generated always as identity primary key,
  character_key text not null,
  author uuid references public.profiles(id) on delete set null,
  image_path text not null,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.pager_messages enable row level security;
alter table public.graffiti enable row level security;
create policy "profiles readable to signed in users" on public.profiles for select to authenticated using (true);
create policy "profile self insert" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "profile self update" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "message sender insert" on public.pager_messages for insert to authenticated with check (auth.uid() = sender);
create policy "sender or recipient reads message" on public.pager_messages for select to authenticated using (auth.uid() = sender or auth.uid() = recipient);
create policy "graffiti readable" on public.graffiti for select to authenticated using (true);
create policy "graffiti self insert" on public.graffiti for insert to authenticated with check (auth.uid() = author);
