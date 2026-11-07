create table if not exists leads(
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name text not null, email text not null, service text, message text not null,
  status text not null default 'new' check (status in ('new','contacted','won','lost'))
);
alter table leads enable row level security;
create policy "public can send enquiries" on leads for insert to anon with check (true);
create policy "team can read" on leads for select to authenticated using (true);
create policy "team can update" on leads for update to authenticated using (true);
-- Then: Auth > Providers > turn OFF public sign-ups, and invite your team by email.
