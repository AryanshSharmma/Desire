# DESIRE

**Earn your distractions.**

A discipline-first productivity system: solve JEE questions, earn YouTube minutes, spend them deliberately. DESIRE doesn't pretend to block YouTube — no web app can do that on iOS/Safari or any modern browser. What it does instead is become the one deliberate, friction-adding front door: every request to open YouTube passes through a balance check first.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (formerly Framer Motion) · Zustand · IndexedDB (via `idb`) · React Router · Lucide icons

## Getting started

```bash
pnpm install
pnpm dev
```

Then open the printed local URL. All data is stored locally in the browser via IndexedDB — nothing leaves the device, and there is no backend.

```bash
pnpm build     # type-checks and builds a production bundle to dist/
pnpm preview   # serves the production build locally
```

## How the mechanic works

1. Log solved questions on the home screen (subject + count). Each question earns `minutesPerQuestion` (default 3, configurable in Settings).
2. Tap **Open YouTube**. DESIRE asks how many minutes you need, shows your current balance and what would remain.
3. If you have enough, the minutes are deducted and a button takes you to youtube.com in a new tab.
4. If you don't, you get an elegant denial screen — no negative balances, no bypass, just a nudge to go solve more.

## Project structure

```
src/
  app/            route configuration
  components/
    ui/           Button, Card, Dialog, ProgressRing, Slider, Toggle, Badge, Input
    dashboard/    BalanceHero, YouTubeGate, SolveQuestionPanel, WeeklyGoalCard, StreakIndicator
    navigation/   Sidebar (desktop), MobileNav (bottom tab bar)
    charts/       HeatmapCalendar, ActivityBarChart
    history/      HistoryEntryCard
    achievements/ AchievementBadge, AchievementToast
  pages/          HomePage, HistoryPage, StatisticsPage, AchievementsPage, SettingsPage
  layouts/        AppLayout (shell + navigation + routed outlet)
  hooks/          useCountUp, useReducedMotion
  services/       db.ts (IndexedDB), youtube.ts (launcher)
  stores/         useAppStore.ts (Zustand, single source of truth)
  utils/          date, format, stats (streaks/consistency), achievements definitions, id
  styles/         globals.css, tokens.css, typography.css, animations.css
  theme/          theme.json — canonical design tokens (mirrored as CSS variables in tokens.css)
```

## Design system

Every color, spacing, radius, shadow, and easing curve is a token defined once in `src/theme/theme.json` and mirrored as CSS custom properties in `src/styles/tokens.css`. Components consume tokens via `var(--...)` rather than hardcoded values, so the entire palette or type scale can be re-tuned from two files.

- **Palette**: layered charcoal (`--bg-void` → `--bg-surface` → `--bg-elevated`), soft silver text, a single warm brass accent (`--accent-brass`) used sparingly for what's been earned. No pure black, no neon.
- **Type**: Fraunces (display/editorial) paired with Inter (body/UI); tabular figures on every numeric stat.
- **Motion**: custom cubic-bezier easings only — no springs, no bounce. Respects `prefers-reduced-motion` globally.
- **Cards** separate by elevation (a lighter fill + soft shadow), not borders.

## Notes on this build

This project was generated as complete source — it has not been built or run in this environment (no network access to fetch npm packages here), so give it a first `pnpm install && pnpm dev` locally and skim the console before treating it as production-ready. Everything has been manually cross-checked for import correctness, but a real TypeScript compile is the next honest step.

Known follow-ups worth doing before shipping:
- Run `pnpm build` and fix any type errors that only a real compiler will catch.
- Swap the Google Fonts `<link>` in `index.html` for self-hosted variable fonts if you want this fully offline-capable.
- The heatmap and bar chart are hand-rolled SVG/CSS (no charting library) to keep bundle size down — fine for this data shape, but revisit if you add more chart types.
