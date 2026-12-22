# EasyDocs

EasyDocs is a local-first bulk document designer and batch generator. Upload an image, PDF, or Word document as a page background, import a spreadsheet, drag fields onto the preview, then generate a printable PDF for each valid row.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the product overview, or go directly to `http://localhost:3000/app` to create a batch. A sample attendance letter and sample CSV are linked in the upload steps.

## Workflow and formats

- **Templates:** `.png`, `.jpg`, `.pdf`, `.doc`, and `.docx`. Word files are converted locally to PDF pages; every template becomes a static background that can have fields placed on top. PDFs can be flat or scanned because placement is visual; DOC/DOCX conversion may affect layout.
- **Data:** `.csv`, `.xls`, `.xlsx`, and `.xlsm`; older `.xls` workbooks are converted locally before parsing. XLSX workbooks can contain multiple sheets. Text values, quoted CSV values, and text-based leading zeroes are preserved. Dataset files are limited to 25 MB and batches to 500 records.
- **Design:** Add any spreadsheet column to the page preview, drag it to an exact position, and set text size, color, alignment, page, and source column.
- **Per-record output:** printable `.pdf` files with the selected template background and personalized text overlays.
- **Batch output:** ZIP of successful PDFs and a combined PDF in input row order.

Word-to-PDF and legacy XLS-to-XLSX conversion use the LibreOffice WebAssembly runtime through the same-origin `/office-runtime/*` route. The first such conversion requests runtime files (about 75 MB plus 28 MB compressed) from the EasyDocs host and browsers may cache them. PDF overlays and exports are processed in the browser with `pdf-lib`; templates, spreadsheet rows, and generated documents are not sent to an external conversion service. COOP and COEP response headers are enabled because the conversion runtime uses shared memory.

### Fidelity notes

Fields are positioned relative to each page, so they stay aligned when the preview scales. Image dimensions use an explicit 96 pixels-per-inch policy when creating PDF pages. Word documents are flattened to PDF backgrounds before field design; their text does not reflow around added values. LibreOffice may change pagination, fonts, or layout during this conversion. Latin text is drawn with built-in PDF fonts and stays selectable. Hindi and other non-Latin scripts are shaped by the browser (Noto Sans Devanagari is bundled; other scripts use system fonts) and embedded as a 288 dpi image, so that text is not selectable. Line breaks in a cell start a new line, and an optional wrap width on a field wraps long values. Generation reports when a value would cross the page edge. Review the generated preview and print a sample before relying on a template.

## Local data and privacy

EasyDocs does not require an account or product backend. Templates, normalized rows, mappings, batch state, and outputs are stored in IndexedDB in this browser. Batches and templates older than seven days are removed when the app opens. Use **Delete all local data** to clear everything immediately. Browser storage quotas vary by browser and device; keep batches modest and download results before clearing site data.

The converter runtime is served by this application from its installed package. The application does not send files to Google Sheets, Gmail, or a document-conversion service. When deployed on Vercel, the pages load Vercel Web Analytics (cookieless, aggregate page views, plus one `batch_generated` event with a row-count range). No file names, values or documents are included. Enable Web Analytics in the Vercel project to collect it; custom events need a paid plan. Other hosts load no analytics.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The unit tests cover import helpers, template rendering (line breaks, wrapping, overflow) and cleanup. The visual document designer and final PDF placement still need a manual browser check with your own template and spreadsheet; confirm page alignment and text appearance before using PDFs in production.

## Hosting

Run the production build with `npm run build` and `npm start` on a Node.js host that supports Next.js route handlers, custom response headers, streaming, and large same-origin responses. COOP and COEP headers must reach the browser unchanged. The `/office-runtime/*` handler streams the WASM files from the installed converter package: pre-compressed with `Content-Encoding: gzip` on Vercel, decompressed on the fly elsewhere (`next start` drops that header from route handlers). A Content-Security-Policy is set in `next.config.ts`; the LibreOffice runtime needs `'unsafe-eval'` and `'wasm-unsafe-eval'`. Verify hosting response-size and function-duration limits before deploying; serverless platforms may impose limits on the runtime asset route.

## Reference and product boundary

MailMyCertificate at `/Users/akshatthakur22/Desktop/open source/MailMyCertficate` was audited as the reference project. Its certificate generator is not used as a generic document engine, and this EasyDocs implementation does not modify that repository.

## License

EasyDocs is MIT licensed (see `LICENSE`). Word and XLS conversion uses [`@matbee/libreoffice-converter`](https://www.npmjs.com/package/@matbee/libreoffice-converter) and LibreOffice, which are distributed under the MPL-2.0; their source is available from the package and from [LibreOffice](https://www.libreoffice.org/about-us/source-code/). Noto Sans Devanagari is under the SIL Open Font License.
