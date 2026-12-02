-- Two variants share one Supabase project. Tag every row that stores quiz or consent
-- data with the product that wrote it: 'life' (Where do you really stand in Dubai?)
-- or 'paid' (Am I underpaid for my role?).
alter table public.leads        add column product text not null default 'life' check (product in ('life', 'paid'));
alter table public.consents     add column product text not null default 'life' check (product in ('life', 'paid'));
alter table public.quiz_results add column product text not null default 'life' check (product in ('life', 'paid'));

create index leads_product_idx on public.leads (product);
create index quiz_results_product_idx on public.quiz_results (product);

-- Optional consent is now "share with recruiters and selected brands".
alter table public.consents drop constraint consents_type_check;
update public.consents set type = 'share' where type = 'recruiters';
alter table public.consents add constraint consents_type_check check (type in ('result', 'share'));
