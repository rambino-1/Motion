-- TEO initial schema (spec §3). RLS on every table; users only see/insert/update their own rows.

create extension if not exists pgcrypto;

-- ───────────── profiles ─────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null,
  preferred_language text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ───────────── consents (append-only history) ─────────────
create table public.consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null check (type in ('service', 'partners')),
  granted boolean not null,
  granted_at timestamptz,
  withdrawn_at timestamptz,
  copy_version text not null,
  created_at timestamptz not null default now()
);
create index consents_user_type_idx on public.consents (user_id, type, created_at desc);

-- ───────────── quiz_results ─────────────
-- housing_share is a PERCENTAGE 0–100 (see src/lib/scoring/score.ts).
create table public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  answers jsonb not null,
  tier text not null check (tier in ('survivor','striver','saver','quiet_wealth','dubai_flex','dreamer')),
  money_left numeric,
  housing_share numeric,
  home_currency_amount numeric,
  home_currency_code text,
  fx_source text,
  locale text,
  created_at timestamptz not null default now()
);
create index quiz_results_user_idx on public.quiz_results (user_id, created_at desc);

-- ───────────── deletion_requests ─────────────
-- Deletion is handled manually in this build; requests are recorded here.
create table public.deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'done')),
  requested_at timestamptz not null default now()
);

-- ───────────── RLS ─────────────
alter table public.profiles enable row level security;
alter table public.consents enable row level security;
alter table public.quiz_results enable row level security;
alter table public.deletion_requests enable row level security;

create policy "own profile: select" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "own profile: update" on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "own consents: select" on public.consents for select to authenticated using ((select auth.uid()) = user_id);
-- Append-only: users can add a new grant/withdraw row, never edit history. Service consent can't be withdrawn here.
create policy "own consents: insert partners" on public.consents for insert to authenticated
  with check ((select auth.uid()) = user_id and type = 'partners');

-- Answers may only be written once the user holds a current service consent.
create policy "own results: select" on public.quiz_results for select to authenticated using ((select auth.uid()) = user_id);
create policy "own results: insert" on public.quiz_results for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.consents c
      where c.user_id = (select auth.uid()) and c.type = 'service' and c.granted and c.withdrawn_at is null
    )
  );

create policy "own deletion: select" on public.deletion_requests for select to authenticated using ((select auth.uid()) = user_id);
create policy "own deletion: insert" on public.deletion_requests for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- ───────────── new-user trigger ─────────────
-- Sign-up passes name, language and both consent choices as user metadata.
-- The profile and consent rows are created here so they exist even before the
-- email code is verified. Service consent is mandatory: sign-up fails without it.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  partners boolean := coalesce((meta ->> 'consent_partners')::boolean, false);
  version text := coalesce(meta ->> 'consent_copy_version', 'unknown');
begin
  if coalesce((meta ->> 'consent_service')::boolean, false) is not true then
    raise exception 'service consent required';
  end if;

  insert into public.profiles (id, full_name, email, preferred_language)
  values (
    new.id,
    coalesce(nullif(trim(meta ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    new.email,
    coalesce(meta ->> 'preferred_language', 'en')
  );

  insert into public.consents (user_id, type, granted, granted_at, copy_version)
  values
    (new.id, 'service', true, now(), version),
    (new.id, 'partners', partners, case when partners then now() end, version);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep profiles.email in sync with auth email.
create or replace function public.handle_user_email_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles set email = new.email, updated_at = now() where id = new.id;
  return new;
end;
$$;

create trigger on_auth_user_email_changed
  after update of email on auth.users
  for each row when (old.email is distinct from new.email)
  execute function public.handle_user_email_change();
