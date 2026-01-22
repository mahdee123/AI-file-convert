# AI CSV → POS Conversion Platform

Upload supplier CSVs, convert them to a POS-ready product sheet with AI, preview the cleaned data, and download as CSV.

## Tech
- Next.js (App Router, TypeScript)
- Tailwind CSS
- OpenAI API for transformation
- PapaParse for CSV parsing/generation

## Quickstart
1. Install deps: `npm install`
2. Set env: create `.env.local` with `OPENAI_API_KEY=your-key`
3. Run dev server: `npm run dev`
4. Open http://localhost:3000, upload a CSV, preview, and download.

## Flow
- Upload CSV → `/api/convert` parses → sends JSON to OpenAI prompt → returns normalized POS products.
- Data is stored in-memory/localStorage only (no DB).
- Download generates `pos_products_converted.csv` via PapaParse.

## Notes
- MVP supports a single conversion type.
- If AI omits SKU, one is generated.
- Selling price defaults to cost * 1.3 when missing.

## Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run start` – start production server
- `npm run lint` – lint code
