# Repository Standards

## React and TypeScript
- Build clean, accessible React/TypeScript applications with Vite.
- Use typed props, semantic HTML, immutable fixture data, and reusable components.
- Prefer accessible roles and labels in tests; avoid brittle selectors and arbitrary waits.
- Preserve exact user-facing labels and values.

## Agentic SDLC
- Execute Requirements, Architecture, Design Review, Implementation Planning, Implementation, Peer Review, Verification, and PR in sequence.
- Store Jira artifacts under `SDLC Execution/{JIRA_KEY}/`.
- Use specialized agent and skill frontmatter with `name`, `description`, and `skills` where applicable.

## Validation
- Run `npm run typecheck`, `npm run test`, `npm run build`, and `npm run test:e2e` for CP-4 changes.
- Report exact commands and outcomes.
