-- TEO schema (founder override 2 Dec 2026: no accounts; email gate after the quiz).
-- RLS is enabled on every table with NO anon/authenticated policies: the browser can
-- never read or write. All access goes through server routes using the service role.

create extension if not exists pgcrypto;

-- ───────────── leads ─────────────
-- One row per email-gate submission. manage_token powers the /preferences email link.
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  first_name text not null check (char_length(first_name) between 1 and 80),
  email text not null check (char_length(email) between 3 and 254),
  locale text not null default 'en',
  manage_token uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index leads_email_idx on public.leads (lower(email));

-- ───────────── consents (append-only history) ─────────────
-- 'result'     : required — send the result + interview guide.
-- 'recruiters' : optional, unticked by default (renamed 'share' in 20261202010000_product_column.sql).
create table public.consents (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  type text not null check (type in ('result', 'recruiters')),
  granted boolean not null,
  granted_at timestamptz,
  withdrawn_at timestamptz,
  copy_version text not null,
  created_at timestamptz not null default now()
);
create index consents_lead_type_idx on public.consents (lead_id, type, created_at desc);

-- ───────────── quiz_results ─────────────
-- housing_share is a PERCENTAGE 0–100 (see src/lib/scoring/score.ts).
-- Only written after the email gate (skipped gates store nothing).
create table public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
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
create index quiz_results_lead_idx on public.quiz_results (lead_id, created_at desc);

alter table public.leads enable row level security;
alter table public.consents enable row level security;
alter table public.quiz_results enable row level security;
-- Intentionally no policies: deny all for anon/authenticated.

-- Current consent state per lead (latest row per type).
create view public.current_consents with (security_invoker = true) as
select distinct on (lead_id, type) lead_id, type, granted, granted_at, withdrawn_at, created_at
from public.consents
order by lead_id, type, created_at desc;
