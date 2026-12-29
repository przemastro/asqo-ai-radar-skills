---
name: horizon-impact
version: 0.1.0
description: Connect evidence to assumptions for review.
---
# horizon-impact

Connect evidence to assumptions for review. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Provide assumptions and keywords for Horizon 365. The pilot presents one source per assumption, prioritizing reported evidence and whole-word phrase matches. It separates source excerpts from questions to test. Matching terms do not establish causality or automatically change priorities.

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
  ],
  "assumptions": [
    {
      "name": "Cost of maintaining test automation",
      "keywords": [
        "UI test",
        "scenarios"
      ]
    },
    {
      "name": "Adoption of QA tools",
      "keywords": [
        "QA"
      ]
    },
    {
      "name": "Access to hardware",
      "keywords": [
        "GPU"
      ]
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
