# React Web Boilerplate

A minimal frontend starter built with React, TypeScript, Vite, Tailwind CSS v4, and React Router.

## Requirements

- Node.js 24 (also used in CI)
- npm

## Getting started

```bash
npm ci
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Check TypeScript types without emitting files |
| `npm run lint` | Run ESLint |
| `npm run build` | Check types and create the production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run automated tests once |
| `npm run test:watch` | Run tests in watch mode |

## Structure

- `src/main.tsx`: Application entry point
- `src/App.tsx`: Route definitions
- `src/layouts/MainLayout.tsx`: Shared navigation and page layout
- `src/components/`: Reusable UI components
- `src/hooks/`: Custom React hooks
- `src/pages/`: Page components
- `src/services/api.ts`: Reusable fetch-based API client
- `src/services/api.test.ts`: API client behavior tests
- `.env.example`: Public environment configuration template
- `src/test/setup.ts`: Shared test setup
- `src/App.test.tsx`: Route and navigation behavior tests
- `vitest.config.ts`: Test runner configuration
- `tsconfig.json`: Strict TypeScript settings
- `.github/workflows/typescript-check.yml`: Installation, type checking, linting, tests, and build checks

## Routing

- `/`: Home page
- `/example`: Example page
- Unknown paths: 404 page

The application uses BrowserRouter. Configure your production host to serve `index.html` for client-side routes. For a subdirectory deployment, set Vite's base path; on hosts without SPA rewrites (such as GitHub Pages), consider HashRouter instead.

## API and environment configuration

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to the public URL of your own backend. The default `/api` assumes a same-origin server or proxy; no backend, dev proxy, or live API is included in this starter.

Vite exposes `VITE_` variables to the browser bundle. Never store API secrets, database passwords, or private tokens in these variables. Local environment files are ignored by Git.

```ts
import { api, ApiError } from './services/api'

type Item = { id: number; title: string }

try {
  const items = await api.requestJson<Item[]>('items')
  console.log(items)
} catch (error) {
  if (error instanceof ApiError) {
    console.error('HTTP status:', error.status)
  } else {
    // Network, cancellation, or JSON decoding error.
    throw error
  }
}
```

Pass `{ method: 'POST', json: data }` for a JSON body. Use `api.request()` for endpoints without JSON responses, such as HTTP 204. Both methods accept standard fetch options, including an AbortSignal. The generic type is a compile-time expectation, not runtime response validation.

## Testing

Vitest, React Testing Library, and jsdom verify home rendering, navigation and active links, unknown-route recovery, and the skip-link target. API tests use a mocked fetch implementation to check JSON decoding and serialization, HTTP errors, network and cancellation propagation, and invalid input. These are DOM integration tests, not full browser, visual, or manual accessibility tests.

This repository is a starter template, not a finished application.
