"use client";

import { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import DownloadButton from "@/components/DownloadButton";
import { DataRow } from "@/types/product";
import Link from "next/link";

export default function PreviewPage() {
  const [data, setData] = useState<DataRow[]>([]);
  const [columns, setColumns] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("convertedData");
    if (!stored) return;
    try {
      const parsed = JSON.parse(stored);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setData(parsed.data || []);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setColumns(parsed.columns || []);
    } catch (error) {
      console.error("Failed to parse stored data", error);
    }
  }, []);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Preview</p>
          <h1 className="text-3xl font-bold text-white">Converted Data Sheet</h1>
          <p className="text-slate-400">Review the cleaned and normalized data. Download once satisfied.</p>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-brand hover:text-brand"
        >
          Back to upload
        </Link>
      </header>

      <div className="flex items-center justify-end">
        <DownloadButton data={data} columns={columns} />
      </div>

      <DataTable data={data} columns={columns} />

      {!data.length ? (
        <p className="text-sm text-slate-400">
          No converted data found. Go back to the uploader, convert a file, then return here to preview.
        </p>
      ) : null}
    </main>
  );
}
