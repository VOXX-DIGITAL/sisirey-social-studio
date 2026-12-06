-- Separate completed customer-facing portfolio work from other public repositories.
alter table public.projects
  add column if not exists is_portfolio_work boolean not null default false;
