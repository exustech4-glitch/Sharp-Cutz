/*
# Add style column to bookings

1. Modified Tables
- `bookings`: add nullable `style` column (text, max 60 chars) recording which haircut style the customer picked from the styles gallery. Nullable so bookings made outside the gallery (plain "Book now") keep working without a style.
2. Security
- No policy or grant changes: the table stays service-role-only.
*/

alter table public.bookings add column if not exists style text check (style is null or char_length(btrim(style)) between 1 and 60);