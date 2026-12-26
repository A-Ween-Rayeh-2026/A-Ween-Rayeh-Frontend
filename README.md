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

## Backend connection

Copy `.env.example` to `.env.local` before starting the app. In PowerShell, use
`Copy-Item .env.example .env.local` if the local file does not exist yet.
Set `API_ORIGIN` to the FastAPI origin (default example `http://localhost:8000`).
Do not include `/api/v1` or credentials. Restart Next.js after changes and rebuild for production.

Browser requests use `/api/v1` on the frontend origin. Next.js forwards that path to FastAPI.
Server code and Node scripts call FastAPI directly. Keep the frontend origin in the backend's
trusted origins for requests that change data.

Use the shared `apiClient` in `src/services` for API requests. Pass arrays for multi-value
filters. For example, `city: ["nablus", "ramallah"]` becomes `city=nablus&city=ramallah`.

- `npm run test:api` runs the client and directory tests using `.env.example`.
- `npm run check:api` calls `GET /health` from Node using `.env.local`.
  Start FastAPI and PostgreSQL first.
- With Next.js running, open `http://localhost:3000/api/v1/health` to verify the proxy.
  It should match the response from `http://localhost:8000/api/v1/health`.

## Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Display preferences

The first visit uses Arabic, right-to-left layout and the light theme. Use the language and appearance controls to switch to English or dark mode. Both preferences are saved in cookies and applied on the next request.

## Public pages

Use the header on large screens or the bottom navigation on smaller screens. The language and theme shortcuts stay in the header at all sizes.

- `/` loads cities and checkpoints from the backend. Search in Arabic or English.
- `/cities/tulkarm` lists the checkpoints for Tulkarm.
- `/?view=checkpoints` shows all checkpoints.
- `/pinned` shows the empty state for pinned checkpoints.
- `/settings` lets you choose the language and theme.

The directory needs FastAPI. Unknown conditions mean no recent status is available.
Use `npm run check:checkpoints -- tulkarm` to check the directory against the running backend.
Use `/?preview=checkpoints` in development to see fictional examples of each status.

Location data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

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
