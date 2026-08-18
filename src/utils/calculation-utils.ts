/**
 * Mathematical calculation helpers for Field Reporting System (FRS).
 * Verifies Station calculations (STA + CF), linear feet aggregations,
 * and billing rollup summaries.
 */

export interface ReportItemQuantity {
  itemCode: string;
  quantity: number;
  unit: string;
}

/**
 * Calculates Linear Feet (LF) from Begin STA, End STA, and Cycle Factor (CF).
 * STA format expected: "10+00" or raw numbers 10 and 25.
 */
export function calculateStaLinearFeet(beginStaStr: string, endStaStr: string, cycleFactor: number = 1.0): number {
  const beginStaNum = parseStaToNumber(beginStaStr);
  const endStaNum = parseStaToNumber(endStaStr);
  const staDiff = endStaNum - beginStaNum;
  return staDiff * 100 * cycleFactor;
}

/**
 * Parses "10+50" into numeric 10.5 station units.
 */
export function parseStaToNumber(staStr: string): number {
  if (!staStr.includes('+')) {
    const parsed = parseFloat(staStr);
    return isNaN(parsed) ? 0 : parsed;
  }
  const parts = staStr.split('+');
  const major = parseFloat(parts[0]) || 0;
  const minor = parseFloat(parts[1]) || 0;
  return major + minor / 100;
}

/**
 * Aggregates quantities by item code across multiple daily field reports.
 */
export function aggregateApprovedQuantities(reportItems: ReportItemQuantity[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const item of reportItems) {
    if (!totals[item.itemCode]) {
      totals[item.itemCode] = 0;
    }
    totals[item.itemCode] += item.quantity;
  }
  return totals;
}

/**
 * Validates whether a project satisfies the Billing Readiness rule:
 * Must have at least 1 approved report AND 0 pending reports.
 */
export function isProjectBillingReady(approvedCount: number, pendingCount: number): boolean {
  return approvedCount >= 1 && pendingCount === 0;
}
