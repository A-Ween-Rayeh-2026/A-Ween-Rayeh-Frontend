# A Ween Rayeh Frontend

A web application for viewing road and checkpoint conditions across Palestinian cities.

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- ESLint

## Installation

```bash
npm ci
```

## Backend connection

Copy `.env.example` to `.env.local` before starting the app. In PowerShell, use
`Copy-Item .env.example .env.local` if the local file does not exist yet.
Set `NEXT_PUBLIC_API_BASE_URL` to the public API root, including `/api/v1`.
Keep credentials out of this value. Restart Next.js after changing it and rebuild for production.

Use the shared `apiClient` in `src/services` for API requests. Pass arrays for multi-value
filters. For example, `city: ["nablus", "ramallah"]` becomes `city=nablus&city=ramallah`.

- `npm run test:api` checks URL construction locally using `.env.example`.
- `npm run check:api` calls `GET /health` from Node using `.env.local`.
  Start FastAPI and PostgreSQL first. Browser requests from a different origin also need
  the backend to allow the frontend origin.

## Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production

```bash
npm run build
npm start
```

## Lint

```bash
npm run lint
```
