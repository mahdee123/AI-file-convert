import OpenAI from "openai";
import { DataRow, ConversionResult } from "@/types/product";

const SYSTEM_PROMPT = `You are a data cleaning and normalization assistant.
Your task is to convert semi-structured or messy data into a clean, normalized tabular format.

Rules:
- DO NOT assume or enforce any business schema
- DO NOT map columns to specific business meanings
- Preserve ALL original columns and data
- Clean and normalize data values (trim whitespace, fix formatting)
- Convert text that looks like numbers into proper numbers
- Standardize date formats if detected
- Remove completely empty rows
- Keep column names descriptive and clear
- If data is unstructured (like PDF text), intelligently detect patterns and organize into logical columns
- For PDF text data: detect tables, lists, or key-value pairs and structure accordingly
- Handle missing values appropriately (use null or empty string)

Return ONLY a valid JSON object with this exact structure:
{
  "data": [array of row objects with consistent keys],
  "columns": [array of column names in order]
}

Example:
Input: [{" Name ": "john", "Age": "25 "}, {"Name": "jane", "age": "30"}]
Output: {"data": [{"Name": "john", "Age": 25}, {"Name": "jane", "Age": 30}], "columns": ["Name", "Age"]}

For PDF text input:
Input: [{"Text": "Product: Apple Price: $5.00", "Line": 1}, {"Text": "Product: Banana Price: $3.00", "Line": 2}]
Output: {"data": [{"Product": "Apple", "Price": 5.00}, {"Product": "Banana", "Price": 3.00}], "columns": ["Product", "Price"]}`;

function getClient() {
  const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing API key: set GROQ_API_KEY or OPENAI_API_KEY in .env.local.");
  }

  const isGroq = Boolean(process.env.GROQ_API_KEY);
  return new OpenAI({
    apiKey,
    baseURL: isGroq ? "https://api.groq.com/openai/v1" : undefined,
  });
}

export async function aiConvertData(rows: DataRow[]): Promise<ConversionResult> {
  try {
    const client = getClient();

    // Serialize FULL dataset - no row limiting
    const serialized = JSON.stringify(rows);
    
    // Note: For very large datasets, this may exceed API token limits
    // Consider implementing chunking for production use
    const maxTokenSize = 100000; // ~100k characters for safety
    const dataToSend = serialized.length > maxTokenSize 
      ? serialized.slice(0, maxTokenSize) + '...(truncated due to size)'
      : serialized;

    const model = process.env.OPENAI_MODEL || (process.env.GROQ_API_KEY ? "llama-3.3-70b-versatile" : "gpt-4o-mini");

    const completion = await client.chat.completions.create({
      model,
      temperature: 0.1,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Raw data to clean and normalize:\n${dataToSend}\n\nReturn the cleaned data as JSON with "data" and "columns" fields.`,
        },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("AI response was empty.");
  }

  let parsed: unknown;
  try {
    // Try to extract JSON from markdown code blocks if present
    let jsonContent = content;
    const codeBlockMatch = content.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
    if (codeBlockMatch) {
      jsonContent = codeBlockMatch[1];
    }
    parsed = JSON.parse(jsonContent);
  } catch (error) {
    throw new Error("AI response was not valid JSON.");
  }

  // Validate structure
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("AI response was not a JSON object.");
  }

  const result = parsed as any;
  
  if (!Array.isArray(result.data)) {
    throw new Error("AI response missing 'data' array.");
  }

  if (!Array.isArray(result.columns)) {
    throw new Error("AI response missing 'columns' array.");
  }

  return {
    data: result.data,
    columns: result.columns,
  };
  } catch (error: any) {
    // Handle rate limiting gracefully
    if (error?.status === 429 || error?.code === 'rate_limit_exceeded') {
      console.error('⚠️ Rate limit hit, returning data without AI cleaning');
      // Return data as-is without AI processing
      const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
      return {
        data: rows,
        columns: columns,
      };
    }
    throw error;
  }
}
