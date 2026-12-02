-- Paid variant ("Am I underpaid for my role?") rebuilt 2 Dec 2026: the result is the salary
-- band only, no tier. Both variants share this project, so these columns are null for life rows.
alter table public.quiz_results alter column tier drop not null;
alter table public.quiz_results
  add column role_id text,                -- roleId from salaryBenchmarks.json, or '_unlisted'
  add column industry text,
  add column seniority text check (seniority in ('junior', 'senior', 'manager', 'director')),
  add column work_mode text check (work_mode in ('office', 'hybrid', 'remote')),
  add column annual_leave text check (annual_leave in ('30', '31_35', '36_40', '40_plus')), -- calendar days
  add column benchmark_id text,           -- the salaryBenchmarks.json row used, if any
  add column band_position text check (band_position in ('below', 'within', 'above'));
-- Life rows always have a tier; paid rows never do.
alter table public.quiz_results
  add constraint quiz_results_tier_by_product check ((product = 'life') = (tier is not null));
