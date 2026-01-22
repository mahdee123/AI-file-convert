"use client";

import { generateCsv } from "@/lib/generateCsv";
import { DataRow } from "@/types/product";

type Props = {
  data: DataRow[];
  columns: string[];
};

export default function DownloadButton({ data, columns }: Props) {
  const handleDownload = () => {
    if (!data.length) return;
    const csv = generateCsv(data, columns);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "converted_data.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={!data.length}
      className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
    >
      Download CSV
    </button>
  );
}
