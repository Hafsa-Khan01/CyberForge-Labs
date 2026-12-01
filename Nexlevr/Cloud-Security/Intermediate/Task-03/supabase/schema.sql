-- Booking Desk database schema
-- Run this script in the Supabase SQL Editor.

create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  full_name text not null check (char_length(trim(full_name)) between 1 and 80),
  email text not null check (char_length(email) between 3 and 254),
  event_date date not null check (event_date >= current_date),
  guests integer not null check (guests between 1 and 6),
  notes text check (notes is null or char_length(notes) <= 500),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Public visitors may submit a booking but cannot read existing bookings.
drop policy if exists "Allow public booking submissions" on public.bookings;
create policy "Allow public booking submissions"
on public.bookings
for insert
to anon, authenticated
with check (
  char_length(trim(full_name)) between 1 and 80
  and char_length(email) between 3 and 254
  and event_date >= current_date
  and guests between 1 and 6
  and (notes is null or char_length(notes) <= 500)
);

revoke all on table public.bookings from anon, authenticated;
grant insert on table public.bookings to anon, authenticated;
grant usage, select on sequence public.bookings_id_seq to anon, authenticated;

-- No public SELECT, UPDATE, or DELETE policy is created.
