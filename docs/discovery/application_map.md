# Application Map - Field Reporting System (FRS)

## Navigation & Structure

The application navigation is organized as a main dashboard grid on the **Overview** page (`/system`) and a collapsible side navigation menu. 

### Modules List

1. **Projects** (`/system/projects`)
   - Create and manage jobs.
   - Attributes: project type, division, status.
2. **Reports** (`/system/reports`)
   - Project-wise field report tracking.
   - Attributes: statuses, tasks, and progress.
3. **Billing** (`/system/billing`)
   - Approved report rollup, drilldown, and CSV backup export.
4. **Project Types** (`/system/project-types`)
   - Master list for pavement marking, traffic control, signs, etc.
5. **Units** (`/system/units`)
   - Units of measure (e.g., LF, EA, LS) for bids and reporting.
6. **Clients** (`/system/clients`)
   - Customer / contractor master list with CSV or Excel import.
7. **Bid Master** (`/system/bids`)
   - Master bids and sub-bids by division, with CSV import.
8. **Users** (`/system/users`)
   - Accounts, roles, and active status.
9. **Permissions** (`/system/permissions`)
   - Role permission matrix (Yes / No).

---

## Overview Dashboard Page (`/system`)

- **Role badge**: Displays current user role (e.g., "SYSTEM ADMIN").
- **Header**: Contains the company logo, user role info, and a **Log out** button.
- **Summary Cards**:
  - **Approved reports**: Counts of approved reports (e.g., "5").
  - **Pending approval**: Counts of reports awaiting approval (e.g., "2").
  - **Last report date**: Date of the most recent report (e.g., "2026-08-13").
  - **Billing ready jobs**: Ratio of jobs ready for billing (e.g., "2/4").
  - **Open billing rollup**: Shortcut link to the Billing module.
