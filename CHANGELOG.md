# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1101 Healthy Sleep Guide (Guia de Sono Saudável),
  family 11xx Pessoas, Cuidado & Bem-Estar.
- Plain-language sleep guidance from a described routine: estimated
  sleep duration and efficiency, ~90-minute cycles with timeline,
  0–100 sleep-hygiene score (duration, regularity, caffeine, screens,
  naps, routine & room), a simple evening plan (wind-down, screens-off
  and caffeine cutoffs, bed/wake times aligned to full cycles) and
  translatable guidance codes.
- Explicit honest limits: measures nothing, no diagnosis, does not
  replace a health professional.
- CLI: `demo`, `guide <routine.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` for reports.
- Local API on 127.0.0.1:11010 (`/api/health`, `/api/demo`,
  `POST /api/guide`) and a trilingual crescent-moon page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (one fictional night, 2026-12-17) and chart.
