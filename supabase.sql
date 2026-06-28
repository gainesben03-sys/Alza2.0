-- Run this in the Supabase SQL editor to create the leads table.
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  email       text not null,
  score       int  not null,
  band        text not null,
  flagged     text[] default '{}',
  raw         jsonb,
  source      text default 'pulse-assessment'
);

-- Keep the table private. The API writes with the service-role key
-- (which bypasses RLS), so no public policies are needed. RLS on +
-- no policies = no anonymous access.
alter table public.leads enable row level security;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
