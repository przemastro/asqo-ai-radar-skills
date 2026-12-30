---
name: research-monitor
version: 0.1.0
description: Separate research claims from independent results and flag limitations.
---
# research-monitor

Separate research claims from independent results and flag limitations. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Group publications and trials only when they share a `studyId`. Use `paper`, `research` or `result` for the original and `replication` or `independent` for trials. Include `limitations` if known. Different sources alone do not prove independence. The report shows up to 12 items.

## Synthetic example

```json
{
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
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
