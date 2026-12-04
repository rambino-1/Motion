-- MyVibe (3 Dec 2026): no email gate. The ONLY thing ever saved is an optional
-- "send me my plan" opt-in. RLS on, no policies: the browser can never read or write;
-- server routes use the service role.

create table public.myvibe_plans (
  id uuid primary key default gen_random_uuid(),
  channel text not null check (channel in ('email', 'whatsapp')),
  contact text not null check (char_length(contact) between 3 and 254),
  first_name text check (first_name is null or char_length(first_name) between 1 and 40),
  locale text not null default 'en',
  vibe text not null check (vibe in ('operator','rainmaker','tastemaker','insider','anchor','night_owl','sun_seeker','pathfinder')),
  answers jsonb not null,
  -- Consent to store the above and send the plan (required to submit; never pre-ticked).
  consent_plan boolean not null check (consent_plan),
  consent_at timestamptz not null default now(),
  consent_copy_version text not null,
  manage_token uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now()
);
create index myvibe_plans_contact_idx on public.myvibe_plans (channel, lower(contact));

alter table public.myvibe_plans enable row level security;
-- Intentionally no policies: deny all for anon/authenticated.
