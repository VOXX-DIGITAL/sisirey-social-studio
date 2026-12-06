-- SISIREY SOCIAL STUDIO: first-run schema
-- Run this in Supabase SQL Editor. Every content table is private to its owner.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.brand_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  studio_name text not null default 'Sisirey Studio',
  brand_voice text,
  primary_color text not null default '#285e4a',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  website_url text,
  summary text,
  client_name text,
  source_url text,
  primary_language text,
  stars_count integer not null default 0 check (stars_count >= 0),
  repo_topics text[] not null default '{}',
  last_pushed_at timestamptz,
  is_portfolio_work boolean not null default false,
  cover_asset_id uuid,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null,
  format text not null default 'image' check (format in ('image', 'carousel', 'reel', 'story')),
  caption text,
  hashtags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'ready', 'scheduled', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  storage_path text not null,
  file_name text not null,
  media_type text not null check (media_type in ('image', 'video')),
  mime_type text,
  file_size_bytes bigint check (file_size_bytes is null or file_size_bytes >= 0),
  alt_text text,
  created_at timestamptz not null default now(),
  unique (user_id, storage_path)
);

alter table public.projects drop constraint if exists projects_cover_asset_id_fkey;
alter table public.projects add constraint projects_cover_asset_id_fkey
  foreign key (cover_asset_id) references public.media_assets(id) on delete set null;

create table if not exists public.content_queue (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null unique references public.content_posts(id) on delete cascade,
  scheduled_for timestamptz not null,
  timezone text not null default 'Asia/Kolkata',
  state text not null default 'scheduled' check (state in ('scheduled', 'publishing', 'published', 'failed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.publishing_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid references public.content_posts(id) on delete set null,
  platform text not null default 'instagram',
  outcome text not null check (outcome in ('success', 'failure')),
  platform_post_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.hashtag_groups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  hashtags text[] not null default '{}',
  created_at timestamptz not null default now(),
  unique (user_id, name)
);

create table if not exists public.post_analytics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.content_posts(id) on delete cascade,
  captured_at timestamptz not null default now(),
  reach bigint check (reach is null or reach >= 0),
  impressions bigint check (impressions is null or impressions >= 0),
  likes bigint check (likes is null or likes >= 0),
  comments bigint check (comments is null or comments >= 0),
  saves bigint check (saves is null or saves >= 0),
  shares bigint check (shares is null or shares >= 0),
  unique (post_id, captured_at)
);

create index if not exists projects_user_updated_idx on public.projects(user_id, updated_at desc);
create unique index if not exists projects_user_source_url_idx on public.projects(user_id, source_url);
create index if not exists posts_user_created_idx on public.content_posts(user_id, created_at desc);
create index if not exists queue_user_schedule_idx on public.content_queue(user_id, scheduled_for);
create index if not exists analytics_user_captured_idx on public.post_analytics(user_id, captured_at desc);

-- Create a profile row when Supabase Auth creates a user. No secrets are stored here.
create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

alter table public.profiles enable row level security;
alter table public.brand_settings enable row level security;
alter table public.projects enable row level security;
alter table public.content_posts enable row level security;
alter table public.media_assets enable row level security;
alter table public.content_queue enable row level security;
alter table public.publishing_logs enable row level security;
alter table public.hashtag_groups enable row level security;
alter table public.post_analytics enable row level security;

drop policy if exists "profiles: owner access" on public.profiles;
drop policy if exists "brand settings: owner access" on public.brand_settings;
drop policy if exists "projects: owner access" on public.projects;
drop policy if exists "posts: owner access" on public.content_posts;
drop policy if exists "media: owner access" on public.media_assets;
drop policy if exists "queue: owner access" on public.content_queue;
drop policy if exists "publishing logs: owner access" on public.publishing_logs;
drop policy if exists "hashtag groups: owner access" on public.hashtag_groups;
drop policy if exists "analytics: owner access" on public.post_analytics;

create policy "profiles: owner access" on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "brand settings: owner access" on public.brand_settings for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "projects: owner access" on public.projects for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "posts: owner access" on public.content_posts for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "media: owner access" on public.media_assets for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "queue: owner access" on public.content_queue for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "publishing logs: owner access" on public.publishing_logs for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "hashtag groups: owner access" on public.hashtag_groups for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "analytics: owner access" on public.post_analytics for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Create a PRIVATE bucket in Supabase Storage named sisirey-media before uploads are enabled.
-- Storage object policies will be added with the media upload milestone.
