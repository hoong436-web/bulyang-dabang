
-- 불량다방 사장실 관리자 인증 설정
-- 사장 전용 계정: hoong436@gmail.com

alter table public.profiles
  add column if not exists role text not null default 'member';

alter table public.profiles
  drop constraint if exists profiles_role_check;

alter table public.profiles
  add constraint profiles_role_check
  check (role in ('member','admin'));

-- 일반 회원의 관리자 권한 자가 부여 방지
drop policy if exists "profile self insert" on public.profiles;

create policy "profile self insert"
on public.profiles
for insert to authenticated
with check (auth.uid() = id and role = 'member');

-- 사장 계정에 관리자 권한 부여
do $$
declare
  v_user_id uuid;
  v_email text := lower('hoong436@gmail.com');
  v_pager text;
  v_name text := '사장 관리자';
begin
  select id into v_user_id
  from auth.users
  where lower(email) = v_email
  limit 1;

  if v_user_id is null then
    raise exception '사장 계정을 찾을 수 없습니다. Authentication > Users에서 먼저 계정을 생성하세요.';
  end if;

  update public.profiles
  set role = 'admin'
  where id = v_user_id;

  if not found then
    if exists (
      select 1 from public.profiles
      where display_name = v_name
    ) then
      v_name := '사장 관리자 ' ||
        left(replace(v_user_id::text,'-',''),4);
    end if;

    loop
      v_pager := (1000 + floor(random()*9000))::int::text;
      exit when not exists (
        select 1 from public.profiles
        where pager_no = v_pager
      );
    end loop;

    insert into public.profiles
      (id, display_name, pager_no, role)
    values
      (v_user_id, v_name, v_pager, 'admin');
  end if;
end $$;
