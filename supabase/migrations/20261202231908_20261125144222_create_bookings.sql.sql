/*
# Create bookings table

1. New Tables
- `bookings` — haircut booking requests from customers.
  - `id` (uuid, primary key)
  - `created_at` (timestamptz, when the request was sent)
  - `name` (text, customer name, 2-60 chars)
  - `phone` (text, valid phone number, 7-15 digits)
  - `service` (text, one of: Shop cut, Kids' cut, Home service)
  - `preferred_day` (text, one of: Weekday afternoon, Friday, Saturday, Sunday, Not sure)
  - `area` (text, nullable, area in Benin City for home service, max 80 chars)
  - `note` (text, nullable, optional message from the customer, max 300 chars)
  - `status` (text, booking progress: new, contacted, confirmed, cancelled; defaults to new)
2. Security
- Enable RLS on `bookings`.
- No grants to anon/authenticated: the site writes through a server route using the service role only, so customers cannot read or list other people's bookings.
- Grant all on `bookings` to `service_role` only.
*/

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  phone text not null check (
    phone ~ '^\+?[0-9[:space:]]+$'
    and char_length(regexp_replace(phone, '[^0-9]', '', 'g')) between 7 and 15
  ),
  service text not null check (service in ('Shop cut', 'Kids'' cut', 'Home service')),
  preferred_day text not null check (
    preferred_day in ('Weekday afternoon', 'Friday', 'Saturday', 'Sunday', 'Not sure')
  ),
  area text check (area is null or char_length(btrim(area)) between 1 and 80),
  note text check (note is null or char_length(note) <= 300),
  status text not null default 'new' check (
    status in ('new', 'contacted', 'confirmed', 'cancelled')
  )
);

alter table public.bookings enable row level security;

revoke all on table public.bookings from public, anon, authenticated;
grant all on table public.bookings to service_role;