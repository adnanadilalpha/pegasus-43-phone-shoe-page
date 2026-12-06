# Mobile Lighthouse summary

**URL:** https://pegasus-43-phone-shoe-page.vercel.app  
**Stock:** Pegasus Size and Stock Snapshot, 8 December 2026  
**Profile:** Diego Slow 4G mobile (375×812 @3x, rtt 150ms, 1638.4 Kbps, 4× CPU)

## Performance score: **90** (budget ≥ 90)

### Layout shift (size grid stillness)

**CLS = `0`** — no vertical movement of the size grid from first paint to fully loaded under Slow 4G. This is the Lighthouse layout-shift number that proves the grid stays still (`size_grid_shift_px_max: 0`).

| Metric | Value | Score |
|--------|-------|-------|
| FCP | 1.3 s | 0.98 |
| LCP | 1.7 s | 0.99 |
| TBT | 390 ms | 0.68 |
| **CLS (layout shift)** | **0** | **1** |
| Speed Index | 2.7 s | 0.96 |
| TTI | 2.1 s | 0.99 |

## Budget check

- `performance_score_min` 90 → **pass**
- `size_grid_shift_px_max` 0 → layout shift **0** (pass)
- `size_button_min_px` 44 → enforced in UI (`min-h-11`)

## Notes

- Main remaining opportunity: reduce unused JavaScript (~53 KiB est.).
- Full JSON/HTML reports: `docs/lighthouse/mobile-report.json`, `docs/lighthouse/mobile-report.html`.
