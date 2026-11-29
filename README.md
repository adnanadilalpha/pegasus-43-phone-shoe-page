# Pegasus 43 — Phone Shoe Page

Next.js + Tailwind CSS product detail page for **Nike Pegasus 43** (Black/White-Volt, $140), designed for a **375px** phone viewport.

## Features

- Real product photo gallery (fixed 375×375 so layout does not jump)
- Name, colorway, and price shown once above sizes
- All **26** sizes from stock JSON via `size_label`
- Sold-out sizes stay in the grid (greyed + diagonal), same tap size
- CTA switches between Select a Size / Add to Bag / Notify Me

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Data

- Live sizes: [`src/data/sizes.json`](src/data/sizes.json)
- Source list + plan: [`docs/`](docs/)

## Project structure

```
src/
  app/           # Next.js routes + global styles
  components/    # ShoePage, ProductGallery, SizeGrid
  data/          # sizes.json, gallery config
  lib/           # stock helpers, cn()
  types/         # SizeSku types
public/          # Product images
docs/            # Plan + original stock list
```
