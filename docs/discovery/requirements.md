# Project Requirements Reference

This document summarizes the requirements for the Field Reporting System (FRS) based on the official [`project-overview.html`](file:///c:/Users/QA/tests/Advance%20Traffic/docs/project-overview.html) requirement sheet.

---

## 1. User Roles & Credentials

The system supports four distinct user roles, each with a designated workspace and set of capabilities:

| Role | Default Email | Password | Primary Responsibilities |
| :--- | :--- | :--- | :--- |
| **Project Admin** | `padmin@frs.local` | `ChangeMe123!` | Create projects, assign tasks & leads, set STA work limits, view E026 ledger, export billing data. |
| **Field Lead** | `lead@frs.local` | `ChangeMe123!` | Log daily reports (mobile-first), select from 4 form types, attach photos/tickets, submit & resubmit. |
| **Division Manager** | `manager@frs.local` | `ChangeMe123!` | Review pending reports, approve, approve with notes, or return reports with comments. |
| **System Admin** | `admin@frs.local` | `ChangeMe123!` | Administer users, toggle permission matrix, configure master catalogs (bids, clients, units). |

---

## 2. Report Status Lifecycle

Daily field reports progress through the following status lifecycle:
1. **Draft**: Initial auto-saved state during lead entry.
2. **Under review**: Submitted by the field lead and awaiting manager sign-off.
3. **Approved** or **Approved with notes**: Signed off by the Division Manager. Enables the pay-item quantities for project rollups and billing readiness.
4. **Returned**: Sent back to the field lead by the manager (requires comments) for corrections.
5. **Resubmitted**: Returned report edited and submitted again by the lead (re-enters `Under review` status).

---

## 3. Four Bid Form Types

When field leads submit daily quantities, the form format is determined by the bid item's **Form Type**:

1. **STA + CF (Station + Cycle Factor)**:
   - **Use Case**: Tape markings, pavement lines.
   - **Inputs**: Line type, Begin STA, End STA, Side, Cycle Factor (CF).
   - **Calculations**: Programmatically calculates Linear Feet (LF) based on STA and CF.
2. **STA range**:
   - **Use Case**: Station-based LF without CF.
   - **Inputs**: Begin STA, End STA, Side, optional Manual LF override.
3. **Single point**:
   - **Use Case**: Symbols, legends, other point-based items.
   - **Inputs**: Location description, quantity per row.
4. **Quantity only**:
   - **Use Case**: Lump sum or simple count items.
   - **Inputs**: Quantity value, optional notes.

---

## 4. Key Business Logic & Validation Rules

- **STA Overlap & Work Limit Validation**:
  - The system must validate entered station ranges against defined task limits and warn/prevent overlap submissions.
- **Form E026 Ledger**:
  - Must display running daily totals ("today") alongside cumulative totals ("to-date") for each bid item.
- **Billing Readiness**:
  - A project/job is marked as `Billing ready` if and only if:
    1. It has **at least one** approved field report.
    2. It has **zero** pending report approvals.
