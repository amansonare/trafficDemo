# Users and Permissions Discovery

The application defines a strict role hierarchy and permission matrix configured via the admin dashboard.

---

## 1. User Roles
There are four primary roles observable in the system:
1. **Field Lead**: Submits daily field reports and quantities (e.g. `Sam Duck`, `Chris Edge`).
2. **Division Manager**: Manages daily operations and signs off on division work (e.g., `Casey Stripe`, `Quinn Barrier`).
3. **Project Admin**: Administrators overseeing project tasks, setup, and bid allocations (e.g., `Pat Admin`, `John Cena`).
4. **System Admin**: Full access to global catalog configurations, permissions, user management, and system setup (e.g., `System Admin` default account).

---

## 2. Role Permissions Matrix (`/system/permissions`)
System Administrators can configure features using a Yes/No permission toggle matrix. The default/observed permission configuration is:

| Feature Permission | Field Lead | Division Manager | Project Admin | System Admin |
| :--- | :--- | :--- | :--- | :--- |
| **Approve report** | No | Yes | No | Yes |
| **Approve with notes** | No | Yes | No | Yes |
| **Edit draft report** | Yes | No | No | No |
| **Edit returned report** | Yes | No | No | No |
| **Edit submitted report** | No | No | No | No |
| **Export billing backup** | No | Yes | Yes | Yes |
| **Import Foundation CSV** | No | No | Yes | Yes |
| **Login** | Yes | Yes | Yes | Yes |
| **Manage permission matrix** | No | No | No | Yes |
| **Manage project records** | No | No | Yes | Yes |
| **Manage users** | No | No | No | Yes |
| **Return for correction** | No | Yes | No | Yes |
| **Search active projects** | Yes | Yes | Yes | Yes |
| **Submit daily report** | Yes | Yes | No | No |
| **View approved reports** | Yes | Yes | Yes | Yes |
| **View attached documents** | Yes | Yes | Yes | Yes |
| **View bid items** | Yes | Yes | Yes | Yes |
| **View pending approval queue** | No | Yes | Yes | Yes |
| **View project history** | Yes | Yes | Yes | Yes |
| **View returned reports** | Yes | Yes | No | Yes |
