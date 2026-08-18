import { test, expect } from '../../src/fixtures/role-fixtures';
import { PermissionsPage } from '../../src/pages/permissions-page';

test.describe('Role Permissions Matrix & Boundary Enforcement Specs', () => {
  test('Field Lead attempting access to permissions admin page is blocked or redirected', async ({ leadPage }) => {
    const permissionsPage = new PermissionsPage(leadPage);
    await permissionsPage.gotoPermissions();

    // Verify boundary restriction: Field Lead must be redirected or see access denied message
    await expect(leadPage).not.toHaveURL(/\/system\/permissions$/);
  });

  test('Field Lead attempting access to user management page is blocked or redirected', async ({ leadPage }) => {
    const permissionsPage = new PermissionsPage(leadPage);
    await permissionsPage.gotoUsers();

    await expect(leadPage).not.toHaveURL(/\/system\/users$/);
  });

  test('System Admin can access role permission matrix and view role headers', async ({ adminPermissionsPage, adminPage }) => {
    await adminPermissionsPage.gotoPermissions();
    await expect(adminPage).toHaveURL(/\/system\/permissions/);
    await expect(adminPermissionsPage.permissionMatrixTable).toBeVisible();
    await expect(adminPermissionsPage.permissionRows.first()).toBeVisible();
  });
});
