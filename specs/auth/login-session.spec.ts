import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/login-page';
import { BasePage } from '../../src/pages/base-page';

test.describe('Authentication and Session Persistence Specs', () => {
  test('User can navigate to login page and view authentication fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('Valid system admin authentication redirects to system overview', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('admin@frs.local', 'ChangeMe123!');

    const basePage = new BasePage(page);
    await expect(page).toHaveURL(/\/(system|dashboard)/);
    await expect(basePage.roleBadge).toBeVisible();
  });

  test('Invalid credentials display error message without redirect', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('invalid@frs.local', 'WrongPassword!');

    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.errorMessage.or(loginPage.page.locator('text=/invalid|failed|error/i'))).toBeVisible();
  });
});
