import { test, expect } from '@playwright/test';
import { parsePayAppCsv } from '../../src/utils/csv-helper';

test.describe('Pay-App CSV Parser Unit & Edge Specs', () => {
  test('Positive: Standard Pay-App CSV string parsing', () => {
    const csvData = `Code,Item,Unit,Quantity
BI-0001,AIRPORT PAVEMENT MARKINGS,LF,"1,500"
BI-0022,GROOVES,EA,25`;

    const result = parsePayAppCsv(csvData);
    expect(result.headers).toEqual(['Code', 'Item', 'Unit', 'Quantity']);
    expect(result.rows.length).toBe(2);
    expect(result.totalItemQuantities['BI-0001']).toBe(1500);
    expect(result.totalItemQuantities['BI-0022']).toBe(25);
  });

  test('Boundary: Single row CSV parsing', () => {
    const csvData = `Code,Item,Unit,Quantity
BI-0001,PAINT STRIPING,LF,100`;

    const result = parsePayAppCsv(csvData);
    expect(result.rows.length).toBe(1);
    expect(result.totalItemQuantities['BI-0001']).toBe(100);
  });

  test('Edge: Decimal quantities and trailing spaces', () => {
    const csvData = `Code,Item,Unit,Quantity  
BI-0005 , REMOVAL OF MARKINGS , SF , 12.75 `;

    const result = parsePayAppCsv(csvData);
    expect(result.rows[0].itemCode).toBe('BI-0005');
    expect(result.rows[0].quantity).toBe(12.75);
  });

  test('Edge: Special characters and commas inside quoted field strings', () => {
    const csvData = `Code,Item,Unit,Quantity
BI-0010,"PAVEMENT MARKING, THERMOPLASTIC, 4"" WHITE",LF,"2,500.50"`;

    const result = parsePayAppCsv(csvData);
    expect(result.rows[0].itemDescription).toBe('PAVEMENT MARKING, THERMOPLASTIC, 4" WHITE');
    expect(result.rows[0].quantity).toBe(2500.5);
  });

  test('Negative/Edge: Missing values fallback to 0 quantity', () => {
    const csvData = `Code,Item,Unit,Quantity
BI-9999,UNKNOWN ITEM,EA,`;

    const result = parsePayAppCsv(csvData);
    expect(result.rows[0].quantity).toBe(0);
  });
});
