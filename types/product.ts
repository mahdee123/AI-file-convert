// Generic data row - supports any column structure
export type DataRow = Record<string, string | number | boolean | null>;

// File type support
export type FileType = "csv" | "pdf";

// Response from AI conversion
export interface ConversionResult {
  data: DataRow[];
  columns: string[];
}
