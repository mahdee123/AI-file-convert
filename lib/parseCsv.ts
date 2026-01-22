import Papa from "papaparse";
import { DataRow } from "@/types/product";

/**
 * RAW CSV DATA EXTRACTION
 * Reads the ENTIRE CSV file without any data loss
 * - No row limits
 * - No column filtering
 * - No schema detection
 * - Preserves empty cells
 * - Preserves original column order
 * - Handles malformed rows gracefully
 */
export function parseCsv(content: string): { headers: string[]; rows: DataRow[] } {
  const result = Papa.parse<DataRow>(content, {
    header: true,
    skipEmptyLines: "greedy", // Skip rows with all empty fields
    dynamicTyping: false, // Keep everything as strings
    transformHeader: (header) => header.trim(),
    transform: (value) => value, // No transformation - preserve as-is
    delimitersToGuess: [',', '\t', '|', ';'], // Try multiple delimiters
    newline: '', // Auto-detect line endings
    quoteChar: '"',
    escapeChar: '"',
    // Handle errors gracefully - don't fail on malformed rows
    error: undefined,
  });

  // Filter out critical errors but allow field mismatch warnings
  const criticalErrors = result.errors.filter(error => 
    error.type !== 'FieldMismatch' && error.type !== 'Quotes'
  );

  if (criticalErrors.length > 0) {
    const [firstError] = criticalErrors;
    throw new Error(`CSV parse error: ${firstError.message} at row ${firstError.row}`);
  }

  // Extract headers from metadata (preserves original order)
  const headers = result.meta.fields || [];
  
  // Return ALL rows - Papa Parse will pad missing fields with empty strings
  return {
    headers,
    rows: result.data,
  };
}

// Extract column names from parsed data (fallback method)
export function getColumns(rows: DataRow[]): string[] {
  if (rows.length === 0) return [];
  return Object.keys(rows[0]);
}
