"use client";

import { DataRow } from "@/types/product";

type Props = {
  data: DataRow[];
  columns: string[];
};

export default function DataTable({ data, columns }: Props) {
  if (!data.length || !columns.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-sm text-slate-400">
        No data yet. Upload a CSV or PDF to preview the converted sheet.
      </div>
    );
  }

  // Helper to format cell values
  const formatValue = (value: any): string => {
    if (value === null || value === undefined) return "";
    if (typeof value === "number") {
      // Format numbers nicely
      return value.toLocaleString();
    }
    return String(value);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 shadow-lg shadow-black/30">
      <div className="max-h-[460px] overflow-auto">
        <table className="min-w-full text-left text-sm text-slate-200">
          <thead className="sticky top-0 bg-slate-900 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              {columns.map((column, idx) => (
                <th key={`${column}-${idx}`} className="px-4 py-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {data.map((row, rowIdx) => (
              <tr key={`row-${rowIdx}`} className="hover:bg-slate-800/40">
                {columns.map((column, colIdx) => (
                  <td key={`${rowIdx}-${colIdx}`} className="px-4 py-3">
                    <span className={typeof row[column] === "number" ? "text-emerald-300" : ""}>
                      {formatValue(row[column])}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-slate-800 bg-slate-900/80 px-4 py-2 text-xs text-slate-400">
        {data.length} rows × {columns.length} columns
      </div>
    </div>
  );
}
