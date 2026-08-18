# QA Automation Framework Architecture Proposal

This document outlines the proposed QA automation framework architecture for the **Advance Traffic Management System (Field Reporting System - FRS)**. It is designed to be robust, maintainable, and aligned with modern software testing best practices.

---

## 1. Technology Stack

- **Testing Engine**: **Playwright** (Python or Node.js/TypeScript). 
  - *Recommendation*: **Playwright with TypeScript**. TypeScript provides strong compile-time checks for selectors, inputs, and test data structures, making maintenance easier as the application develops.
- **Assertion Library**: Built-in Playwright assertions (Jest-like expect).
- **Reporting**: Playwright HTML Reporter & Allure Reports for detailed step-by-step visual results.

---

## 2. Core Architectural Patterns

### A. Page Object Model (POM)
We will isolate UI selectors and page-specific actions from test scripts. Every major FRS module will have a corresponding Page Object class.

- **BasePage**: Contains common actions (navigation, dialog handlers, toast notification assertions, role badges checking).
- **ProjectPage**: Selectors and methods for searching, adding projects, filling the team assignment dropdowns, and navigating to project details.
- **ReportPage**: Methods for scanning daily reports, tracking specific report status rows (e.g., `Under review47h`), and drilldown viewing.
- **BillingPage**: Handles reading readiness columns, verifying disabled/enabled states for CSV export buttons, and searching rollup tables.
- **MasterDataPage**: Reusable classes representing catalogs (Project Types, Units, Clients, and Bids), focusing on Excel/CSV upload workflows.

### B. Custom Fixtures & Authentication Sharing
Since logging in for every test slows down test suites, we will utilize Playwright's **storage state** sharing.
- Pre-authenticate roles (System Admin, Division Manager, Field Lead) during the global setup phase and save their browser cookies/localStorage states.
- Inject these states using custom fixtures:
  ```typescript
  test('Admin can create a project', async ({ adminPage }) => {
    // adminPage is already logged in as System Admin
  });
  ```

---

## 3. Proposed Directory Structure

```text
tests/Advance Traffic/
├── docs/                               # Documentation folder
│   ├── discovery/                      # Discovery logs
│   └── automation_architecture.md      # This architecture design
├── src/
│   ├── fixtures/
│   │   └── roleFixtures.ts             # Custom fixtures (adminPage, managerPage, etc.)
│   ├── pages/                          # Page Object Models
│   │   ├── BasePage.ts
│   │   ├── ProjectPage.ts
│   │   ├── ReportPage.ts
│   │   ├── BillingPage.ts
│   │   └── MasterDataPage.ts
│   └── utils/
│       ├── csvHelper.ts                # Helper to parse generated billing CSVs
│       └── dbHelper.ts                 # Database cleanup/state seed helper (if API is available)
├── specs/                              # Test spec suites
│   ├── auth/                           # Login and session tests
│   ├── projects/                       # Project creation and assignment specs
│   ├── reports/                        # Submissions and approval workflow specs
│   ├── billing/                        # Rollup calculations and export specs
│   └── permissions/                    # Boundary tests verifying matrix enforcement
├── playwright.config.ts                # Global configurations and browser viewports
└── package.json
```

---

## 4. Test Data & State Management

- **Isolated State**: Testing creation of entities (like projects) requires clean data. If backend APIs or database seed scripts are available, tests will run a teardown script to delete created projects (e.g., `TEST-101`) to prevent "Job number already exists" conflicts on subsequent runs.
- **File Upload Verification**: Tests for importing clients or bid masters will locate test files in `specs/fixtures/` and verify successful row creation in the corresponding tables.
- **Billing CSV Validation**: When testing the Billing module, the test will download the pay-app CSV, parse it programmatically in the test, and assert that the totals match the UI rollup table.

---

## 5. Role-Based Testing Strategy
To verify the Permission Matrix observed in `/system/permissions`, we will run cross-role validation tests:
- **Boundary Verification**: A test will log in as a `Field Lead` and attempt to navigate to `/system/permissions` or `/system/users`, verifying that the application throws a 403 Forbidden page or redirects to the dashboard.
- **Workflow Hand-off**:
  1. `Field Lead` logs in, fills out and submits a daily report.
  2. The test captures the report ID.
  3. `Division Manager` logs in, navigates to the pending queue, and approves/returns the report.
  4. Test asserts the status update back in the dashboard.
