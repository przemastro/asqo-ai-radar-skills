---
name: ai-research-radar
version: 0.2.0
description: Group supplied AI publications by source type and prepare a review draft.
---
# AI research radar

Accept 1 to 20 records with date (YYYY-MM-DD), url (HTTPS), kind (vendor, study, replication or other) and text (up to 2000 characters). Reject duplicate URLs and invalid dates. Return an English text report sorted by date within each group. A replication attempt may have failed. Review the method and result before drawing conclusions.

This skill only processes supplied text. It does not open URLs, verify claims, call models or change Horizon scores.

The app keeps a local run history without storing the publication text.
