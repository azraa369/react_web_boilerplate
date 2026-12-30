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

## Testing

Vitest, React Testing Library, and jsdom verify home rendering, navigation and active links, unknown-route recovery, and the skip-link target. These are DOM integration tests, not full browser, visual, or manual accessibility tests.

This repository is a starter template, not a finished application.
