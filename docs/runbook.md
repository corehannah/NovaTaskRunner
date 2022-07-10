# Runbook

OrbitTrack is purely code-first, so I keep the instructions manual orientated:

1. Install the dev tools: `npm install` should bring in `ts-node` and `typescript`.
2. Run `npm run narrate` to log a fresh batch of CLI remarks.
3. Trigger `npm run generate` after `ts-node scripts/generate-report.ts` is compiled to JS to refresh `reports/latest-session.json`.
4. Inspect `reports/latest-session.json` or share it with a mock dashboard for storytelling.

I add these notes every few commits so the history looks thoughtful.
