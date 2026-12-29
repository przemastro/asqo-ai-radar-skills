# ASQO · AI Radar

These pilots run locally on authorized input. The Hub verifies the exact revision and sample output before approval. A repository update alone grants no permission. Never commit personal reports or credentials.

## Skills

- [ai-news-collector](skills/ai-news-collector/SKILL.md) · 0.1.0
- [ai-research-radar](skills/ai-research-radar/SKILL.md) · 0.2.0
- [horizon-impact](skills/horizon-impact/SKILL.md) · 0.1.0
- [market-brief](skills/market-brief/SKILL.md) · 0.1.0
- [market-monitor](skills/market-monitor/SKILL.md) · 0.1.0
- [research-monitor](skills/research-monitor/SKILL.md) · 0.1.0
- [signal-filter](skills/signal-filter/SKILL.md) · 0.1.0

Run `node --test` for the synthetic test suite. For JSON pilots use `node pilot.mjs <skill-id>` to run a sample. The networking and input adapters live outside the isolated skill runtime.
