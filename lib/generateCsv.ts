import Papa from "papaparse";
import { DataRow } from "@/types/product";

export function generateCsv(data: DataRow[], columns: string[]): string {
  return Papa.unparse(data, {
    columns: columns,
  });
}
