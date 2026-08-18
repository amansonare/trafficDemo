# Projects Module Discovery

## Overview
The **Projects** module (`/system/projects`) allows System Administrators to manage, create, and search jobs/projects within the Advance Traffic system.

---

## Form Fields & Controls

### New Project Modal
The "New project" modal contains three main sections:
1. **Basic Information**:
   - **Job number** (Required, Textbox): e.g., `TEST-101`. Custom validation enforces uniqueness and non-empty status.
   - **Status** (Dropdown): Enforces status choice: `ACTIVE` (default), `INACTIVE`, `COMPLETED`.
   - **Project name** (Required, Textbox): Supports up to 150 characters. Character counter updates dynamically (e.g. `17/150`).
   - **Project type** (Dropdown): Select from master list (`PM`, `TC`, `PS`, `COMBINED`, `MAINT`, etc.).
   - **Divisions** (Multiselect buttons): Choose project divisions (e.g., `Pavement Marking`).
2. **Team & Assignments**:
   - **Project admin** (Required, Dropdown): Choice of user accounts (e.g., `Pat Admin`, `John Cena`).
   - **Default division manager** (Required, Button selector): Predefined managers.
   - **Additional division managers** (Button selector): Add more managers.
   - **Field persons** (Required, Custom multiselect listbox dropdown): Lists field users like `Kelly Arrow`, `Finn Cross`, with a search/type filter.
3. **Project Details**:
   - **Client / owner** (Textbox): Client name.
   - **General contractor** (Textbox): Contractor name.
   - **Location** (Textbox)
   - **Contract amount** (Spinbutton)
   - **Start date / End date** (Textboxes)
   - **Notes** (Textbox): Up to 150 characters.

---

## Validations & Error Handling
- **Observed behavior**: 
  - Standard HTML5 native popups enforce filling out the fields: `Job number` ("Please fill out this field"), `Project name` ("Please fill out this field"), and `Project admin` ("Please select an item in the list").
  - The `Field persons` validation prevents submission if empty.

---

## Workflows & Network Interactions
- **Create Project**: Submitting the form fires a POST request, creating the project and redirecting the browser to `/system/projects/[project_id]`.
- **Add Bid to Project**:
  - **Observed behavior**: Clicking "Add bid" opens a dialog to select a `Master bid` and add optional notes.
  - **Discrepancy / Bug**: Submitting a bid for a new project (`BI-0022 — GROOVES...`) triggers a POST request to `/api/v1/projects/[project_id]/tasks` which fails with a **500 Internal Server Error** status. The bid is not added, and the dialog remains open.
