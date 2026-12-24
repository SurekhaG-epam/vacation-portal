---
applyTo: "src/**/*.tsx"
---

# UI Validation Rules for Vacation Portal

- Navigation tabs must use the exact labels: `Dashboard`, `Requests`, `Balances`, and `Notifications`.
- Overview cards must be `Regular vacation`, `Overtime vacation`, and `Sick leave`, with their numerical balances and accessible circular progress graphics.
- Keep the top-right action label exactly `+ Add request`.
- Keep the request section heading exactly `My requests`, followed by the category filter bar and required badge counts: `All requests` 10, `Regular vacation` 1, and `Sick leave` 3.
- These rules load for files matched by `applyTo`; use `.github/copilot-instructions.md` for repository-wide standards.
- Prefer semantic HTML, accessible names, and role-based tests. Do not rely on color alone for meaning.
