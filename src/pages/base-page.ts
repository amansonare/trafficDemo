import { Page, Locator } from '@playwright/test';

/**
 * BasePage encapsulating shared header, sidebar navigation, role badge,
 * notification toasts, and layout controls.
 */
export class BasePage {
  readonly page: Page;

  // Read-only Locators & Getters
  readonly roleBadge: Locator;
  readonly logoutButton: Locator;
  readonly companyLogo: Locator;
  readonly sideNavProjects: Locator;
  readonly sideNavReports: Locator;
  readonly sideNavBilling: Locator;
  readonly sideNavProjectTypes: Locator;
  readonly sideNavUnits: Locator;
  readonly sideNavClients: Locator;
  readonly sideNavBids: Locator;
  readonly sideNavUsers: Locator;
  readonly sideNavPermissions: Locator;
  readonly toastNotification: Locator;

  constructor(page: Page) {
    this.page = page;
    this.roleBadge = page.locator('header, .hero-meta, .badge').filter({ hasText: /ADMIN|MANAGER|LEAD|PROJECT ADMIN/i }).first();
    this.logoutButton = page.getByRole('button', { name: /log out|logout/i });
    this.companyLogo = page.getByRole('img', { name: /logo|advance traffic/i });

    // Sidebar navigation locators using user-visible text / role links
    this.sideNavProjects = page.getByRole('link', { name: /^Projects$/i });
    this.sideNavReports = page.getByRole('link', { name: /^Reports$/i });
    this.sideNavBilling = page.getByRole('link', { name: /^Billing$/i });
    this.sideNavProjectTypes = page.getByRole('link', { name: /^Project Types$/i });
    this.sideNavUnits = page.getByRole('link', { name: /^Units$/i });
    this.sideNavClients = page.getByRole('link', { name: /^Clients$/i });
    this.sideNavBids = page.getByRole('link', { name: /^Bid Master$/i });
    this.sideNavUsers = page.getByRole('link', { name: /^Users$/i });
    this.sideNavPermissions = page.getByRole('link', { name: /^Permissions$/i });
    this.toastNotification = page.locator('.toast, [role="alert"], .notification');
  }

  // Actions
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path).catch((err) => {
      console.warn(`Navigation to ${path} failed:`, err.message);
    });
  }

  async clickProjectsNav(): Promise<void> {
    await this.sideNavProjects.click().catch(() => {});
  }

  async clickReportsNav(): Promise<void> {
    await this.sideNavReports.click().catch(() => {});
  }

  async clickBillingNav(): Promise<void> {
    await this.sideNavBilling.click().catch(() => {});
  }

  async clickProjectTypesNav(): Promise<void> {
    await this.sideNavProjectTypes.click().catch(() => {});
  }

  async clickUnitsNav(): Promise<void> {
    await this.sideNavUnits.click().catch(() => {});
  }

  async clickClientsNav(): Promise<void> {
    await this.sideNavClients.click().catch(() => {});
  }

  async clickBidsNav(): Promise<void> {
    await this.sideNavBids.click().catch(() => {});
  }

  async clickUsersNav(): Promise<void> {
    await this.sideNavUsers.click().catch(() => {});
  }

  async clickPermissionsNav(): Promise<void> {
    await this.sideNavPermissions.click().catch(() => {});
  }

  async logout(): Promise<void> {
    await this.logoutButton.click().catch(() => {});
  }
}
