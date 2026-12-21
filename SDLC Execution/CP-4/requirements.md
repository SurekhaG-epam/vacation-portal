# CP-4 Requirements

- **Ticket:** CP-4
- **Title:** [UI Validation] Vacation Portal Dashboard Overview & Navigation Tab Names Verification
- **Stage:** 1 — Requirements
- **Status:** Finalized pending implementation approval
- **Project:** Hotel Booking / Vacation Portal

## 1. Business Objective

As a system user, I want to view the vacation portal dashboard with accurate overview summary cards and correct top navigation tab labels, so that I can instantly review my leave balances and verify that the interface matches the enterprise portal design standards.

## 2. Scope

### 2.1 In Scope
- Render the dashboard at the application dashboard route after launch.
- Render the exact top navigation tab labels.
- Render the exact `+ Add request` action button label.
- Render three dashboard balance cards with exact titles and fixture values.
- Render circular progress indicators for the three cards.
- Render the `My requests` section header and category filter bar.
- Verify the filter labels and fixture badge counts.
- Support a happy-path UI validation from launch through navigation and overview verification.

### 2.2 Out of Scope
- Creating, editing, submitting, approving, or cancelling leave requests.
- Live leave-balance calculation or backend integration.
- Data mutations and persistent storage.
- Pixel-perfect visual reproduction beyond the stated labels, values, and circular indicator presence.
- Authentication and authorization behavior.

## 3. Actors and Roles

- **System user:** Opens and reviews the vacation dashboard.
- **Automated UI verifier:** Checks labels, values, indicators, navigation, and filter badges against fixtures.

## 4. Functional Requirements

### FR-1 Top Navigation
- The top navigation shall display exactly these tab labels: `Dashboard`, `Requests`, `Balances`, and `Notifications`.
- Tab names shall use exact spelling and title capitalization.
- Each tab shall be exposed as a navigable UI element; implementation may use links or buttons consistent with the application conventions.

### FR-2 Add Request Action
- The top-right action shall display exact text `+ Add request`.
- The action shall be visible when the dashboard is rendered.
- The action is required to be present for verification; route behavior is not required for CP-4.

### FR-3 Regular Vacation Card
- The card shall display exact title `Regular vacation`.
- The card shall display fixture balance `32.1d`.
- The card shall include a visible circular progress indicator.

### FR-4 Overtime Vacation Card
- The card shall display exact title `Overtime vacation`.
- The card shall display fixture balance `0h`.
- The card shall include a visible circular progress ring.

### FR-5 Sick Leave Card
- The card shall display exact title `Sick leave`.
- The card shall display the fixture used-versus-total text `3d of 6d`.
- The card shall include a visible circular progress graph.

### FR-6 My Requests Section
- The page shall display the exact section header `My requests`.
- The section shall provide a category filter bar.
- The filter bar shall include `All requests` with badge count `10`.
- The filter bar shall include `Regular vacation` with badge count `1`.
- The filter bar shall include `Sick leave` with badge count `3`.
- Any additional category labels may be fixture-driven, but CP-4 does not define values for them.

### FR-7 Dashboard Happy Path
- Launching the dashboard shall show all top navigation labels.
- The dashboard shall show all three overview cards and their fixture values.
- The dashboard shall show `+ Add request`.
- The dashboard shall show `My requests` and the filter bar with required badge counts.

## 5. Data Requirements

- CP-4 uses static fixture/configuration data for UI verification.
- Fixture values shall be centralized and accessible to test setup.
- Required fixture values are:

| Element | Fixture value |
|---|---|
| Regular vacation title | `Regular vacation` |
| Regular vacation balance | `32.1d` |
| Overtime vacation title | `Overtime vacation` |
| Overtime vacation balance | `0h` |
| Sick leave title | `Sick leave` |
| Sick leave used/total | `3d of 6d` |
| All requests | 10 |
| Regular vacation requests | 1 |
| Sick leave requests | 3 |

## 6. UI/UX Requirements

- Labels and values shall use the exact capitalization and spelling specified above.
- Cards shall be grouped as the vacation dashboard overview.
- Each card shall communicate its circular progress state visually as a ring/graph.
- The layout shall be usable at common desktop and responsive screen widths.
- Controls shall use accessible text and semantic HTML; labels shall not rely only on color or graphics.

## 7. Non-Functional Requirements

- UI verification should be deterministic and independent of live data or network availability.
- Components shall expose stable, accessible selectors for automated verification.
- The implementation shall be suitable for React/Vite testing conventions.
- Circular indicators shall render in text/DOM and retain valid visual semantics.
- The implementation should avoid fixed timing or arbitrary sleeps in tests.

## 8. Acceptance Criteria

- **AC1 — Navigation:** The dashboard shows exact tabs `Dashboard`, `Requests`, `Balances`, and `Notifications`.
- **AC2 — Action:** The top-right button/action displays exact text `+ Add request`.
- **AC3 — Overview cards:** The dashboard shows `Regular vacation` / `32.1d`, `Overtime vacation` / `0h`, and `Sick leave` / `3d of 6d`, each with a circular progress indicator.
- **AC4 — Request section:** `My requests` is present, and the filter bar shows `All requests` with 10, `Regular vacation` with 1, and `Sick leave` with 3.
- **AC5 — Happy path:** Launch dashboard, verify navigation, verify three cards, verify `+ Add request`, and verify `My requests` filter labels/counts.

## 9. Risks and Open Decisions

- The repository currently contains no application source or package manifest; React/Vite project structure will begin at implementation unless existing project files are supplied.
- Exact category filters beyond `All requests`, `Regular vacation`, and `Sick leave` are not specified.
- Visual ring proportions/percentages are not specified; CP-4 requires indicator presence and approximate visual compliance, not pixel-perfect measurements.
- Dashboard route and application entry point will follow the repository's implementation conventions once source is available.

## 10. Traceability

| Requirement | Acceptance Criteria |
|---|---|
| FR-1 | AC1 |
| FR-2 | AC2 |
| FR-3, FR-4, FR-5 | AC3 |
| FR-6 | AC4 |
| FR-7 | AC5 |
