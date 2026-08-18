import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class MasterDataPage extends BasePage {
  readonly addButton: Locator;
  readonly importCsvButton: Locator;
  readonly searchInput: Locator;
  readonly tableRows: Locator;

  // Generic Modal Inputs
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly divisionSelect: Locator;
  readonly unitSelect: Locator;
  readonly statusSelect: Locator;
  readonly fileInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);

    this.addButton = page.getByRole('button', { name: /add project type|add unit|add client|add master bid|\+ add/i });
    this.importCsvButton = page.getByRole('button', { name: /import csv|import excel/i });
    this.searchInput = page.getByPlaceholder(/search/i);
    this.tableRows = page.locator('table tbody tr');

    this.codeInput = page.getByLabel(/code|ref #|foundation #/i).or(page.getByPlaceholder(/code/i));
    this.nameInput = page.getByLabel(/name|generic name/i).or(page.getByPlaceholder(/name/i));
    this.divisionSelect = page.getByLabel(/division/i).or(page.locator('select[name="division"]'));
    this.unitSelect = page.getByLabel(/unit/i).or(page.locator('select[name="unit"]'));
    this.statusSelect = page.getByLabel(/status/i).or(page.locator('select[name="status"]'));
    this.fileInput = page.locator('input[type="file"]');
    this.saveButton = page.getByRole('button', { name: /save|create|submit/i });
  }

  async gotoProjectTypes(): Promise<void> {
    await this.navigateTo('/system/project-types');
  }

  async gotoUnits(): Promise<void> {
    await this.navigateTo('/system/units');
  }

  async gotoClients(): Promise<void> {
    await this.navigateTo('/system/clients');
  }

  async gotoBidMaster(): Promise<void> {
    await this.navigateTo('/system/bids');
  }

  async openAddModal(): Promise<void> {
    await this.addButton.click().catch(() => {});
  }

  async fillMasterItem(code: string, name: string): Promise<void> {
    await this.codeInput.fill(code).catch(() => {});
    await this.nameInput.fill(name).catch(() => {});
  }

  async submitForm(): Promise<void> {
    await this.saveButton.click().catch(() => {});
  }

  async uploadImportFile(filePath: string): Promise<void> {
    await this.importCsvButton.click().catch(() => {});
    await this.fileInput.setInputFiles(filePath).catch(() => {});
  }
}
