import { parse } from 'csv-parse/sync';

export interface PayAppCsvRow {
  itemCode: string;
  itemDescription: string;
  unit: string;
  quantity: string | number;
  [key: string]: string | number;
}

export interface ParsedPayAppCsv {
  headers: string[];
  rows: PayAppCsvRow[];
  totalItemQuantities: Record<string, number>;
}

/**
 * Parses raw CSV string data exported from the FRS Billing module pay-app export.
 */
export function parsePayAppCsv(csvContent: string): ParsedPayAppCsv {
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  const headers = records.length > 0 ? Object.keys(records[0]) : [];
  const totalItemQuantities: Record<string, number> = {};

  const rows: PayAppCsvRow[] = records.map((record: Record<string, string>) => {
    const code = record['Code'] || record['Item Code'] || record['itemCode'] || '';
    const qtyStr = record['Quantity'] || record['Total Qty'] || record['quantity'] || '0';
    const cleanQty = parseFloat(qtyStr.replace(/,/g, '')) || 0;

    if (code) {
      totalItemQuantities[code] = (totalItemQuantities[code] || 0) + cleanQty;
    }

    return {
      itemCode: code,
      itemDescription: record['Item'] || record['Description'] || '',
      unit: record['Unit'] || '',
      quantity: cleanQty,
      ...record,
    };
  });

  return {
    headers,
    rows,
    totalItemQuantities,
  };
}
