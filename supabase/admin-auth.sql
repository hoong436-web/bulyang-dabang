-- 불량다방 사장실 관리자 인증 설정
-- 1) Supabase Dashboard > Authentication > Users > Add user 에서
--    사장 전용 이메일/비밀번호 계정을 먼저 생성하고 이메일 인증을 완료하세요.
-- 2) 아래 ADMIN_EMAIL을 실제 사장 계정 이메일로 바꾼 뒤 SQL Editor에서 실행하세요.
-- 기존 profiles / pager_messages / graffiti 데이터는 삭제하지 않습니다.

alter table public.profiles
  add column if not exists role text not null default 'member';

alter table public.profiles
  drop constraint if exists profiles_role_check;

alter table public.profiles
  add constraint profiles_role_check check (role in ('member','admin'));

-- 일반 회원은 자기 프로필을 만들 수 있지만 admin 권한을 스스로 부여할 수 없습니다.
drop policy if exists "profile self insert" on public.profiles;
create policy "profile self insert" on public.profiles
for insert to authenticated
with check (auth.uid() = id and role = 'member');

-- 사장 Auth 계정에만 관리자 역할을 부여하고, profiles 행이 없으면 생성합니다.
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
    raise exception 'ADMIN_EMAIL과 일치하는 Auth 사용자가 없습니다. 먼저 Authentication > Users에서 사장 계정을 생성하세요.';
  end if;

  update public.profiles
  set role = 'admin'
  where id = v_user_id;

  if not found then
    if exists(select 1 from public.profiles where display_name = v_name) then
      v_name := '사장 관리자 ' || left(replace(v_user_id::text,'-',''),4);
    end if;

    loop
      v_pager := (1000 + floor(random()*9000))::int::text;
      exit when not exists(select 1 from public.profiles where pager_no = v_pager);
    end loop;

    insert into public.profiles(id, display_name, pager_no, role)
    values(v_user_id, v_name, v_pager, 'admin');
  end if;
end $$;
