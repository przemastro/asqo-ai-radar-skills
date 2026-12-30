---
name: ai-news-collector
version: 0.1.0
description: Summarize dated AI news with source links.
---
# ai-news-collector

Summarize dated AI news with source links. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Supply dated public items from the Hub. Optional `sources` limits the report to specific source names. The latest item for each public URL wins. Shows up to 20 items with brief excerpts. This skill does not retrieve material or verify claims.

## Synthetic example

```json
{
  "sources": [
    "Team A",
    "Vendor"
  ],
  "articles": [
    {
      "title": "UI test automation",
      "url": "https://example.org/study/1",
      "date": "2026-03-16",
      "source": "Team A",
      "kind": "paper",
      "text": "The model detected 15 defects across 20 scenarios.",
      "studyId": "ui-1",
      "limitations": "One demo application."
    },
    {
      "title": "Independent UI test replication",
      "url": "https://example.org/study/2",
      "date": "2026-03-19",
      "source": "Team B",
      "kind": "replication",
      "text": "On another application, the model detected 9 of 20 defects.",
      "studyId": "ui-1"
    },
    {
      "title": "QA tool announcement",
      "url": "https://example.org/release",
      "date": "2026-03-18",
      "source": "Vendor",
      "kind": "vendor",
      "text": "The release is planned for May."
    },
    {
      "title": "UI test automation",
      "url": "https://example.org/study/1?utm_medium=rss",
      "date": "2026-03-16",
      "source": "Team A",
      "kind": "paper",
      "text": "The model detected 15 defects across 20 scenarios.",
      "studyId": "ui-1",
      "limitations": "One demo application."
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
