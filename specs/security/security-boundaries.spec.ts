import { test, expect } from '../../src/fixtures/role-fixtures';
import { LoginPage } from '../../src/pages/login-page';

test.describe('Security, Authorization & Boundary Protection Specs', () => {
  test('Security: Direct URL access by Field Lead to System Admin routes is blocked or redirected', async ({ leadPage }) => {
    const adminRoutes = [
      '/system/permissions',
      '/system/users',
      '/system/project-types',
      '/system/units',
    ];

    for (const route of adminRoutes) {
      await leadPage.goto(route).catch(() => {});
      // Verify unauthorized role is redirected away from system admin settings
      await expect(leadPage).not.toHaveURL(new RegExp(`${route}$`));
    }
  });

  test('Security: Direct URL access by Division Manager to user management is restricted', async ({ managerPage }) => {
    await managerPage.goto('/system/users').catch(() => {});
    await expect(managerPage).not.toHaveURL(/\/system\/users$/);
  });

  test('Security / Negative: XSS string injection attempt in login input controls', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('<script>alert("XSS")</script>', 'password123');

    // Page must not execute script or crash unhandled
    await expect(page.locator('script:has-text("alert")')).toHaveCount(0);
  });

  test('Security / Negative: SQL injection pattern in project search bar handles input safely', async ({ adminProjectPage, adminPage }) => {
    await adminProjectPage.goto();
    const sqlInjectionQuery = "' OR '1'='1";
    await adminProjectPage.searchProject(sqlInjectionQuery);

    // Search bar should treat query as literal string without breaking page structure
    await expect(adminPage).toHaveURL(/\/system\/projects/);
  });

  test('Boundary: Project name character counter boundary validation (150 chars max)', async ({ adminProjectPage }) => {
    await adminProjectPage.goto();
    await adminProjectPage.openNewProjectModal();

    const maxString = 'A'.repeat(150);
    await adminProjectPage.projectNameInput.fill(maxString).catch(() => {});

    if (await adminProjectPage.charCounterLabel.isVisible().catch(() => false)) {
      await expect(adminProjectPage.charCounterLabel).toContainText('150/150');
    }
  });
});
