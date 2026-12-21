---
applyTo:
  - "src/**/*.tsx"
---

# CP-4 UI Validation Rules

- Render exact navigation tab labels: `Dashboard`, `Requests`, `Balances`, and `Notifications`.
- Render the top-right action with exact text `+ Add request`.
- Render overview cards for `Regular vacation`, `Overtime vacation`, and `Sick leave`.
- Display numerical balances: `32.1d` for regular vacation, `0h` for overtime vacation, and `3d of 6d` for sick leave.
- Render a visible, accessible circular progress graphic for every overview card.
- Render the exact `My requests` section header and a category filter bar.
- Preserve badge counts: All requests 10, Regular vacation 1, and Sick leave 3.
- Use semantic elements and accessible locators; verify exact text and avoid brittle CSS/XPath selectors.
