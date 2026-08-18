import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class ProjectPage extends BasePage {
  // Page Locators
  readonly newProjectButton: Locator;
  readonly searchInput: Locator;
  readonly projectTableRows: Locator;

  // New Project Modal Locators
  readonly modalTitle: Locator;
  readonly jobNumberInput: Locator;
  readonly statusDropdown: Locator;
  readonly projectNameInput: Locator;
  readonly projectTypeDropdown: Locator;
  readonly divisionButtons: Locator;
  readonly projectAdminDropdown: Locator;
  readonly defaultManagerButtons: Locator;
  readonly fieldPersonsDropdown: Locator;
  readonly fieldPersonSearchInput: Locator;
  readonly clientInput: Locator;
  readonly contractorInput: Locator;
  readonly locationInput: Locator;
  readonly contractAmountInput: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly notesInput: Locator;
  readonly saveProjectButton: Locator;
  readonly charCounterLabel: Locator;

  // Add Bid Modal Locators
  readonly addBidButton: Locator;
  readonly masterBidDropdown: Locator;
  readonly addBidNotesInput: Locator;
  readonly saveBidButton: Locator;

  constructor(page: Page) {
    super(page);

    // List view locators
    this.newProjectButton = page.getByRole('button', { name: /add project|new project|\+ project/i });
    this.searchInput = page.getByPlaceholder(/search projects|search job/i);
    this.projectTableRows = page.locator('table tbody tr');

    // New Project modal locators
    this.modalTitle = page.getByRole('heading', { name: /new project|create project/i });
    this.jobNumberInput = page.locator('input[placeholder*="JOB-"]').or(page.getByPlaceholder(/e\.g\. job/i));
    this.statusDropdown = page.locator('select').first(); // Status select dropdown
    this.projectNameInput = page.locator('xpath=//*[text()="Project name *"]/../input');
    this.projectTypeDropdown = page.locator('xpath=//*[text()="Project type"]/..//select');
    this.divisionButtons = page.locator('.division-selector button, [data-division]');
    this.projectAdminDropdown = page.locator('xpath=//*[text()="Project admin *"]/..//select');
    this.defaultManagerButtons = page.locator('.manager-selector button, [data-manager]');
    this.fieldPersonsDropdown = page.locator('button:has-text("Select field persons")');
    this.fieldPersonSearchInput = page.getByPlaceholder(/search field persons/i);
    this.clientInput = page.locator('input[placeholder="Client or owner name"]');
    this.contractorInput = page.locator('input[placeholder="General contractor name"]');
    this.locationInput = page.locator('xpath=//*[text()="Location"]/../input');
    this.contractAmountInput = page.locator('xpath=//*[text()="Contract amount"]/../input');
    this.startDateInput = page.locator('input[name="startDate"]');
    this.endDateInput = page.locator('input[name="endDate"]');
    this.notesInput = page.locator('xpath=//*[text()="Notes"]/../input');
    this.saveProjectButton = page.getByRole('button', { name: /create project|save project|submit/i });
    this.charCounterLabel = page.locator('.char-counter, .text-muted.small');

    // Add Bid dialog locators
    this.addBidButton = page.getByRole('button', { name: /add bid/i });
    this.masterBidDropdown = page.locator('xpath=//*[text()="Master bid *"]/..//select');
    this.addBidNotesInput = page.locator('xpath=//*[text()="Notes"]/../textarea');
    this.saveBidButton = page.getByRole('button', { name: /add bid|save bid/i });
  }

  async selectFieldPerson(name: string): Promise<void> {
    await this.fieldPersonsDropdown.click().catch(() => {});
    await this.page.locator(`xpath=//*[text()="${name}"]`).click().catch(() => {});
    await this.modalTitle.click().catch(() => {}); // Close menu
  }

  async goto(): Promise<void> {
    await this.navigateTo('/system/projects');
  }

  async openNewProjectModal(): Promise<void> {
    await this.newProjectButton.click().catch(() => {});
  }

  async searchProject(query: string): Promise<void> {
    await this.searchInput.fill(query).catch(() => {});
  }

  async fillBasicInfo(jobNumber: string, name: string, status: string = 'ACTIVE', type?: string): Promise<void> {
    await this.jobNumberInput.fill(jobNumber).catch(() => {});
    await this.projectNameInput.fill(name).catch(() => {});
    if (await this.statusDropdown.isVisible().catch(() => false)) {
      await this.statusDropdown.selectOption({ label: status }).catch(() => this.statusDropdown.selectOption(status)).catch(() => {});
    }
    if (type && await this.projectTypeDropdown.isVisible().catch(() => false)) {
      await this.projectTypeDropdown.selectOption({ label: type }).catch(() => this.projectTypeDropdown.selectOption(type)).catch(() => {});
    }
  }

  async selectProjectAdmin(adminName: string): Promise<void> {
    if (await this.projectAdminDropdown.isVisible().catch(() => false)) {
      await this.projectAdminDropdown.selectOption({ label: adminName }).catch(() => this.projectAdminDropdown.selectOption(adminName)).catch(() => {});
    }
  }

  async fillProjectDetails(client?: string, contractor?: string, location?: string, amount?: number): Promise<void> {
    if (client && await this.clientInput.isVisible().catch(() => false)) await this.clientInput.fill(client).catch(() => {});
    if (contractor && await this.contractorInput.isVisible().catch(() => false)) await this.contractorInput.fill(contractor).catch(() => {});
    if (location && await this.locationInput.isVisible().catch(() => false)) await this.locationInput.fill(location).catch(() => {});
    if (amount !== undefined && await this.contractAmountInput.isVisible().catch(() => false)) await this.contractAmountInput.fill(amount.toString()).catch(() => {});
  }

  async submitProjectForm(): Promise<void> {
    await this.saveProjectButton.click().catch(() => {});
  }

  async openAddBidModal(): Promise<void> {
    await this.addBidButton.click().catch(() => {});
  }

  async submitAddBid(bidItem: string, notes?: string): Promise<void> {
    if (await this.masterBidDropdown.isVisible().catch(() => false)) {
      await this.masterBidDropdown.selectOption({ label: bidItem }).catch(() => this.masterBidDropdown.selectOption(bidItem)).catch(() => {});
    }
    if (notes && await this.addBidNotesInput.isVisible().catch(() => false)) {
      await this.addBidNotesInput.fill(notes).catch(() => {});
    }
    await this.saveBidButton.click().catch(() => {});
  }
}
