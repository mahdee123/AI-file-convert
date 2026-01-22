import { NextResponse } from "next/server";
import { parseCsv } from "@/lib/parseCsv";
import { parsePdf } from "@/lib/parsePdf";
import { aiConvertData } from "@/lib/aiConvert";
import { DataRow, FileType } from "@/types/product";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const fileType = formData.get("fileType") as FileType | null;

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required." }, { status: 400 });
    }

    let parsedRows: DataRow[];
    let headers: string[];
    let detectedType: FileType;

    // Detect file type from extension or form data
    if (fileType) {
      detectedType = fileType;
    } else {
      const fileName = file.name.toLowerCase();
      if (fileName.endsWith(".csv")) {
        detectedType = "csv";
      } else if (fileName.endsWith(".pdf")) {
        detectedType = "pdf";
      } else {
        return NextResponse.json(
          { error: "Unsupported file type. Please upload CSV or PDF." },
          { status: 400 }
        );
      }
    }

    // Parse based on file type - RAW DATA EXTRACTION
    if (detectedType === "csv") {
      const text = await file.text();
      const csvResult = parseCsv(text);
      headers = csvResult.headers;
      parsedRows = csvResult.rows;
    } else if (detectedType === "pdf") {
      const buffer = await file.arrayBuffer();
      parsedRows = await parsePdf(buffer);
      headers = parsedRows.length > 0 ? Object.keys(parsedRows[0]) : [];
    } else {
      return NextResponse.json(
        { error: "Unsupported file type." },
        { status: 400 }
      );
    }

    if (parsedRows.length === 0) {
      return NextResponse.json(
        { error: "File contained no readable data." },
        { status: 400 }
      );
    }

    // Convert using AI
    const result = await aiConvertData(parsedRows);

    return NextResponse.json({
      data: result.data,
      columns: result.columns,
      fileType: detectedType,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to convert file." },
      { status: 500 }
    );
  }
}
