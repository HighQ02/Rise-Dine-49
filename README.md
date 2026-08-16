# ProLunch 143 — React redesign

This version keeps the existing Next.js + React + Supabase architecture, but completely redesigns the public UI and admin UI around the ProLunch 143 visual language from the supplied logo: bright blue/cyan/orange/yellow cards, thick black outlines, sticker-like components, hand-drawn details, oversized typography and playful motion.

## Run

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Public site: `http://localhost:3000`

Menu: `http://localhost:3000/menu`

Admin: `http://localhost:3000/admin`

## Supabase

The existing `supabase/schema.sql` is preserved. It still provides the `dishes` table, RLS policies, realtime updates and the `dish-photos` storage bucket.

## Brand asset

`public/prolunch-logo.png` is based on the logo supplied with the redesign request and is used as the main hero sticker.

## Main redesign files

- `app/globals.css` — complete visual system and responsive styles
- `components/Navbar.jsx` — sticker-style navigation
- `components/HeroSection.jsx` — large brand hero
- `components/FeaturesSection.jsx` — colored feature cards
- `components/FeaturedMenuPreview.jsx` — live Supabase menu preview
- `components/MenuSection.jsx` — full live menu with category filters
- `components/DishCard.jsx` — redesigned dish cards
- `components/LocationSection.jsx` — atmosphere + location/2GIS block
- `components/Footer.jsx` — branded footer
- `components/admin/*` — redesigned admin login, dish form and dish list

The Supabase data model and menu CRUD behavior are intentionally preserved while the presentation layer is redesigned.
