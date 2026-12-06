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

## Speed budget (Slow 4G launch check)

Repo-root [`speed-budget.json`](speed-budget.json) — required by Diego’s mobile check profile:

| Key | Value | Meaning |
|-----|-------|---------|
| `performance_score_min` | `90` | Lighthouse mobile performance ≥ 90 |
| `size_grid_shift_px_max` | `0` | Size grid must not move vertically |
| `size_button_min_px` | `44` | Every size button (incl. sold out) ≥ 44×44 |

Trace prompt (Chrome DevTools MCP, Slow 4G + 4× CPU): [`docs/SLOW_4G_PHONE_TRACE_PROMPT.md`](docs/SLOW_4G_PHONE_TRACE_PROMPT.md)

**Live:** https://pegasus-43-phone-shoe-page.vercel.app  
**Stock source:** Pegasus Size and Stock Snapshot, 8 December 2026  
**Latest mobile Lighthouse:** [`docs/lighthouse/mobile-summary.md`](docs/lighthouse/mobile-summary.md) (score **90**)  

**Layout shift (CLS): `0`** — the size grid stays still from first paint to fully loaded on Slow 4G mobile (meets `size_grid_shift_px_max: 0`).

## Data

- Live sizes: [`src/data/sizes.json`](src/data/sizes.json)
- Source list + plan: [`docs/`](docs/)

## Project structure

```
speed-budget.json   # Launch check limits
src/
  app/              # Next.js routes + global styles
  components/       # ShoePage, ProductGallery, SizeGrid
  data/             # sizes.json, gallery config
  lib/              # stock helpers, cn()
  types/            # SizeSku types
public/             # Product images
docs/               # Plan, stock list, Slow 4G trace prompt
```
