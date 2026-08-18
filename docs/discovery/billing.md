# Billing Module Discovery

## Overview
The **Billing** module (`/system/billing`) acts as the pay-app backup tool. It compiles approved quantities from daily field reports for active projects, allowing administrators to review and export billing data.

---

## Billing Readiness Rules
- **Observed Rules** (Requirement confirmed):
  - A project is considered **Billing ready** if it satisfies two conditions:
    1. It has **at least one** approved report.
    2. It has **zero** pending approvals.
  - If a project is billing ready, its status displays as `Billing ready`, and the **CSV** download action is enabled.
  - If it does not satisfy these conditions (e.g., has pending reports, or has no reports approved yet), its status is `Waiting`, and the CSV export button is disabled.

---

## Navigation & Workflows

### Billing Dashboard
- Lists all active projects with:
  - Project name and ID.
  - Client / location details.
  - Summary stats: Approved report counts, Pending report counts, and Last report date.
  - Readiness status (`Billing ready` or `Waiting`).
  - **Drilldown** link to view rollup details.
  - **CSV** export button (only active if `Billing ready`).

### Billing Drilldown Page (`/system/billing/[project_id]`)
Provides a detailed rollup view for a specific project:
- **Header**: Summarizes project name, client, number of pending approvals, number of approved reports, and overall readiness.
- **Job Information**: Displays Client name, General contractor name, and project Division.
- **Approved Quantities by Bid Item Table**:
  - Aggregates all approved quantities across all reports.
  - Columns: `Code`, `Item` (description), `Unit`, `Quantity`.
  - Supports searching/filtering via `Search bid items…` textbox.
- **Approved Reports & Attachments List**:
  - Lists all daily reports included in this rollup.
  - Shows report ID, date submitted, submitter, approval status, approving user, and approval date.
- **Actions**:
  - **Download billing CSV**: Triggers export of a single CSV containing job details, quantity summaries, daily logs, and attachment links for pay application backup.
