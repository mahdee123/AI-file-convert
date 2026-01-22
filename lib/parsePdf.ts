import { DataRow } from "@/types/product";

/**
 * PDF → Extract Text → Send to AI for structuring
 * 
 * Pipeline:
 * 1. Extract ALL text from PDF
 * 2. Return as raw text rows for AI processing
 * 3. AI will structure the text into proper columns
 */
export async function parsePdf(buffer: ArrayBuffer): Promise<DataRow[]> {
  try {
    // Lazy load pdf-parse to avoid initialization issues
    const pdfParse = require("pdf-parse");
    const data = await pdfParse(Buffer.from(buffer));
    
    console.log(`PDF parsed: ${data.numpages} pages, ${data.text?.length || 0} characters`);
    
    // Extract full text content
    const text = data.text;
    const pageCount = data.numpages;
    
    if (!text || text.trim().length === 0) {
      throw new Error("PDF contains no readable text. The PDF may be scanned/image-based. Please use a PDF with selectable text.");
    }
    
    // Split text into lines and create raw data rows
    // AI will handle structuring this into proper columns
    const lines = text.split("\n").filter((line: string) => line.trim());
    
    if (lines.length === 0) {
      throw new Error("PDF contains no readable text");
    }
    
    // Return raw text as single-column data for AI to structure
    // AI is better at detecting patterns and creating proper columns
    const rows: DataRow[] = lines.map((line: string, idx: number) => ({
      "Text": line.trim(),
      "Line": idx + 1,
      "Source": "PDF"
    }));
    
    return rows;
  } catch (error) {
    throw new Error(`PDF parse error: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}

// Extract column names from parsed data
export function getColumns(rows: DataRow[]): string[] {
  if (rows.length === 0) return [];
  return Object.keys(rows[0]);
}
