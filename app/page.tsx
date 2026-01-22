"use client";

import { useState } from "react";
import UploadForm from "@/components/UploadForm";
import DataTable from "@/components/DataTable";
import DownloadButton from "@/components/DownloadButton";
import { DataRow } from "@/types/product";
import Link from "next/link";

export default function HomePage() {
  const [data, setData] = useState<DataRow[]>([]);
  const [columns, setColumns] = useState<string[]>([]);

  const handleConverted = (newData: DataRow[], newColumns: string[]) => {
    setData(newData);
    setColumns(newColumns);
  };

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-slate-400">AI File Converter</p>
        <h1 className="text-3xl font-bold text-white md:text-4xl">Convert any data into clean tabular format</h1>
        <p className="text-slate-400">
          Upload CSV or PDF files. AI extracts and normalizes all data without enforcing schemas. Preview and download clean sheets.
        </p>
      </header>

      <UploadForm onConverted={handleConverted} />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-100">Preview</p>
            <p className="text-sm text-slate-400">Scroll to inspect the converted data before downloading.</p>
          </div>
          <div className="flex items-center gap-3">
            <DownloadButton data={data} columns={columns} />
            <Link
              href="/preview"
              className="rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-brand hover:text-brand"
            >
              Open preview page
            </Link>
          </div>
        </div>
        <DataTable data={data} columns={columns} />
      </section>
    </main>
  );
}
