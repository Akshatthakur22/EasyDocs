import { GUIDES, HOME_FAQS, REPO_URL, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const content = `# EasyDocs

> Free, open-source browser tool that puts spreadsheet values onto an existing document design and produces one PDF per row. Nothing is uploaded.

EasyDocs (${SITE_URL}) is built by Akshat Thakur (https://akshatt.in) and licensed under MIT (${REPO_URL}). It suits certificates, admit cards, ID cards, event passes and form-style pages where the layout is fixed.

## How it works
- Template: PDF (including scanned), PNG, JPG, DOC or DOCX. Word files are converted to PDF in the browser with a LibreOffice WebAssembly runtime served from the EasyDocs domain. The page becomes a fixed background; existing text does not reflow.
- Data: CSV, XLSX, XLSM or XLS, up to 25 MB and 500 rows per batch. Text and leading zeros are kept as written.
- Fields: drag columns onto the page; set font (Helvetica, Times, Courier), size, colour, alignment, page scope (current, all or selected pages) and an optional wrap width. Line breaks in a cell become separate lines.
- Images: one shared signature or stamp, or a photo per row matched by file name to a column or the row number.
- Scripts: Latin text is real PDF text. Hindi and other scripts are shaped by the browser (Noto Sans Devanagari for Devanagari) and placed as 288 dpi images.
- Output: single PDFs, a ZIP named by any column, or one merged PDF in row order.

## Privacy
- Templates, rows and generated PDFs are processed and stored in the browser (IndexedDB). No account, no document upload.
- Data is kept for up to seven days, and a batch is cleared three minutes after its results are downloaded unless the user cancels.
- The site counts anonymous page views with Vercel Web Analytics (cookieless, no file contents).

## Limits
- 500 rows per batch; no email delivery; no verification links or QR codes; no text reflow inside Word templates.

## Guides
${GUIDES.map((guide) => `- [${guide.title}](${SITE_URL}/guides/${guide.slug}): ${guide.description}`).join("\n")}

## FAQ
${HOME_FAQS.map((faq) => `### ${faq.question}\n${faq.answer}`).join("\n\n")}

## Links
- Studio: ${SITE_URL}/app
- Privacy: ${SITE_URL}/privacy
- Source: ${REPO_URL}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
