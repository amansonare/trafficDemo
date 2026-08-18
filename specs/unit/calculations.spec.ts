import { test, expect } from '@playwright/test';
import {
  calculateStaLinearFeet,
  parseStaToNumber,
  aggregateApprovedQuantities,
  isProjectBillingReady,
} from '../../src/utils/calculation-utils';

test.describe('Boundary & Calculation Unit Specs', () => {
  test.describe('1. Positive & Calculation Validation Scenarios', () => {
    test('Standard STA + CF calculation (10+00 to 25+00, CF 1.0)', () => {
      const result = calculateStaLinearFeet('10+00', '25+00', 1.0);
      expect(result).toBe(1500);
    });

    test('STA + CF calculation with fractional Cycle Factor (10+00 to 20+00, CF 1.5)', () => {
      const result = calculateStaLinearFeet('10+00', '20+00', 1.5);
      expect(result).toBe(1500);
    });

    test('Aggregate multiple report items across bid codes', () => {
      const items = [
        { itemCode: 'BI-0001', quantity: 150.5, unit: 'LF' },
        { itemCode: 'BI-0001', quantity: 49.5, unit: 'LF' },
        { itemCode: 'BI-0022', quantity: 10, unit: 'EA' },
      ];
      const aggregated = aggregateApprovedQuantities(items);
      expect(aggregated['BI-0001']).toBe(200);
      expect(aggregated['BI-0022']).toBe(10);
    });
  });

  test.describe('2. Boundary Scenarios', () => {
    test('Zero distance STA range (10+00 to 10+00) produces 0 LF', () => {
      const result = calculateStaLinearFeet('10+00', '10+00', 1.0);
      expect(result).toBe(0);
    });

    test('Just above zero STA range (10+00 to 10+01) produces 1 LF', () => {
      const result = calculateStaLinearFeet('10+00', '10+01', 1.0);
      expect(result).toBeCloseTo(1.0, 5);
    });

    test('Minimum Cycle Factor (0.01 CF)', () => {
      const result = calculateStaLinearFeet('0+00', '10+00', 0.01);
      expect(result).toBeCloseTo(10, 5);
    });

    test('Large STA range (0+00 to 1000+00) produces 100,000 LF', () => {
      const result = calculateStaLinearFeet('0+00', '1000+00', 1.0);
      expect(result).toBe(100000);
    });

    test('Billing Readiness threshold: 0 approved, 0 pending => Not Ready', () => {
      expect(isProjectBillingReady(0, 0)).toBe(false);
    });

    test('Billing Readiness threshold: 1 approved, 0 pending => Billing Ready', () => {
      expect(isProjectBillingReady(1, 0)).toBe(true);
    });

    test('Billing Readiness threshold: 1 approved, 1 pending => Not Ready (pending reports present)', () => {
      expect(isProjectBillingReady(1, 1)).toBe(false);
    });
  });

  test.describe('3. Negative & Edge Scenarios', () => {
    test('Inverted STA range (Begin STA > End STA) produces negative LF', () => {
      const result = calculateStaLinearFeet('25+00', '10+00', 1.0);
      expect(result).toBe(-1500);
    });

    test('Non-numeric STA string fallback parsing', () => {
      const parsed = parseStaToNumber('INVALID_STA');
      expect(parsed).toBe(0);
    });

    test('Raw number format without "+" separator ("15")', () => {
      const parsed = parseStaToNumber('15');
      expect(parsed).toBe(15);
    });

    test('Aggregate empty item list returns empty object', () => {
      const aggregated = aggregateApprovedQuantities([]);
      expect(Object.keys(aggregated).length).toBe(0);
    });
  });
});
