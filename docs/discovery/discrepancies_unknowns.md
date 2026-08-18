# Discrepancies and Unknowns

This document consolidates findings, classifications, discrepancies, and unknowns discovered during the initial application exploration.

---

## 1. Requirement Confirmed
- **Billing Readiness Logic**:
  - The criteria for a project to become "Billing ready" is confirmed: it must have **at least one approved report** and **zero pending approvals**. This is explicitly documented in the application UI instructions on the Billing page and enforced via the status labels (`Billing ready` vs `Waiting`) and the activation/deactivation of CSV exports.
- **Project Details and Setup**:
  - Required fields in the New Project form are validated.

---

## 2. Observed Behavior
- **User Permissions Toggles**:
  - The System Admin has access to view and toggle permission states for all roles (`Field Lead`, `Division Manager`, `Project Admin`, `System Admin`) inside the `/system/permissions` matrix.
- **Daily Report Details Layout**:
  - Details pages for submitted field reports display item description codes and values in a clear vertical alignment format.

---

## 3. Requirement vs Application Discrepancies
- **Critical Bug (500 Server Error)**:
  - **Description**: Clicking "Add bid" inside a project page and submitting a Master Bid triggers a POST request to `/api/v1/projects/[project_id]/tasks` which fails with status code **500 (Internal Server Error)**. This prevents tasks/bids from being added to projects.
- **Missing UI Fields**:
  - **Description**: The "Add bid" modal description states: *"Select a master bid and enter an estimated quantity for plan tracking."* However, there is no input field for "estimated quantity" inside the modal form. Only the `Master bid *` select dropdown and `Notes` textbox are present.

---

## 4. Unknowns & Areas Requiring Clarification
- **Report Status Text Formatting**:
  - On the Project Reports list, the status column displays text like `Under review47h` (concatenated string). It is unknown whether this is an intentional short-hand notation representing "Under review for 47 hours", or if it is a layout/formatting bug.
- **Admin Report Approval Flow**:
  - While the permissions matrix specifies that `System Admin` has the authority to "Approve report" and "Return for correction", viewing a report under review shows a `View only` badge and offers no actions to approve or return it. It is unknown if there is a separate approval queue screen, or if system admins must impersonate a Division Manager to approve reports.
