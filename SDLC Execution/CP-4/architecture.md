# CP-4 Architecture

- **Ticket:** CP-4
- **Stage:** 2 — Architecture
- **Status:** Approved and implemented
- **Related Requirement:** `SDLC Execution/CP-4/requirements.md`

## 1. Architecture Summary

CP-4 is implemented as a presentation-focused React/Vite feature with static fixture data. The dashboard remains independent of backend services, authentication, or persistence. It exposes accessible UI components and stable test selectors so automated UI verification can validate labels and values deterministically.

## 2. Target Technology

| Concern | Technology | Rationale |
|---|---|---|
| Application | React + TypeScript + Vite | Matches the requested portal implementation stack and provides a lightweight typed SPA. |
| UI | React components/CSS | Keeps dashboard presentation modular and responsive. |
| Progress visuals | CSS/SVG circular indicator | Provides visible ring/graph semantics without a visualization dependency. |
| Fixture data | Central TypeScript/JavaScript module | Keeps dashboard values configurable and accessible to components and tests. |
| Unit/component tests | Vitest + React Testing Library | Standard Vite-compatible component testing stack. |
| End-to-end tests | Playwright | Enables browser-level happy-path validation of labels and visuals. |

The repository currently has no source or manifest. These choices are the target stack and must be confirmed against existing project conventions if source files are supplied before implementation.

## 3. Component Diagram

```mermaid
flowchart TD
    App[App] --> Router[Dashboard Route]
    Router --> Layout[VacationPortalLayout]
    Layout --> Header[DashboardHeader]
    Header --> Navigation[TopNavigation]
    Header --> AddRequest[AddRequestAction]

    Layout --> Overview[DashboardOverview]
    Overview --> Cards[LeaveBalanceCard Grid]
    Cards --> Regular[RegularVacationCard]
    Cards --> Overtime[OvertimeVacationCard]
    Cards --> Sick[SickLeaveCard]

    Layout --> Requests[MyRequestsSection]
    Requests --> Filters[RequestCategoryFilterBar]

    Fixtures[Dashboard Fixtures] --> Overview
    Fixtures --> Requests

    Overview --> A11y[Accessible Labels and Progress Semantics]
    Requests --> Tests[Component/E2E Assertions]
```

## 4. Component Responsibilities

### App
- Initializes React application routing and renders the dashboard route.

### VacationPortalLayout
- Provides page structure and coordinates header, overview, and request sections.
- Keeps navigation and data sections visually separated.

### DashboardHeader
- Renders the top navigation and top-right `+ Add request` action.
- Does not contain leave data or balance-calculation logic.

### TopNavigation
- Renders `Dashboard`, `Requests`, `Balances`, and `Notifications` with accessible navigation semantics.
- Uses exact labels specified in CP-4 requirements.

### AddRequestAction
- Renders the exact `+ Add request` label.
- For CP-4, no mutation or route behavior is required.

### DashboardOverview
- Reads card fixture data.
- Arranges the regular, overtime, and sick leave cards.

### LeaveBalanceCard
- Reusable card shell for title, primary value, and circular progress state.
- Accepts title, value, and progress/aria metadata as props.

### ProgressRing
- Renders a visible circular indicator with SVG or CSS.
- Exposes a text/ARIA label describing the indicator state.

### MyRequestsSection
- Renders the `My requests` header and category filter bar.
- Reads the static request-category fixture list.

### RequestCategoryFilterBar
- Renders category labels and badge counts.
- Required fixtures: `All requests` 10, `Regular vacation` 1, `Sick leave` 3.

## 5. Data Flow

```mermaid
sequenceDiagram
    participant Fixture as dashboard.fixture
    participant App as App/Router
    participant Layout as DashboardLayout
    participant Overview as DashboardOverview
    participant Requests as MyRequestsSection
    participant User as System User

    App->>Fixture: Import dashboard fixture
    App->>Layout: Provide dashboard route
    Layout->>Overview: Pass leave balance cards fixture
    Layout->>Requests: Pass request category fixture
    Overview->>User: Render three cards and progress rings
    Requests->>User: Render header and filter badges
```

## 6. Fixture Schema

```text
DashboardFixture
  leaveCards:
    - id: string
      title: "Regular vacation" | "Overtime vacation" | "Sick leave"
      value: string
      progressLabel: string
      percentage: number | null
  requestCategories:
    - label: string
      count: number
```

### Required Values

```text
leaveCards:
  regular: { title: "Regular vacation", value: "32.1d", progressLabel: "Regular vacation balance" }
  overtime: { title: "Overtime vacation", value: "0h", progressLabel: "Overtime vacation balance" }
  sick: { title: "Sick leave", value: "3d of 6d", progressLabel: "Sick leave usage" }

requestCategories:
  All requests: 10
  Regular vacation: 1
  Sick leave: 3
```

Progress percentages are not defined by CP-4. The ring component may receive a visual default or a neutral configured value for presentation only; it must not imply an incorrect live calculation.

## 7. State and Interactions

- CP-4 has no persistent state or server state.
- Navigation items are static and do not require active-route behavior beyond standard links/buttons.
- `+ Add request` is visible but non-mutating for CP-4 unless existing application conventions define behavior.
- Category filters may render as tabs/buttons and should expose accessible pressed or selected state in future implementations.

## 8. Test Architecture

### Component Tests
- Assert exact navigation labels.
- Assert exact add-request label.
- Assert card titles and values.
- Assert progress indicators and accessible labels.
- Assert `My requests` header and required category badges.

### Integration/Happy-Path Test
- Launch the dashboard route.
- Verify navigation, cards, action, and request filters in a single Playwright scenario.
- Keep fixture-driven tests independent of network services and fixed timing.

## 9. Security and Error Handling

- No sensitive data or backend calls are part of CP-4.
- Escape all fixture text through React by default; do not use HTML injection.
- Do not hard-code secrets or environment values.
- Render a safe empty state only if fixtures are absent; CP-4 tests should fail when required fixture values are missing rather than silently substitute incorrect labels.
- Accessibility should use semantic elements, text alternatives, and visible focus styles.

## 10. Responsive Layout

- Use a desktop-first dashboard grid that collapses cards to single-column or wrapped layout at narrow widths.
- Preserve exact labels and action visibility at supported responsive breakpoints.
- Avoid fixed heights that could clip text or badge counts.

## 11. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Repository source absent | Confirm existing structure before implementation; do not scaffold unrelated files unless required. |
| Progress percentage unspecified | Use non-calculating presentation styling and expose only descriptive text; do not claim a live percentage. |
| Brittle UI selectors | Use roles, labels, heading text, and stable test IDs only where necessary. |
| Requirement drift | Centralize fixtures and map tests to AC1–AC5. |
| Visual mismatch | Use semantic structure and enterprise-style spacing; defer pixel-perfect validation unless a design reference is supplied. |

## 12. Implementation Boundaries

The architecture deliberately separates:
- Static fixture data
- Header/navigation presentation
- Leave overview presentation
- Request filter presentation
- Component tests and browser tests

It does not define leave calculation, request CRUD, approval workflows, or database persistence because those behaviors are outside CP-4.
