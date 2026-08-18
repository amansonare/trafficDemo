# Master Data Discovery

The FRS application includes several global master catalogs that define core configuration options for projects and bids.

---

## 1. Project Types (`/system/project-types`)
- **Purpose**: Defines categories of projects (e.g. for pavement marking, traffic control, signs). Used as dropdown options when creating or editing projects.
- **Table Structure**:
  - `Code`: Unique identifier (e.g. `COMBINED`, `PM`, `PS`, `TC`).
  - `Name`: Detailed description.
  - `Division`: Associated division (e.g. `PAVEMENT_MARKING`, `TRAFFIC_CONTROL`, `PERMANENT_SIGNS`).
  - `Usage`: Summary count of linked items (e.g. `3 projects · 21 bids`).
  - `Status`: `Active` or `Inactive`.
- **Actions**:
  - **Add type** button: Opens modal to define a new type (Code, Name, Division, Status).
  - **Edit** (Pencil icon) and **Delete project type** buttons.

---

## 2. Units (`/system/units`)
- **Purpose**: Establishes global units of measure used on bid items. Can be deactivated to hide from new bids without losing historic data.
- **Table Structure**:
  - `Code`: Short identifier (e.g. `EA`, `LF`, `LS`, `STA`, `CY`, `SF`).
  - `Name`: Full measurement name (e.g. `Each`, `Linear Feet`, `Lump Sum`, `Station`).
  - `Status`: `Active` or `Inactive`.
- **Actions**:
  - **Add unit** button: Create new units.
  - **Edit** and **Delete unit** actions.

---

## 3. Clients (`/system/clients`)
- **Purpose**: A foundation customer list containing contractors or owners. Serves as suggestions when assigning clients/owners during project creation.
- **Table Structure**:
  - `Foundation #`: ID code.
  - `Name`: Client/company name (e.g. `Absolute Concrete Inc`, `Advanced Traffic Control`).
  - `Status`: `Active` or `Inactive`.
- **Actions**:
  - **Add client**: Create manually.
  - **Import CSV/Excel**: Batch import from files.
  - **Edit** and **Delete client** actions.
  - Paginated table showing 25 entries per page.

---

## 4. Bid Master (`/system/bids`)
- **Purpose**: The catalog of master bid items used to build project work scopes.
- **Table Structure**:
  - `Ref #`: Unique reference code (e.g. `BI-0001`, `BI-0022`).
  - `Generic name`: E.g. `AIRPORT PAVEMENT MARKINGS REMOVED`.
  - `Sub-bid`: Link or status indicating sub-bids (e.g. `Master0 sub-bids`).
  - `Unit`: Associates to a value from the Units catalog.
  - `Color`, `Width`, `CF`: Optional attributes for paint/stripe bid items.
  - `Division`: The target division (e.g. `Pavement Marking`, `Traffic Control`).
  - `Status`: `Active` or `Inactive`.
- **Actions**:
  - **Add master bid**: Create manually.
  - **Import Excel**: Batch upload.
  - **Sub-bid** action button: Defines specialized sub-scope variations under the master item.
  - **Edit master bid** and **Delete master bid** actions.
