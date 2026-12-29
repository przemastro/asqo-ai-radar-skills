---
name: market-brief
version: 0.1.0
description: Compare closing prices seven days apart
---

# Compare closing prices seven days apart

Provide dated closing prices for each series from a consistent source and currency. The pilot reports a percentage change when both prices are present and the baseline is positive. It does not infer a cause.

## Local pilot

Pass an anonymized JSON object and review the returned text. This pilot has no network, storage or device access. Use ISO dates in YYYY-MM-DD format.

```json
{
  "from": "2026-01-05",
  "to": "2026-01-12",
  "indices": [
    {
      "name": "Demo",
      "previous": 100,
      "current": 102,
      "source": "Series A"
    }
  ]
}
```

From the repository root, run `node pilot.mjs market-brief` with the example or append the path to a sanitized JSON file. Run `node --test skill.test.mjs` from the skill directory.
