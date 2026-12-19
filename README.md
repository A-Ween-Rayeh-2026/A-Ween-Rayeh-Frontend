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

The current home page lets you test these preferences without running the backend.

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
