-- ==========================================================================
-- SHON Networking & Technologies — God Mode CMS Configuration Table
-- Run this inside Supabase Dashboard -> SQL Editor -> New Query
-- ==========================================================================

create table if not exists public.god_config (
  id integer primary key default 1 check (id = 1),
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

grant usage on schema public to anon, authenticated;
grant select on public.god_config to anon, authenticated;
grant all on public.god_config to authenticated;

alter table public.god_config enable row level security;

drop policy if exists "Public read god_config" on public.god_config;
create policy "Public read god_config"
  on public.god_config for select
  to anon, authenticated
  using (true);

drop policy if exists "Auth manage god_config" on public.god_config;
create policy "Auth manage god_config"
  on public.god_config for all
  to authenticated
  using (true)
  with check (true);

insert into public.god_config (id, config)
values (1, '{}'::jsonb)
on conflict (id) do nothing;
