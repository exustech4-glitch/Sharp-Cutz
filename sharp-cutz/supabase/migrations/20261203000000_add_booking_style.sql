alter table public.bookings
  add column if not exists style text check (style is null or char_length(style) <= 60);
