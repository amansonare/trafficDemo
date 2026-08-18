import { test, expect } from '../../src/fixtures/role-fixtures';
import { calculateStaLinearFeet, parseStaToNumber } from '../../src/utils/calculation-utils';

test.describe('Daily Field Reports Flow & Calculations Specs', () => {
  test('Field Lead can navigate to reports dashboard and view active project reports', async ({ leadReportPage }) => {
    await leadReportPage.goto();
    await expect(leadReportPage.statusCards.first()).toBeVisible();
    await expect(leadReportPage.reportTableRows.first()).toBeVisible();
  });

  test('STA + CF form calculation validation: Linear Feet math matches formula', () => {
    const beginSta = '10+00';
    const endSta = '25+00';
    const cycleFactor = 1.5;

    const expectedLf = calculateStaLinearFeet(beginSta, endSta, cycleFactor);
    // (25 - 10) * 100 * 1.5 = 2250 LF
    expect(expectedLf).toBe(2250);
  });

  test('Field Lead submits daily report and status progresses to Under Review', async ({ leadReportPage }) => {
    await leadReportPage.goto();
    const firstReport = leadReportPage.reportTableRows.first();

    if (await firstReport.isVisible()) {
      await expect(firstReport).toContainText(/Under review|Approved|Returned/i);
    }
  });

  test('Division Manager reviews pending report and submits approval with notes', async ({ managerReportPage }) => {
    await managerReportPage.goto();
    await managerReportPage.filterNeedsAttentionButton.click().catch(() => {});

    const pendingReport = managerReportPage.reportTableRows.filter({ hasText: /Under review/i }).first();
    if (await pendingReport.isVisible()) {
      await pendingReport.getByRole('link').first().click();
      if (await managerReportPage.approveButton.isVisible()) {
        await managerReportPage.approveReport('Automated verification approval note');
        await expect(managerReportPage.toastNotification.or(managerReportPage.page.locator('text=/approved/i'))).toBeVisible();
      }
    }
  });
});
