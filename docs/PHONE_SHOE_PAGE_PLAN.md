# Pegasus 43 — 375px Phone Shoe Page Plan

**Source:** `Pegasus 43 size and stock list.json`  
**Product:** Nike Pegasus 43 · Black/White-Volt · HV7521-001 · **$140**  
**Viewport:** 375px wide  
**Scope:** Plan only — no code

---

## Page order (locked)

1. **Photo**
2. **Name and price**
3. **Size buttons**
4. **Tech copy**
5. **Reviews**

Buying path stays high: look → cost → size. Tech and reviews sit below so they never push sizes off the first screen.

---

## Section heights (fixed)

| Part | Height | Role |
|------|--------|------|
| Photo | **375px** | Full-bleed 1:1; reserve this height before the image loads so sizes do not jump |
| Name and price | **88px** | Nike Pegasus 43, Black/White-Volt, $140 |
| Size buttons | **320px** | 26 sizes from stock JSON; ≥44×44 tap targets |
| CTA | **64px** | Add to Bag / Notify Me |
| Tech copy | **200px** | Runner tech details |
| Reviews | **280px** | Rating summary + preview |

**Total content height:** 1327px (scrollable).

---

## First screen (no scroll to reach sizes)

On 375×667:

- **0–375:** Photo
- **375–463:** Name and price
- **463–667:** Size label + first rows of size buttons

She reaches sizes without scrolling. CTA, tech copy, and reviews are below the fold.

---

## Part specs

### Photo — 375px

- Width 375, height **375** (set height / aspect-ratio 1:1).
- Space reserved on first paint so late image load does not shift the size grid.
- Swipe gallery for more shots; no overlay badges on the photo.

### Name and price — 88px

Sits directly under the photo:

- Nike Pegasus 43
- Black/White-Volt
- $140 (same for every size in the stock list)

### Size buttons — 320px

- 26 sizes in `display_order` from the stock file.
- Grid: 4 columns; every button **≥44×44px** — including sold out.
- Sold-out sizes (**M 3.5 / W 5**, **M 10 / W 11.5**, **M 15.5 / W 17**, **M 16 / W 17.5**): stay in the grid at full size, muted/struck, still tappable → CTA becomes **Notify Me**.
- Low stock (M 4, 9, 9.5, 11, 15): same size; selectable; optional low cue that does not shrink the hit area.
- In stock: selectable → **Add to Bag**.

### Tech copy — 200px

Fixed block under sizes/CTA. Overflow scrolls inside the section; section height does not grow.

### Reviews — 280px

Fixed block at the bottom: aggregate rating + short review previews. More reviews open elsewhere; this section stays 280px.

---

## CTA rules

- No size selected → disabled “Select a Size”
- In stock / low stock → **Add to Bag**
- Sold out selected → **Notify Me**

---

## Builder checklist

- [ ] Order: Photo → Name and price → Size buttons → CTA → Tech copy → Reviews
- [ ] Lock heights: 375 / 88 / 320 / 64 / 200 / 280
- [ ] Photo height reserved before load (no layout jump)
- [ ] Sizes visible on first screen without scroll
- [ ] All size buttons ≥44×44, sold-out included and tappable
- [ ] Wire all 26 SKUs from the stock JSON
