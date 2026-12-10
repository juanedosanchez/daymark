# Daymark

A personalized daily-games hub. *A little sharper, every day.*

A launchpad for the daily puzzle games I play, with per-game "played today"
tracking and streaks, a live "On this day" fact, and a true/false trivia card.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Customize

- **Games** — edit `src/data/games.ts`. Each game has a stable `id` (used for
  progress tracking, never change it), a `category`, and an official `url`.
  Card previews are pulled from each site's Open Graph image automatically.
- **Categories** — `CATEGORIES` in the same file.
- **Name, brand, slogan** — `src/data/config.ts`.
- **True/false fallback statements** — `src/data/trivia.ts` (used when the
  Open Trivia DB API is unavailable).

## How the hero data works

- `GET /api/onthisday` — one real event for today from the Wikimedia feed.
- `GET /api/trueorfalse` — a statement from Open Trivia DB, static fallback.
- `GET /api/preview?url=…` — the Open Graph image for a game card.

Progress (played-today, streaks) is stored per-device in `localStorage`.

## Deploy

Hosted on Vercel. The app uses server routes, so it needs a Node runtime
(not a static export). Pushing to the connected Git branch triggers a deploy.
