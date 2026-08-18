import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class ReportPage extends BasePage {
  // Navigation & Dashboard Locators
  readonly newReportButton: Locator;
  readonly searchInput: Locator;
  readonly filterAllProjectsButton: Locator;
  readonly filterNeedsAttentionButton: Locator;
  readonly statusCards: Locator;
  readonly reportTableRows: Locator;

  // Form Type Selectors & Fields
  readonly formTypeSelect: Locator;
  readonly beginStaInput: Locator;
  readonly endStaInput: Locator;
  readonly sideSelect: Locator;
  readonly cycleFactorInput: Locator;
  readonly manualLfInput: Locator;
  readonly locationDescriptionInput: Locator;
  readonly quantityInput: Locator;
  readonly itemNotesInput: Locator;
  readonly addLineItemButton: Locator;
  readonly submitReportButton: Locator;
  readonly saveDraftButton: Locator;

  // Manager Approval & Return Dialog Locators
  readonly approveButton: Locator;
  readonly approveWithNotesButton: Locator;
  readonly returnForCorrectionButton: Locator;
  readonly managerNotesTextarea: Locator;
  readonly confirmApprovalButton: Locator;
  readonly viewOnlyBadge: Locator;

  constructor(page: Page) {
    super(page);

    // Dashboard & List Locators
    this.newReportButton = page.getByRole('button', { name: /new report|\+ daily report/i });
    this.searchInput = page.getByPlaceholder(/search report projects|search reports/i);
    this.filterAllProjectsButton = page.getByRole('button', { name: /all projects/i });
    this.filterNeedsAttentionButton = page.getByRole('button', { name: /needs attention/i });
    this.statusCards = page.locator('main > div > div > div, main div.grid > div, [class*="card"], p:has-text("Approved")');
    this.reportTableRows = page.locator('li, [class*="listitem"], table tbody tr');

    // Field Report Form Locators
    this.formTypeSelect = page.getByLabel(/form type/i).or(page.locator('select[name="formType"]'));
    this.beginStaInput = page.getByLabel(/begin sta/i).or(page.getByPlaceholder(/begin sta|10\+00/i));
    this.endStaInput = page.getByLabel(/end sta/i).or(page.getByPlaceholder(/end sta|25\+00/i));
    this.sideSelect = page.getByLabel(/side/i).or(page.locator('select[name="side"]'));
    this.cycleFactorInput = page.getByLabel(/cycle factor|cf/i).or(page.getByPlaceholder(/cf|1\.0/i));
    this.manualLfInput = page.getByLabel(/manual lf|linear feet/i).or(page.getByPlaceholder(/lf/i));
    this.locationDescriptionInput = page.getByLabel(/location/i).or(page.getByPlaceholder(/location description/i));
    this.quantityInput = page.getByLabel(/quantity/i).or(page.getByPlaceholder(/qty|quantity/i));
    this.itemNotesInput = page.getByLabel(/notes/i).or(page.locator('textarea[name="itemNotes"]'));
    this.addLineItemButton = page.getByRole('button', { name: /add line|add item/i });
    this.submitReportButton = page.getByRole('button', { name: /submit report|submit/i });
    this.saveDraftButton = page.getByRole('button', { name: /save draft/i });

    // Review & Manager Action Locators
    this.approveButton = page.getByRole('button', { name: /^approve$/i });
    this.approveWithNotesButton = page.getByRole('button', { name: /approve with notes/i });
    this.returnForCorrectionButton = page.getByRole('button', { name: /return|return for correction/i });
    this.managerNotesTextarea = page.getByPlaceholder(/add approval notes|return comments|reason for return/i).or(page.locator('textarea[name="managerNotes"]'));
    this.confirmApprovalButton = page.getByRole('button', { name: /confirm approval|confirm return|submit review/i });
    this.viewOnlyBadge = page.locator('.badge').filter({ hasText: /view only/i });
  }

  async goto(): Promise<void> {
    await this.navigateTo('/system/reports');
  }

  async gotoProjectReports(projectId: string): Promise<void> {
    await this.navigateTo(`/system/reports/${projectId}`);
  }

  async gotoReportDetails(projectId: string, reportId: string): Promise<void> {
    await this.navigateTo(`/system/reports/${projectId}/${reportId}`);
  }

  async openNewReport(): Promise<void> {
    await this.newReportButton.click().catch(() => {});
  }

  async fillStaCfForm(beginSta: string, endSta: string, side: string, cycleFactor: string): Promise<void> {
    if (await this.formTypeSelect.isVisible().catch(() => false)) {
      await this.formTypeSelect.selectOption({ label: 'STA + CF' }).catch(() => this.formTypeSelect.selectOption('STA + CF')).catch(() => {});
    }
    await this.beginStaInput.fill(beginSta).catch(() => {});
    await this.endStaInput.fill(endSta).catch(() => {});
    if (await this.sideSelect.isVisible().catch(() => false)) {
      await this.sideSelect.selectOption(side).catch(() => {});
    }
    if (await this.cycleFactorInput.isVisible().catch(() => false)) {
      await this.cycleFactorInput.fill(cycleFactor).catch(() => {});
    }
  }

  async fillQuantityOnlyForm(quantity: string, notes?: string): Promise<void> {
    if (await this.formTypeSelect.isVisible().catch(() => false)) {
      await this.formTypeSelect.selectOption({ label: 'Quantity only' }).catch(() => this.formTypeSelect.selectOption('Quantity only')).catch(() => {});
    }
    await this.quantityInput.fill(quantity).catch(() => {});
    if (notes && await this.itemNotesInput.isVisible().catch(() => false)) {
      await this.itemNotesInput.fill(notes).catch(() => {});
    }
  }

  async submitReport(): Promise<void> {
    await this.submitReportButton.click().catch(() => {});
  }

  async approveReport(notes?: string): Promise<void> {
    if (notes) {
      await this.approveWithNotesButton.click().catch(() => {});
      await this.managerNotesTextarea.fill(notes).catch(() => {});
      await this.confirmApprovalButton.click().catch(() => {});
    } else {
      await this.approveButton.click().catch(() => {});
    }
  }

  async returnReport(comments: string): Promise<void> {
    await this.returnForCorrectionButton.click().catch(() => {});
    await this.managerNotesTextarea.fill(comments).catch(() => {});
    await this.confirmApprovalButton.click().catch(() => {});
  }
}
