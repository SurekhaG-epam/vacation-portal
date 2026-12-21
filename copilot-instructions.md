# Copilot Instructions

## Repository state

This repository contains a React/Vite Vacation Portal implementation. The CP-4 SDLC artifacts are stored under `SDLC Execution/CP-4/`.

## Build, test, and lint

- Install dependencies: `npm install`
- Start the app: `npm run dev`
- Run component tests: `npm run test`
- Run one component test: `npm run test -- src/App.test.jsx`
- Run Playwright: `npm run test:e2e`
- Build: `npm run build`
- Run component tests plus build: `npm run check`

Before adding dependencies or commands, inspect `package.json` and the existing scripts.

## Architecture

The application uses React and Vite. CP-4 dashboard data is fixture-driven and lives in `src/data/dashboardFixture.js`; it does not use live APIs or persistence.

## Repository conventions

- Keep UI text and badge fixtures centralized.
- Prefer accessible roles, labels, and text for tests.
- Preserve the `SDLC Execution/{JIRA_KEY}/` artifact structure.
