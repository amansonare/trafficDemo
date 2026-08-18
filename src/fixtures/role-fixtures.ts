import { test as baseTest, Page } from '@playwright/test';
import fs from 'fs';
import { AUTH_STATES } from '../../playwright.config';
import { ProjectPage } from '../pages/project-page';
import { ReportPage } from '../pages/report-page';
import { BillingPage } from '../pages/billing-page';
import { PermissionsPage } from '../pages/permissions-page';
import { MasterDataPage } from '../pages/master-data-page';
import { LoginPage } from '../pages/login-page';

export type RoleFixtures = {
  adminPage: Page;
  managerPage: Page;
  leadPage: Page;
  padminPage: Page;
  adminProjectPage: ProjectPage;
  managerReportPage: ReportPage;
  leadReportPage: ReportPage;
  adminBillingPage: BillingPage;
  adminPermissionsPage: PermissionsPage;
  adminMasterDataPage: MasterDataPage;
};

function getStorageOption(filePath: string) {
  return fs.existsSync(filePath) ? { storageState: filePath } : {};
}

export const test = baseTest.extend<RoleFixtures>({
  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext(getStorageOption(AUTH_STATES.ADMIN));
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  managerPage: async ({ browser }, use) => {
    const context = await browser.newContext(getStorageOption(AUTH_STATES.MANAGER));
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  leadPage: async ({ browser }, use) => {
    const context = await browser.newContext(getStorageOption(AUTH_STATES.LEAD));
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  padminPage: async ({ browser }, use) => {
    const context = await browser.newContext(getStorageOption(AUTH_STATES.PADMIN));
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  adminProjectPage: async ({ adminPage }, use) => {
    const projectPage = new ProjectPage(adminPage);
    await use(projectPage);
  },

  managerReportPage: async ({ managerPage }, use) => {
    const reportPage = new ReportPage(managerPage);
    await use(reportPage);
  },

  leadReportPage: async ({ leadPage }, use) => {
    const reportPage = new ReportPage(leadPage);
    await use(reportPage);
  },

  adminBillingPage: async ({ adminPage }, use) => {
    const billingPage = new BillingPage(adminPage);
    await use(billingPage);
  },

  adminPermissionsPage: async ({ adminPage }, use) => {
    const permissionsPage = new PermissionsPage(adminPage);
    await use(permissionsPage);
  },

  adminMasterDataPage: async ({ adminPage }, use) => {
    const masterDataPage = new MasterDataPage(adminPage);
    await use(masterDataPage);
  },
});

export { expect } from '@playwright/test';
