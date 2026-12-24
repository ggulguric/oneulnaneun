create table if not exists public.readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reading_date date not null,
  input_key text not null,
  schedule text,
  reading jsonb not null,
  created_at timestamptz not null default now(),
  unique (user_id, input_key)
);

alter table public.readings enable row level security;

revoke all on public.readings from anon;
grant select, insert, delete on public.readings to authenticated;

create policy "read own readings" on public.readings
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own readings" on public.readings
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "delete own readings" on public.readings
  for delete to authenticated using ((select auth.uid()) = user_id);
