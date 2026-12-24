# Repository Standards

## React and TypeScript
- Build clean, accessible React/TypeScript applications with Vite.
- Use typed props, semantic HTML, immutable fixture data, and reusable components.
- Prefer accessible roles and labels in tests; avoid brittle selectors and arbitrary waits.
- Preserve exact user-facing labels and values.

## Agentic SDLC
- Execute Requirements, Architecture, Design Review, Implementation Planning, Implementation, Peer Review, Verification, and PR in sequence.
- Store Jira artifacts under `SDLC Execution/{JIRA_KEY}/`.
- In supported Copilot clients, this file is repository-wide context; `.github/instructions/*.instructions.md` files apply only to matching paths through their `applyTo` globs.
- Select `agentic-sdlc-orchestrator` to run a ticket workflow. Its frontmatter loads the named skills and its body defines stage gates and specialist-agent delegation.
- Specialist agents load the skills listed in their frontmatter; follow those skill procedures instead of treating the skill name as an MCP server or command.
- Use `.mcp.json` only for configured MCP capabilities. Availability depends on server startup, authentication, and user approval.
- Do not claim that Jira/Confluence was read or changed unless the corresponding authenticated MCP tool call actually completed.

## Validation
- Run `npm run typecheck`, `npm run test`, `npm run build`, and `npm run test:e2e` for CP-4 changes.
- Report exact commands and outcomes.
- Git commits use the tracked `.githooks/pre-commit` after `git config core.hooksPath .githooks`; the hook validates CP-4 artifacts, labels, TypeScript, unit tests, build, and Playwright.
