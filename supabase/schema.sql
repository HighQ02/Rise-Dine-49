-- =========================================================
-- Pro Lunch 143 — Supabase schema
-- Run this in the Supabase SQL editor (or via `supabase db push`)
-- =========================================================

-- 1. Extension needed for gen_random_uuid()
create extension if not exists "pgcrypto";

-- 2. Table: dishes
create table if not exists public.dishes (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text,
  price         integer not null check (price >= 0),
  category      text not null check (category in ('breakfast', 'mains', 'bakery', 'coffee')),
  image_url     text,
  is_available  boolean not null default true,
  created_at    timestamptz not null default now()
);

-- Keep an index on category since the menu filters by it constantly
create index if not exists dishes_category_idx on public.dishes (category);
create index if not exists dishes_created_at_idx on public.dishes (created_at desc);

-- 3. Row Level Security
alter table public.dishes enable row level security;

-- Public (anon + authenticated) can read every dish — the menu is public.
drop policy if exists "Public read access" on public.dishes;
create policy "Public read access"
  on public.dishes
  for select
  to anon, authenticated
  using (true);

-- Only authenticated (admin) users can insert.
drop policy if exists "Authenticated insert access" on public.dishes;
create policy "Authenticated insert access"
  on public.dishes
  for insert
  to authenticated
  with check (true);

-- Only authenticated (admin) users can update (e.g. toggle is_available).
drop policy if exists "Authenticated update access" on public.dishes;
create policy "Authenticated update access"
  on public.dishes
  for update
  to authenticated
  using (true)
  with check (true);

-- Only authenticated (admin) users can delete.
drop policy if exists "Authenticated delete access" on public.dishes;
create policy "Authenticated delete access"
  on public.dishes
  for delete
  to authenticated
  using (true);

-- 4. Realtime — allow the menu grid to subscribe to changes
alter publication supabase_realtime add table public.dishes;

-- =========================================================
-- 5. Storage bucket for dish photos
-- =========================================================
insert into storage.buckets (id, name, public)
values ('dish-photos', 'dish-photos', true)
on conflict (id) do nothing;

-- Anyone can view images (bucket is public, but policy is explicit for clarity)
drop policy if exists "Public read dish photos" on storage.objects;
create policy "Public read dish photos"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'dish-photos');

-- Only authenticated users can upload/replace/delete photos
drop policy if exists "Authenticated upload dish photos" on storage.objects;
create policy "Authenticated upload dish photos"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'dish-photos');

drop policy if exists "Authenticated update dish photos" on storage.objects;
create policy "Authenticated update dish photos"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'dish-photos');

drop policy if exists "Authenticated delete dish photos" on storage.objects;
create policy "Authenticated delete dish photos"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'dish-photos');

-- =========================================================
-- 6. (Optional) seed a few sample rows so the menu isn't empty
-- =========================================================
insert into public.dishes (title, description, price, category, image_url, is_available)
values
  ('Фирменный флэт уайт', 'Двойной эспрессо, взбитое молоко, бархатная пенка', 1400, 'coffee', null, true),
  ('Овсяная каша с ягодами', 'Овсянка на миндальном молоке, сезонные ягоды, мёд', 2200, 'breakfast', null, true),
  ('Боул с лососем', 'Киноа, слабосолёный лосось, авокадо, соус понзу', 3900, 'mains', null, true),
  ('Круассан с миндалём', 'Слоёное тесто, миндальный крем, хрустящая корочка', 1600, 'bakery', null, false)
on conflict do nothing;
