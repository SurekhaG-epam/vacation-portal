# CP-4 Implementation Plan

- **Ticket:** CP-4
- **Stage:** 4 — Implementation Planning
- **Status:** Proposed for approval
- **Design inputs:**
  - `SDLC Execution/CP-4/requirements.md`
  - `SDLC Execution/CP-4/architecture.md`
  - `SDLC Execution/CP-4/design-review.md`

## 1. Delivery Goal

Implement and verify the CP-4 vacation dashboard with exact navigation labels, add-request action, three balance cards, circular progress indicators, and My Requests filter badges using a React/Vite application at the repository root.

## 2. Workstreams and Priority

| Priority | Task | Dependency | Deliverable |
|---|---|---|---|
| P0 | Establish React/Vite project | None | Runnable root application and scripts |
| P0 | Add centralized CP-4 fixtures | P0 | Dashboard fixture module with required values |
| P0 | Implement dashboard shell/navigation | P0 | Exact tabs and `+ Add request` action |
| P0 | Implement reusable leave card/ring | P0, P1 fixture | Three exact overview cards |
| P0 | Implement My Requests filter bar | P0, P1 fixture | Header and required badge counts |
| P1 | Add component tests | P0-P3 UI tasks | Vitest/RTL coverage for CP-4 |
| P1 | Add Playwright happy path | P0-P4 | Browser verification of AC1–AC5 |
| P1 | Add responsive styling | P0-P4 | Desktop/narrow viewport presentation |
| P2 | Run content and test checks | P5-P6 | Verification report and issue-free targeted suite |
| P2 | Peer review | P5-P8 | Correctness/security/test findings and fixes |
| P2 | Generate PR documentation | P9 | PR description, changelog, checklist |

## 3. Dependency Order

```mermaid
flowchart TD
    A[Inspect repository and package manifest] --> B{React/Vite exists?}
    B -->|Yes| C[Reuse existing project conventions]
    B -->|No| D[Scaffold React/Vite at repository root]
    C --> E[Add CP-4 fixture module]
    D --> E
    E --> F[Build dashboard shell and navigation]
    F --> G[Build leave cards and progress rings]
    F --> H[Build My Requests filter bar]
    G --> I[Add component tests]
    H --> I
    I --> J[Add Playwright happy-path test]
    J --> K[Run responsive and content checks]
    K --> L[Peer review and fixes]
    L --> M[Generate PR package]
```

## 4. Detailed Implementation Tasks

### Task 4.1 — Project Establishment
- Inspect all existing source manifests before scaffolding.
- If no React/Vite application exists, scaffold only the minimum Vite React project at the repository root.
- Preserve repository configuration and unrelated files.
- Use existing package scripts if the project appears later; do not duplicate tooling.

**Exit criteria:**
- Application launches.
- Package scripts exist for development and targeted tests.

### Task 4.2 — Fixtures
- Create one dashboard fixture module.
- Include:
  - Regular vacation: `32.1d`
  - Overtime vacation: `0h`
  - Sick leave: `3d of 6d`
  - All requests: 10
  - Regular vacation requests: 1
  - Sick leave requests: 3

**Exit criteria:**
- UI and tests consume the same fixture values.
- No live API is introduced.

### Task 4.3 — Dashboard Shell and Navigation
- Implement a dashboard route/page composition.
- Add exact navigation tabs:
  - `Dashboard`
  - `Requests`
  - `Balances`
  - `Notifications`
- Add exact top-right action `+ Add request`.
- Use semantic navigation and button/link markup.

**Exit criteria:**
- AC1 and AC2 pass through accessible queries.

### Task 4.4 — Overview Cards
- Implement a reusable `LeaveBalanceCard`/`ProgressRing` area.
- Render exact card titles and values:
  - `Regular vacation`, `32.1d`
  - `Overtime vacation`, `0h`
  - `Sick leave`, `3d of 6d`
- Render a visible circular indicator for each card.
- Avoid invented percentages; add an accessible description rather than a live calculation.

**Exit criteria:**
- AC3 component and browser assertions pass.

### Task 4.5 — My Requests
- Render exact `My requests` heading.
- Render category filters with exact required badges:
  - `All requests` 10
  - `Regular vacation` 1
  - `Sick leave` 3
- Preserve accessibility and visible focus state.

**Exit criteria:**
- AC4 component and browser assertions pass.

### Task 4.6 — Responsive and Visual Styling
- Add desktop card layout and responsive wrapping/stacking.
- Keep exact labels and top-right action visible at supported breakpoints.
- Avoid fixed height/overflow that clips ring text or badges.

**Exit criteria:**
- Desktop and narrow viewport smoke checks pass.

### Task 4.7 — Component and Integration Tests
- Add Vitest/React Testing Library tests for exact content and progress semantics.
- Add Playwright happy-path verification for AC1–AC5.
- Prefer accessible role/name/text selectors.
- Use no arbitrary sleeps or network assumptions.

**Exit criteria:**
- Targeted component suite passes.
- Targeted Playwright test passes where browsers are available.

## 5. Validation Matrix

| Criterion | Unit/Component Check | Browser Check | Content Check |
|---|---|---|---|
| AC1 | Tabs queried by role/name | Visible header tabs | Exact spelling |
| AC2 | Add action exact text | Visible top-right action | Exact `+ Add request` |
| AC3 | Card title/value/indicator | Visible cards and rings | Exact values |
| AC4 | Header/categories/badges | Visible filter bar | Exact counts |
| AC5 | Combined render assertion | Launch and happy path | End-to-end content |

## 6. Quality Gates

Implementation may be considered complete only when:
- Required labels and values match CP-4 exactly.
- Circular indicators are present and programmatically described.
- No live data, persistence, or mutation is introduced outside scope.
- The narrowest relevant test suite passes.
- Responsive smoke checks pass.
- Peer review has no unresolved high-confidence correctness/security issues.
- The PR package contains summary, changelog, and review checklist.

## 7. Stop/Resume Conditions

Stop implementation and ask for clarification if:
- An existing app structure conflicts with the target React/Vite plan.
- Required design assets or route conventions are missing.
- The environment lacks Node, npm, or a working browser runtime.
- A baseline test command does not exist and cannot be established safely.

Do not expand CP-4 into request submission, approval, balance calculation, or backend integration.
