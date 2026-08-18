# Reports Module Discovery

## Overview
The **Reports** module (`/system/reports`) manages and tracks daily field reports submitted by field leads (e.g., `Sam Duck`). 

---

## Navigation & Workflows

### Reports Dashboard
The main dashboard page provides high-level statistics and filters:
- **Status Cards**:
  - `Approved`
  - `Under review`
  - `Returned`
  - `Needs attention`
- **Filters**:
  - `All projects`
  - `Needs attention`
- **Search bar**: `Search report projects…`

### Project Reports Page (`/system/reports/[project_id]`)
Lists all daily reports submitted for a specific project:
- Displays total counts of reports in each status category (Approved, Under review, Returned).
- Project information summary (Client, Location, Project admin, Manager).
- A table listing reports with:
  - `Report #` (linked to details)
  - `Date`
  - `Submitted by`
  - `Approved by` (shows approval timestamp and manager name)
  - `Status` (Observed status values include: `Under review47h` - *showing hours elapsed*, `Approved`, `Approved with notes`)
  - `Lines` count (items logged)
  - `Photos` count
- **Notes & comments** log displaying historic approval notes.
- **Actions**:
  - **Download CSV**: Downloads project's report rollups.
  - **Project setup**: Links back to Project Details.
  - **Billing drilldown**: Links to project billing details.

---

## Report Details Page (`/system/reports/[project_id]/[report_id]`)
- Displays detailed quantities submitted.
- Shows item code, item description, location/notes, and quantity value + unit (e.g. `1,234,567,890 EA`).
- **Observed behavior**: Under the `System Admin` role, daily reports show a `View only` badge and do not display action controls to Approve or Return the report directly from this view.
