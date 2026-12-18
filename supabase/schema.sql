create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reference text not null unique,
  lesson text not null,
  date date not null,
  time text not null,
  email text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

create policy "Customers read their own bookings"
  on public.bookings for select using (auth.uid() = user_id);

create policy "Customers create their own bookings"
  on public.bookings for insert with check (auth.uid() = user_id);
