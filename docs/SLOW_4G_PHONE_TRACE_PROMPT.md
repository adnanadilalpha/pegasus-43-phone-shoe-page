# Slow 4G phone trace prompt (Chrome DevTools MCP)

Matches Diego Salazar’s **Web Platform Slow 4G Mobile Check Profile**.

## Prompt

```
Record a Chrome DevTools MCP performance trace of the Nike Pegasus phone page that matches Diego’s Slow 4G mobile check profile.

Use these exact settings:
- Viewport: 375 × 812 CSS px, deviceScaleFactor 3, mobile: true
- Network: Slow 4G — rttMs 150, throughputKbps 1638.4 (requestLatencyMs 562.5, downloadThroughputKbps 1474.56, uploadThroughputKbps 675)
- CPU: 4× slowdown

Do not use a desktop or unthrottled trace.

Report:
1. Total vertical movement (CSS px) of [data-testid="size-grid"] from first paint to fully loaded — must be 0 for the budget.
2. If the grid moves, name which of [data-testid="main-photo"] or [data-testid="price"] caused the shift (late load / late font above the grid).
3. The smaller of width and height (CSS px) for every [data-testid="size-button"] and [data-testid="size-button-sold-out"] — each must be ≥ 44.

Save the trace so it can be checked against speed-budget.json.
```

## Why this matters

The fixed **375px** photo height keeps the grid from jumping when the image loads late. This prompt is what proves that hold under Slow 4G + 4× CPU — the same conditions as the launch check.
