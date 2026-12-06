# Claude Code prompt — Vercel deploy + mobile Lighthouse

Use this stock list for the page (not the older list): **Pegasus Size and Stock Snapshot, 8 December 2026**.

```
The Vercel ↔ GitHub connection is live for pegasus-43-phone-shoe-page.

1. Make sure the page uses stock from "Pegasus Size and Stock Snapshot, 8 December 2026" (not the older size and stock list).
2. Deploy / confirm the production URL on Vercel from this repo.
3. Fix any speed-related issues so we can meet speed-budget.json (performance_score_min 90, size_grid_shift_px_max 0, size_button_min_px 44) under Diego’s Slow 4G mobile settings (375×812, 3x DPR, Slow 4G, 4× CPU).
4. Run mobile Lighthouse against the live Vercel URL.
5. Save the Lighthouse report in the repo (e.g. docs/lighthouse-mobile-report.json and a short docs/lighthouse-mobile-summary.md) and commit + push.
```
