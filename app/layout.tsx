import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "AI CSV → POS Converter",
  description: "Upload CSV, transform to POS-ready products, preview, and download.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950/70">
          {children}
        </div>
      </body>
    </html>
  );
}
