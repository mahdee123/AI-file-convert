# PDF Upload Troubleshooting Guide

## Issues Fixed

### 1. **Rate Limit Error (429)**
**Error Message:** "429 Rate limit reached for model llama-3.3-70b-versatile"

**Cause:** You've exceeded Groq's free tier daily token limit (100,000 tokens/day)

**Solutions:**
- ✅ **Automatic Fallback:** The app now returns unprocessed data when rate limited
- **Wait:** Rate limits reset daily
- **Upgrade:** Get more tokens at https://console.groq.com/settings/billing
- **Use OpenAI Instead:** Add your OpenAI API key to `.env.local`:
  ```
  OPENAI_API_KEY=sk-your-key-here
  OPENAI_MODEL=gpt-4o-mini
  ```

### 2. **"PDF contains no readable text"**
**Error Message:** "PDF parse error: PDF contains no readable text"

**Cause:** The PDF you're uploading is either:
- Image-based (scanned document without OCR)
- Empty or corrupted
- Not a valid PDF file

**Solutions:**
- ✅ **Use text-based PDFs:** Upload PDFs with selectable/copyable text
- **Convert scanned PDFs:** Use OCR software to convert image PDFs to text PDFs
- **Test with a simple PDF:** Try creating a PDF from a Word document or exporting from your browser

## Testing Your PDF

To check if your PDF has readable text:
1. Open the PDF in a PDF reader
2. Try to select and copy text
3. If you can't select text → It's an image-based PDF and won't work

## Current Status

✅ **pdf-parse v1.1.1** installed and working
✅ **Rate limit fallback** - data will be returned without AI cleaning when rate limited  
✅ **Better error messages** - tells you exactly what's wrong

## How to Test

1. **For CSV files:** Should work perfectly (no AI needed for basic CSV parsing)
2. **For text-based PDFs:** Upload a PDF with selectable text
3. **If you see rate limit errors:** The data will still be extracted, just not AI-cleaned

## Need Help?

- Check the browser console (F12) for detailed error messages
- Check the terminal/server logs for PDF parsing details
- Make sure you're using a text-based PDF, not a scanned image
