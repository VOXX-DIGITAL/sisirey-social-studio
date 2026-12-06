-- Add public GitHub repository metadata to existing project rows.
alter table public.projects add column if not exists source_url text;
alter table public.projects add column if not exists primary_language text;
alter table public.projects add column if not exists stars_count integer not null default 0;
alter table public.projects add column if not exists repo_topics text[] not null default '{}';
alter table public.projects add column if not exists last_pushed_at timestamptz;

create unique index if not exists projects_user_source_url_idx
  on public.projects(user_id, source_url);
