---
name: market-monitor
version: 0.1.0
description: Compare weekly price observations for matching instruments.
---
# market-monitor

Compare weekly price observations for matching instruments. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Compare supplied closing prices exactly seven days apart. The name, source and currency must match. Use the same price basis for both days. Identical quotes count once. Missing or conflicting quotes and zero baselines are excluded. Copy the last JSON line into `market-brief` when comparable series are available. The pilot neither retrieves live prices nor infers causes.

## Synthetic example

```json
{
  "from": "2026-03-16",
  "to": "2026-03-23",
  "prices": [
    {
      "name": "Demo",
      "source": "Series A",
      "date": "2026-03-16",
      "currency": "USD",
      "close": 100
    },
    {
      "name": "Demo",
      "source": "Series A",
      "date": "2026-03-23",
      "currency": "USD",
      "close": 102
    },
    {
      "name": "Demo B",
      "source": "Series A",
      "date": "2026-03-16",
      "currency": "USD",
      "close": 100
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
