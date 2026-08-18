import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class PermissionsPage extends BasePage {
  readonly permissionMatrixTable: Locator;
  readonly tableHeaderRoles: Locator;
  readonly permissionRows: Locator;
  readonly savePermissionsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.permissionMatrixTable = page.locator('table.permissions-table, table');
    this.tableHeaderRoles = page.locator('table thead th');
    this.permissionRows = page.locator('table tbody tr');
    this.savePermissionsButton = page.getByRole('button', { name: /save permissions|save changes/i });
  }

  async gotoPermissions(): Promise<void> {
    await this.navigateTo('/system/permissions');
  }

  async gotoUsers(): Promise<void> {
    await this.navigateTo('/system/users');
  }

  async getPermissionState(featureName: string, roleName: string): Promise<boolean> {
    const row = this.permissionRows.filter({ hasText: featureName });
    const cell = row.locator('td').filter({ hasText: new RegExp(roleName, 'i') }).or(row.locator('input[type="checkbox"]'));
    const isChecked = await cell.first().isChecked().catch(() => false);
    return isChecked;
  }
}
