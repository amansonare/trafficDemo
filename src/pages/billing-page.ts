import { Page, Locator, Download } from '@playwright/test';
import { BasePage } from './base-page';

export class BillingPage extends BasePage {
  // Dashboard Locators
  readonly searchInput: Locator;
  readonly billingTableRows: Locator;
  readonly readinessBadges: Locator;

  // Drilldown View Locators
  readonly projectHeaderTitle: Locator;
  readonly readinessStatusLabel: Locator;
  readonly pendingApprovalsCount: Locator;
  readonly approvedReportsCount: Locator;
  readonly rollupTableRows: Locator;
  readonly searchBidItemsInput: Locator;
  readonly downloadCsvButton: Locator;

  constructor(page: Page) {
    super(page);

    // Dashboard
    this.searchInput = page.getByPlaceholder(/search billing|search projects/i);
    this.billingTableRows = page.locator('li, [class*="listitem"], table tbody tr');
    this.readinessBadges = page.locator('.badge-billing-ready, .badge-waiting, .status-badge');

    // Drilldown
    this.projectHeaderTitle = page.getByRole('heading', { level: 1 }).or(page.locator('.project-title'));
    this.readinessStatusLabel = page.locator('.readiness-status, .billing-status-label');
    this.pendingApprovalsCount = page.locator('.pending-count');
    this.approvedReportsCount = page.locator('.approved-count');
    this.rollupTableRows = page.locator('table.rollup-table tbody tr, table.bid-items-table tbody tr');
    this.searchBidItemsInput = page.getByPlaceholder(/search bid items/i);
    this.downloadCsvButton = page.getByRole('button', { name: /download billing csv|download csv|export csv/i });
  }

  async goto(): Promise<void> {
    await this.navigateTo('/system/billing');
  }

  async gotoBillingDrilldown(projectId: string): Promise<void> {
    await this.navigateTo(`/system/billing/${projectId}`);
  }

  async searchProject(query: string): Promise<void> {
    await this.searchInput.fill(query).catch(() => {});
  }

  async triggerCsvDownload(): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadCsvButton.click().catch(() => {});
    return await downloadPromise;
  }
}
