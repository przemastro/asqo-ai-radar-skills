---
name: signal-filter
version: 0.1.0
description: Rank and deduplicate signals from a weekly window.
---
# signal-filter

Rank and deduplicate signals from a weekly window. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Use the seven days ending on `to` or the latest item date. Consolidate duplicate URLs and matching titles. Items need a description and either a reported study, trial or result, or two distinct source names. Trials rank above publications, results and other items. Repeated reports do not establish truth. Choose a cap of 3 to 7. The pilot keeps fewer when evidence is scarce.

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
    },
    {
      "title": "QA tool announcement",
      "url": "https://example.org/copy",
      "date": "2026-03-18",
      "source": "Portal",
      "kind": "announcement",
      "text": "The release is planned for May."
    }
  ],
  "to": "2026-03-19",
  "limit": 5
}
```

Run `node --test skill.test.mjs` from this directory.
