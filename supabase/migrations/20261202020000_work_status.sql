-- Question 1: work situation. "not_working" skips the income question, so pay,
-- money_left and housing_share are null for those rows.
alter table public.quiz_results
  add column work_status text check (work_status in ('employed', 'self_employed', 'not_working'));
create index quiz_results_work_status_idx on public.quiz_results (work_status);
