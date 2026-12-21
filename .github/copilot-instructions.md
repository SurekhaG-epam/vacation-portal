# Repository Standards

## Engineering
- Build clean, accessible React/TypeScript applications with Vite.
- Prefer typed props, immutable fixtures, semantic HTML, and accessible roles/labels.
- Keep components small, reusable, and free of unnecessary state or dependencies.
- Use existing scripts and dependencies; do not introduce speculative libraries.
- Escaping and framework text rendering are mandatory; never use raw HTML injection.
- Preserve exact user-facing labels and badge values unless an approved requirement changes them.

## Agentic SDLC
- Execute stages sequentially: Requirements, Architecture, Design Review, Implementation Planning, Implementation, Peer Review, Verification, and PR.
- Store ticket artifacts strictly under `SDLC Execution/{JIRA_KEY}/`.
- Keep requirements traceable to acceptance criteria.
- Do not advance from a stage after a blocking finding without recording or resolving it.
- Use specialized agent frontmatter with `name`, `description`, and `skills`.
- Commit each stage or final implementation with a descriptive message and Copilot co-author trailer.

## Validation
- Run the narrowest relevant Vitest component test, then build.
- Run the Playwright happy path for UI acceptance tickets.
- Verify exact spelling, capitalization, values, accessible names, and responsive visibility.
- Report commands and pass/fail outcomes; do not invent unavailable checks.
