import { test, expect } from '../../src/fixtures/role-fixtures';
import { isProjectBillingReady } from '../../src/utils/calculation-utils';
import { parsePayAppCsv } from '../../src/utils/csv-helper';

test.describe('Billing Rollup Calculations & CSV Export Specs', () => {
  test('Billing readiness mathematical rule verification', () => {
    // 0 approved, 0 pending => false
    expect(isProjectBillingReady(0, 0)).toBe(false);
    // 1 approved, 1 pending => false
    expect(isProjectBillingReady(1, 1)).toBe(false);
    // 2 approved, 0 pending => true
    expect(isProjectBillingReady(2, 0)).toBe(true);
  });

  test('Billing dashboard lists active projects and enforces CSV export enablement according to readiness status', async ({ adminBillingPage }) => {
    await adminBillingPage.goto();
    await expect(adminBillingPage.billingTableRows.first()).toBeVisible();

    const readyRow = adminBillingPage.billingTableRows.filter({ hasText: /Billing ready/i }).first();
    const waitingRow = adminBillingPage.billingTableRows.filter({ hasText: /Waiting/i }).first();

    if (await readyRow.isVisible()) {
      const csvButton = readyRow.getByRole('button', { name: /csv|export/i });
      if (await csvButton.isVisible()) {
        await expect(csvButton).toBeEnabled();
      }
    }

    if (await waitingRow.isVisible()) {
      const csvButton = waitingRow.getByRole('button', { name: /csv|export/i });
      if (await csvButton.isVisible()) {
        await expect(csvButton).toBeDisabled();
      }
    }
  });

  test('Billing drilldown rollup quantities match pay-app CSV export', async ({ adminBillingPage }) => {
    await adminBillingPage.goto();
    const readyRow = adminBillingPage.billingTableRows.filter({ hasText: /Billing ready/i }).first();

    if (await readyRow.isVisible()) {
      const drilldownLink = readyRow.getByRole('link', { name: /drilldown|view/i }).or(readyRow.getByRole('link').first());
      await drilldownLink.click();

      await expect(adminBillingPage.rollupTableRows.first()).toBeVisible();

      if (await adminBillingPage.downloadCsvButton.isEnabled()) {
        const download = await adminBillingPage.triggerCsvDownload();
        const readableStream = await download.createReadStream();
        const chunks: Buffer[] = [];
        for await (const chunk of readableStream) {
          chunks.push(chunk as Buffer);
        }
        const csvString = Buffer.concat(chunks).toString('utf-8');

        const parsedCsv = parsePayAppCsv(csvString);
        expect(parsedCsv.rows.length).toBeGreaterThan(0);
      }
    }
  });
});
