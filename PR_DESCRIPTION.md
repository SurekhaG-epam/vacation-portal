# CP-4: Vacation Portal Dashboard Overview and Navigation

## Summary

- Added the CP-4 vacation dashboard overview with typed fixture-driven React/TypeScript components.
- Added exact navigation tabs: Dashboard, Requests, Balances, and Notifications.
- Added the exact `+ Add request` action.
- Added Regular vacation, Overtime vacation, and Sick leave overview cards with circular progress indicators.
- Added the `My requests` filter bar with All requests 10, Regular vacation 1, and Sick leave 3.

## Testing

- `npm run test -- --reporter=dot`
- `npm run build`
- `npx playwright test`

## Validation

- Component tests: 3 passed
- Playwright happy-path: 1 passed
- Production build: passed
- Peer review: no significant findings

## Checklist

- [ ] Requirements and architecture reviewed
- [ ] Exact labels and values verified
- [ ] Circular indicators accessible
- [ ] Component tests added
- [ ] Playwright happy path added
- [ ] Responsive smoke check completed
- [ ] No secrets or sensitive data added
- [ ] No unrelated application behavior introduced
