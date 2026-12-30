# A Ween Rayeh Frontend

A web application for viewing road and checkpoint conditions across Palestinian cities.

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Material UI and Emotion
- ESLint

## Installation

```bash
npm ci
```

## Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Display preferences

The first visit uses Arabic, right-to-left layout and the light theme. Use the language and appearance controls to switch to English or dark mode. Both preferences are saved in cookies and applied on the next request.

## Public pages

Use the header on large screens or the bottom navigation on smaller screens. The language and theme shortcuts stay in the header at all sizes.

- `/` shows the road status guide and an empty updates panel.
- `/pinned` shows the empty state for pinned checkpoints.
- `/settings` lets you choose the language and theme.

These pages run without the backend. Live updates and pinning are still pending.

## Production

```bash
npm run build
npm start
```

## Checks

```bash
npm run lint
npm run typecheck
```
