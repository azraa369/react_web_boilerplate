# React Web Boilerplate

A minimal frontend starter built with React, TypeScript, Vite, and Tailwind CSS v4.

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

## Structure

- `src/main.tsx`: Application entry point
- `src/App.tsx`: Main application component
- `src/components/`: Reusable UI components
- `src/hooks/`: Custom React hooks
- `src/pages/`: Page components
- `tsconfig.json`: Strict TypeScript settings
- `.github/workflows/typescript-check.yml`: Installation, type checking, linting, and build checks

This repository is a starter template, not a finished application. Routing and automated application tests are not included yet.
