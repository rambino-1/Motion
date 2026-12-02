-- Weekly hours (asked after income; skipped when not working). Stored as the pill value:
-- 10 = "10 or fewer", 20, 40, 60 = "60+". Not used in scoring yet.
alter table public.quiz_results
  add column weekly_hours smallint check (weekly_hours in (10, 20, 40, 60));
-- The home-country question was removed; home_currency_* and fx_source columns stay for
-- older rows and are left null from now on.
