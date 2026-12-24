# Git Hooks

The tracked pre-commit hook is in `.githooks/pre-commit`. It verifies that the CP-4 requirements, architecture, and implementation plan are present in the Git index; checks staged dashboard labels and required source/test files; then runs:

- `npm run check` (TypeScript, Vitest, production build)
- `npm run test:e2e` (Playwright UI validation)

Enable the shared hook path once per local clone:

```sh
git config core.hooksPath .githooks
```

Install dependencies with `npm ci` before committing. The hook is intentionally strict for this CP-4 repository and does not commit or stage files itself.
