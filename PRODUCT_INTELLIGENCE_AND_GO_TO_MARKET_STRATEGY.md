# EasyDocs: Product Intelligence & Go-To-Market Strategy

**Prepared:** 22 December 2026
**Scope:** The EasyDocs repository (commit `ba323e8`, branch `main`), the live deployment at `easydocs.akshatt.in`, and web research carried out on 22 December 2026.
**Method:** I read the source code before doing any market research. I did not change any source, config or project file; this report is the only file added.

**Evidence labels used throughout**

| Label | Meaning |
|---|---|
| **[Verified – code]** | Confirmed by reading the repository (file path given) |
| **[Verified – source]** | Confirmed from a cited web source on the research date |
| **[Estimate]** | A calculation from stated inputs |
| **[Assumption]** | A stated input that has not been validated |
| **[Hypothesis]** | Something to test; not established |
| **[Unverified]** | I could not confirm it; treat with caution |

---

## Executive summary

**Bottom line:** EasyDocs is a well-built, privacy-first browser tool in a crowded, low-price category. It has no users, no usage data and no proof that people will pay. The best next step is to **launch it as a free, open-source tool and set clear demand tests**. Selling it as a paid SaaS product is not justified yet.

### The five most important findings

1. **The product works and is more mature than its age suggests, but the marketing promises more than the code does.** The whole flow runs in the browser: upload a template, import a spreadsheet, place fields visually, review records, then generate PDFs, a ZIP or one merged PDF ([src/components/Workbench.tsx](src/components/Workbench.tsx), [src/lib/template.ts](src/lib/template.ts)). Several public claims don't match the code, though. The site says the code is "MIT / open source", but the repository has **no LICENSE file** and the linked LICENSE page returns 404. It advertises "3-minute *inactivity* protection", but the code only starts a 3-minute countdown **after a download** (`Workbench.tsx:240–246`, called at lines 808, 826 and 839). It says rendering uses "Web Workers", but PDFs are rendered one row at a time on the main thread (`Workbench.tsx` `generateBatch`). For a product whose main promise is trust, these gaps are the first thing to fix.

2. **The product is really an overlay stamper, not a document-merge engine, and that decides who it is for.** Each value is drawn as **one line of text** in a built-in Latin font on top of a flattened page. Word files become static backgrounds, and text never reflows ([README.md](README.md), `template.ts:203–219`). That suits **certificates, passes, ID or admit cards, and form-style pages**. It does not suit offer letters, contracts or invoices, which the site currently advertises.

3. **People clearly have this problem, and many tools already solve it, several of them free.** Forum threads about "multiple PDFs from Excel" come up again and again on Adobe and Microsoft community sites. But competitors with free tiers that include bulk generation already exist: Certifier (250 credentials a year), Certopus (250 a year), Document Studio (25 a week), Canva Education (free for eligible K-12 teachers), Word mail merge (built in), and at least two "process locally" Chrome extensions. EasyDocs's real difference is narrow: **no account, no upload, any existing PDF or image used as the background, and open source.**

4. **The paid market that fits EasyDocs is small, and its revenue ceiling in its current form is low.** A bottom-up estimate for India's higher-education event and certificate use case puts realistic year-one revenue in the **tens of thousands of rupees**, not lakhs, even with optimistic conversion rates (see Phase 5). Competitors that charge do so for things EasyDocs doesn't have: **email delivery, verification links or credential wallets, larger volumes, team accounts**.

5. **The biggest blockers before launch are Indian-language support, measurement and hosting.** (a) Hindi and other Indic scripts are rejected (`template.ts:219`), even though India is the natural first market. (b) There is no usage measurement at all, so demand can't be validated. (c) Each first-time Word or XLS conversion downloads about 103 MB of LibreOffice WASM through a Node route on Vercel. On Vercel's Hobby plan, which is for non-commercial use only, that caps scale and rules out charging money on that plan.

**Final decision:** **Launch as an open-source project** (free, MIT-licensed) aimed at Indian college event coordinators and school or training administrators. Use a 90-day validation plan with explicit go/no-go thresholds before building anything paid. Details are in Phase 10.

---

# Phase 1: Product intelligence report

## 1.1 Repository inspection

| Area | Finding | Evidence |
|---|---|---|
| Size and history | 45 tracked files, about 5,650 lines of TypeScript and TSX. 11 commits between 22 and 24 Oct 2026. Some commit messages are informal ("hii", "test..."). | `git log`, `wc -l` |
| Stack | Next.js 16.4.2 (App Router), React 19.2, TypeScript, Tailwind 4, Zustand (installed but unused, see 1.3), Dexie/IndexedDB | [package.json](package.json) |
| Pages | `/` landing, `/app` studio, `/about`, `/privacy`, `/contact`, `/llms.txt`, `robots`, `sitemap` | `src/app/*` |
| Backend | **None.** The only server code is a Node route that streams LibreOffice WASM files ([src/app/office-runtime/[asset]/route.ts](src/app/office-runtime/[asset]/route.ts)) | [Verified – code] |
| Database | IndexedDB tables: `templates`, `batches`, `rows`, `assets`. 7-day retention. | [src/lib/database.ts](src/lib/database.ts) |
| Auth | None (by design) | [Verified – code] |
| Third-party services | None at runtime. No analytics, no external APIs. Google Search Console verification tag in metadata. | [src/app/layout.tsx](src/app/layout.tsx) |
| Document libraries | `pdf-lib` (render and merge), `pdfjs-dist` (preview), `@matbee/libreoffice-converter` (WASM DOC/DOCX→PDF, XLS→XLSX), `exceljs`, `papaparse`, `jszip`, `docxtemplater`/`pizzip` (placeholder engine, **not wired into the UI**) | [src/lib/](src/lib/) |
| Environment variables | Only `NEXT_PUBLIC_SITE_URL` (optional). No secrets. | `layout.tsx`, `sitemap.ts` |
| Security headers | COOP/COEP (needed for WASM shared memory), nosniff, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy. **No Content-Security-Policy.** | [next.config.ts](next.config.ts) |
| Deployment | Live on Vercel (`server: Vercel`, Mumbai edge `bom1`). HTTP 200 on `/` and `/app`, 22 Dec 2026. | `curl` [Verified – source] |
| Tests | 5 Vitest files, 37 test cases: asset matching, cleanup, dataset import, exports, DOCX adapter and PDF rendering. **No UI or end-to-end tests.** I couldn't run them because `node_modules` isn't installed, and installing would have modified the project folder. | [tests/](tests/) |
| Docs | README (accurate and candid about limits). `MAILMYCERTIFICATE_AUDIT.md` links to two specs that are no longer in the repo (`EASYDOCS_TECHNICAL_SPEC.md`, `EASYDOCS_PHASED_CODING_PROMPT.md`). | [README.md](README.md), [MAILMYCERTIFICATE_AUDIT.md](MAILMYCERTIFICATE_AUDIT.md) |
| Public repo | `github.com/Akshatthakur22/EasyDocs`: public, **0 stars, 0 forks, 0 issues, no license detected** (GitHub API, 22 Dec 2026) | `gh repo view` |

## 1.2 What the product does

**Plain-language description:** EasyDocs lets you take a document you already have (a certificate design, a pass, a form, as PDF, Word or image) and a spreadsheet of names or other details. You drag the spreadsheet columns onto the page where the values should appear, and it produces one personalized PDF per row. Everything happens inside your browser, with no account.

**Core problem:** Making dozens or hundreds of near-identical documents that differ only in a few fields (name, roll number, event, date) is slow when done by hand. The usual alternatives each have a catch: Word mail merge is fiddly and only works on Word layouts, Canva Bulk Create needs a paid plan and forces you to rebuild the design in Canva, and certificate SaaS tools need an account and an upload of personal data.

**Who has the problem:** People who periodically produce batches of fixed-layout documents: event and fest coordinators, teachers and school office staff, training providers, HR or L&D teams issuing participation certificates, NGOs and small businesses.

### Reconstructed user journey [Verified – code: `Workbench.tsx` steps 1–5]

1. **Template.** Upload PNG, JPG, PDF, DOC or DOCX. Word files are converted to PDF in the browser by the LibreOffice WASM runtime (`office-engine.ts`). The first conversion downloads roughly 75 MB plus 28 MB of compressed runtime files.
2. **Data.** Import CSV, XLS, XLSX or XLSM, up to 25 MB and **500 rows** (`types.ts:123`). Sheet picker. Duplicate headers are renamed with a warning. Leading zeros are preserved.
3. **Place fields** (`TemplateDesigner.tsx`, about 1,000 lines). Add text or image fields. Drag to position. Set font (Helvetica, Times or Courier), size, colour, alignment, bold, italic and underline. Choose page scope (current, all or selected pages). Image fields have 8-handle resizing, aspect lock, contain/cover/fill, and either a shared image (signature or stamp) or a per-record image matched by filename (`assets.ts`). Undo/redo, zoom, snap and arrow-key nudging are included.
4. **Review.** Per-record validation for missing required values, then edit or exclude rows. Render a real PDF preview of any record.
5. **Generate.** Rows are rendered one after another. Generation can be paused and resumed, failed rows retried, and status is saved per row. Export individual PDFs, a ZIP (named by a chosen column, with a `batch-summary.txt`), or one combined PDF in row order (`exports.ts`). Three minutes after a download, local session data is cleared automatically unless the user cancels.

There is also a **saved template library** (reuse a layout with a new spreadsheet), kept for 7 days.

### Features: implemented vs. claimed

| Feature | Status | Evidence / note |
|---|---|---|
| PDF, image and Word templates as backgrounds | **Implemented** | `template.ts` `renderPositionedTemplate`; Word converted via WASM |
| CSV, XLSX, XLS, XLSM import | **Implemented** | `dataset.ts`, `office-engine.ts` |
| Visual text and image field placement, multi-page scope | **Implemented** | `TemplateDesigner.tsx`, `template.ts` |
| Per-record photos, shared signature or stamp | **Implemented** | `assets.ts` |
| ZIP, merged PDF, individual PDFs | **Implemented** | `exports.ts` |
| Pause, resume, retry; per-row status saved | **Implemented** | `Workbench.tsx` `generateBatch` |
| Correct placement on rotated and cropped PDF pages | **Implemented** | `template.ts:107–115` |
| DOCX `{{placeholder}}` merge with text reflow | **Code exists, not used.** The UI never calls `renderDocxTemplate`. | `template.ts:55`, only tested |
| Hindi or any non-Latin script | **Not available.** Rejected with an error. | `template.ts:219`. The route mentions `NotoSansDevanagari-v2.ttf`, but it isn't in the `ASSETS` map, so it returns 404 (dead code). |
| Multi-line or wrapped text | **Not available** | `template.ts:203` |
| Custom font upload | **Not available** | Only the 3 standard PDF fonts |
| Email delivery | **Not available** | The sibling project MailMyCertificate has Gmail delivery |
| More than 500 rows | **Not available** | `MAX_BATCH_ROWS = 500` |
| Google Sheets import | **Not available** | |
| QR code or verification link | **Not available** | |
| "Web Workers" rendering (site's llms.txt) | **Claim not accurate.** Rendering runs on the main thread. Only the converter and pdf.js preview use workers. | `llms.txt/route.ts:10`, `Workbench.tsx` |
| "3-minute *inactivity* cleanup" (landing page, privacy page, FAQ schema) | **Claim not accurate.** The countdown starts only after a download, not after inactivity. | `Workbench.tsx:240–246`, called at 808/826/839 |
| "MIT / open source" | **Claim not supported.** No LICENSE file; GitHub detects no licence; the linked LICENSE URL returns 404. | Repo, `curl` |
| Analytics or usage metrics | **None** (consistent with the privacy claims) | |

## 1.3 Technical maturity assessment

| Dimension | Rating | Notes |
|---|---|---|
| Feature completeness (for certificates and passes) | **Good** | The core loop is complete, including the edge cases that matter (rotated PDFs, duplicate headers, leading zeros, filename collisions). |
| Feature completeness (letters, contracts, invoices) | **Poor** | No text reflow, one line per field, Latin only. |
| Reliability | **Moderate** | Thorough input validation and errors. Partial unit tests. No end-to-end tests of the designer or placement. The README itself asks for a manual print check. |
| Security | **Good for its design** | No backend, no auth, no stored PII on a server. Strong headers. Missing a CSP. Untrusted files are parsed only on the user's own machine. |
| Privacy | **Strong in architecture, weak in wording** | The no-upload architecture is real. The privacy claims overreach in two places (inactivity, workers). |
| Performance | **Adequate to 500 rows** | Sequential on the main thread; reloads the template PDF and re-embeds fonts for every row. Fine at 500 rows; would need workers and chunking to go higher. |
| Scalability (server) | **Mostly excellent, with one hotspot** | Static app plus about 103 MB of WASM per first-time Word or XLS user, streamed through a Node function. |
| Infrastructure cost | **Near zero if usage is mainly PDF or image**; bandwidth-bound if Word conversion is common | See 5.2 |
| Maintenance complexity | **Low to moderate** | Small codebase. Depends on a niche WASM package (`@matbee/libreoffice-converter` v1.x); losing it would be a single point of failure. Unused dependencies (`zustand`, and `docxtemplater` in the UI path) add weight. |
| Deployment readiness | **Live** | Vercel Hobby is for non-commercial use only ([Vercel fair use](https://vercel.com/docs/limits/fair-use-guidelines)). |
| UX | **Thoughtful** | Five-step wizard, samples, previews, clear errors. Components are very large (Workbench is about 1,200 lines, PublicSite about 1,500) with heavy inline styles. |
| Accessibility | **Partial** | ARIA labels, `aria-current` on steps, keyboard nudging in the designer. Drag-and-drop design is inherently pointer-heavy. No audit done. |
| Technical debt | **Moderate** | Monolithic components, dead code (Devanagari route entry, unused DOCX merge path in the UI), stale doc links, generated `tsconfig.tsbuildinfo` committed to git. |

### Scores

- **Technical readiness: 6.5 / 10.** The core works and handles edge cases. Missing: Indic fonts, text wrapping, end-to-end tests, worker-based rendering, and accurate claims.
- **Commercial readiness: 2.5 / 10.** No licence, no users, no measurement, no payment path, hosting plan not allowed for commercial use, no paid-grade features (email, verification, teams), and positioning that targets uses the engine can't serve well.

### Strengths and weaknesses (product)

**Strengths:** genuinely local and no account; accepts *any* existing PDF or image as a template, so no redesign is needed; per-record photo matching; merged print PDF; recovery after failures; candid README; already deployed with SEO groundwork (`sitemap.ts`, `robots.ts`, `llms.txt`, JSON-LD).

**Weaknesses:** Latin only; one line per field; 500-row cap; no delivery or email; mismatches between claims and code; no licence; heavy Word-conversion download; no telemetry; solo maintainer with a three-day commit history.

---

# Phase 2: Market research

## 2.1 Industry identification

- **Category:** Document generation, the sub-niche of **spreadsheet-to-PDF "mail merge" for fixed-layout documents**. It overlaps heavily with **certificate generation and credentialing**.
- **Segments served today:** education (events, certificates, admit cards), training and L&D, events and NGOs, small-business admin.
- **Adjacent markets:** digital credentials with verification (Certifier, Certopus); Google Workspace and Microsoft Office add-ons; PDF form filling (AcroForm bulk fill); design automation (Canva Bulk Create, Placid, Bannerbear); developer PDF APIs (PDFMonkey, Docupilot).
- **Trends relevant here** [Verified – source]:
  - Independent reports put document generation software at **about US$2.3–4.0 billion**, growing at **about 8.8–9.6% CAGR** ([The Insight Partners](https://www.theinsightpartners.com/reports/document-generation-software-market): US$4.03B in 2025 to US$8.4B in 2034; [Verified Market Research](https://www.verifiedmarketresearch.com/product/document-generation-software-market/): US$3.62B in 2024; [LP Information via MarketResearch.com](https://marketresearch.com/LP-Information-Inc-v4134/Global-Document-Generation-Automation-Software-39754775): US$2.31B in 2023). These figures are dominated by enterprise contract and CRM document automation and **are not EasyDocs's addressable market** (see 2.2).
  - **Privacy regulation in India:** the DPDP Rules 2025 were notified in November 2025, with obligations phased in up to about May 2027 ([Bar & Bench](https://www.barandbench.com/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025), [PIB](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)). Institutions that upload student data to third-party SaaS take on processor-management duties, so "no upload" is a real (if secondary) selling point. This is not legal advice.
  - **Local-first and in-browser tools** are a visible trend. Several small Chrome extensions now market local spreadsheet-to-PDF filling ([Private PDF Bulk Fill](https://chromewebstore.google.com/detail/cknmdchhghmpphgkibokmndajhikmjoj), [PDF Mail Merge](https://chromewebstore.google.com/detail/oilohbffbpbcjdicdfcmpiedbhlghohk)).
- **Demand direction:** **Stable.** This is a long-standing, recurring admin chore (Word mail merge has existed for decades). Growth comes from more online events and digital certificates, not from a new need.

## 2.2 Market size

The headline figures above can't be used for sizing. Below is a **transparent bottom-up estimate** for the first realistic market: **Indian higher education** (event and department certificates). Every input is labelled.

### Inputs

| Input | Value | Type |
|---|---|---|
| Higher-education institutions in India (universities + colleges + standalone) | **58,643** (2021–22, provisional) | [Verified – source: [AISHE 2021-22 / PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=1999713)] |
| Of which colleges | 45,473 | [Verified – source] |
| Active certificate-issuing units per institution (departments, clubs, cells) | 5 | [Assumption] |
| Batches per unit per year | 6 | [Assumption] |
| Share of units that would pay *anything* for a tool | 5% | [Assumption]. Free alternatives are abundant. |
| Plausible annual price for a small unit | ₹1,000 (about US$12) | [Assumption], anchored below Canva Pro India ₹4,000/yr ([Canva India pricing](https://www.canva.com/en_in/pricing/), via search snapshot) and Document Studio Starter US$49.95/yr ([Digital Inspiration](https://digitalinspiration.com/docs/document-studio/pricing)) |

### Estimates

| Level | Definition | Calculation | Result |
|---|---|---|---|
| **TAM (India HE, users)** | All certificate-issuing units | 58,643 × 5 | **about 293,000 units** [Estimate] |
| **TAM (India HE, value if all paid)** | Theoretical ceiling | 293,000 × ₹1,000 | **about ₹29 crore/yr (about US$3.5M)** [Estimate]. A ceiling, not a target. |
| **SAM** | Units whose needs EasyDocs can serve *today* (English or Latin text only, ≤500 rows, no email needed) and that actually look for a tool | about 40% of TAM | **about 117,000 units**; **paying SAM (5%) about 5,900 units, about ₹59 lakh/yr** [Estimate] |
| **SOM (year 1)** | Reachable by a solo founder through organic channels | 1% of SAM as active users; 3% of those pay | **about 1,170 active units; about 35 payers, about ₹35,000/yr** [Estimate] |

**Other geographies:** schools (UDISE+ reports roughly 14.7 lakh schools in 2024–25; [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2161543), [Unverified]: total not confirmed from the table) are a much larger pool. But they need **Hindi and regional-language** support and are harder to reach. Globally, English-speaking teachers and trainers are reachable through SEO, but Canva Education (free Pro features for eligible K-12 teachers, [Canva Education](https://www.canva.com/en_in/education/teachers/)) and Word mail merge dominate there.

**Conclusion:** Even with generous assumptions, the obtainable paid market in year one is **too small to justify building billing**. Reach (free users) is the asset to build first.

## 2.3 Demand validation

| Signal | Evidence | Strength |
|---|---|---|
| Recurring "multiple PDFs from Excel rows" questions | Many threads on [Adobe Community](https://community.adobe.com/t5/acrobat-discussions/create-multiple-pdfs-from-excel-spreadsheet-rows-automatically/m-p/9630691) and [Microsoft Tech Community](https://techcommunity.microsoft.com/discussions/word/ms-word-and-excel-mail-merge-certificates-advanced/4518261) over several years | **Moderate to strong**: the need is real and recurring |
| Non-technical users struggle with Word mail merge | A [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5402603/create-certificates-in-excel-(only-i-e-not-mail-me) poster wants to avoid Word because "team members would struggle" | Moderate (one data point) |
| Indian college events issue e-certificates routinely | IEEE branch fests, HackIndia and others list e-certificates as standard perks ([Internshala](https://internshala.com/competitions/ieee-smart-hackathon-2026/), [IndCareer](https://www.indcareer.com/events/hackindia-2026)) | **Strong** for the existence of the task |
| Students keep building their own generators | Open-source repos from student developer clubs ([DSC ABESEC](https://github.com/Developer-Students-Club-ABESEC/certificate-generator), [Certify-VIT-Hack](https://github.com/Fool-Stack/Certify-VIT-Hack)) | Strong for the need; **negative** for willingness to pay (people build it free) |
| Willingness to pay | Paid tiers exist and survive (Certifier, Certopus, Docupilot, Document Studio). Local-first Chrome extensions report **6 and 15 users** ([Private PDF Bulk Fill](https://chromewebstore.google.com/detail/cknmdchhghmpphgkibokmndajhikmjoj), [PDF Mail Merge](https://chromewebstore.google.com/detail/oilohbffbpbcjdicdfcmpiedbhlghohk)) | **Weak for local-only tools.** Payment flows to tools that *deliver and verify*, not just generate. |
| Search volume | **Not measured.** I had no access to keyword-volume tools. | **Unknown**: must be measured (Search Console is already set up) |
| Reddit discussions | My searches returned no relevant Reddit threads | **Unknown**, not "absent" |

**Main uncertainty:** whether people will **switch** to a new tool (not whether the need exists), and whether the "no upload" promise matters enough to buyers to change their choice.

---

# Phase 3: Target audience and customer discovery

## 3.1–3.2 Segments and ICPs

| Segment | Fit with current product | Willingness to pay | Ease of acquisition | Verdict |
|---|---|---|---|---|
| **A. Indian college event and club coordinators** (students and faculty coordinators of fests, hackathons, workshops) | **High**: certificates on an existing design, Latin names, 50–500 rows | Low (students); low to moderate (departments) | **High**: dense communities, word of mouth, seasonal peaks | **Primary** |
| **B. Training providers, L&D and small HR teams** (workshop certificates, internal training) | High | **Moderate**: already pay for tools | Moderate: LinkedIn, SEO | **Secondary** |
| **C. School office staff and teachers in India** (admit cards, report-card cover pages, certificates) | Medium: **blocked by Hindi and regional scripts** | Low; institution budgets are slow | Low to moderate | **Later**, after Indic fonts |
| **D. Privacy-sensitive organisations** (NGOs, clinics, government-adjacent offices) | High on privacy; needs on-prem or offline use | Moderate | Low: trust and procurement | Opportunistic |
| **E. Developers needing PDF generation** | **Low**: no API or CLI | Moderate | High (GitHub) | **Don't target** as buyers; target as contributors |
| **F. Enterprises** (contracts, CRM documents) | **Very low**: no reflow, no integrations, no audit trail | High | Very low | **Do not target** |

### ICP 1 (primary): Indian college event coordinator
- **Who:** Student or junior-faculty coordinator of a club, department or fest at an English-medium engineering, management or arts college in tier-1 or tier-2 Indian cities.
- **Technical comfort:** Uses Google Sheets, Canva Free and WhatsApp; isn't comfortable with Word mail merge or scripts.
- **Current workflow:** Designs the certificate in Canva, collects names via Google Forms, then either edits names one by one, asks a CS student to write a Python script, or uses a free-tier certificate SaaS.
- **Pain:** Hours of repetitive editing right after an event; misspelled names; deadlines; free-tier caps (250 a year, or 10 a month on Give My Certificate).
- **Frequency:** 2–10 events a year, peaking around fest season.
- **Alternatives:** Canva Bulk Create (paid), Certopus or Certifier free tiers, self-built scripts, Devfolio for hackathons.
- **Willingness to pay:** Very low personally. A department might reimburse ₹500–2,000 a year [Assumption].
- **Acquisition difficulty:** Low. Concentrated in WhatsApp groups, LinkedIn, college developer clubs (GDG on Campus, IEEE branches) and Devfolio or Unstop events.

### ICP 2 (secondary): Small training provider or HR/L&D coordinator
- **Who:** Runs 1–20 workshops a month (coaching institutes, corporate trainers, CSR or NGO programmes) in India and other English-speaking markets.
- **Pain:** Certificates after every batch; the brand template already exists as a PDF; doesn't want to upload trainee data or pay per certificate.
- **Alternatives:** Certifier (from US$49/mo billed annually), Certopus, Word mail merge, Canva Pro.
- **Willingness to pay:** Moderate. Already pays for Canva or Zoom. Price-sensitive per certificate.
- **Will need:** email delivery, more than 500 rows, a saved template library beyond 7 days.

## 3.3 Personas *(all hypotheses, not customer research)*

| | **P1 "Riya", fest coordinator** | **P2 "Mr. Iyer", department faculty coordinator** | **P3 "Sana", freelance corporate trainer** | **P4 "Office clerk at a CBSE school"** |
|---|---|---|---|---|
| Background | 3rd-year B.Tech student, head of a college tech-fest committee | Assistant professor; runs FDPs, seminars and NSS camps | Runs soft-skills workshops for 3–5 clients a month | Admin staff; produces admit cards and certificates |
| Goal | Send 400 participation certificates within 48 hours of the fest | Signed certificates matching the official college letterhead | Branded certificates the same day, with no fuss | Print a class set of admit cards with photos |
| Problems | Canva Bulk Create is paid; free SaaS tiers cap volume; name typos | Must use the college's existing PDF letterhead; worries about student data | Per-certificate SaaS fees add up; clients ask about data handling | **Needs Hindi names**; low tech comfort |
| Current alternative | Manual Canva edits or a friend's Python script | Word mail merge, done by a lab assistant | Certifier free tier, then Word | Manual typing in Word |
| Motivation to use EasyDocs | Free, no signup, fast, uses the existing Canva PDF export | Uses the existing PDF, no upload, signature stamp, merged print PDF | Free, uses her PDF, ZIP named by participant | Photos matched per record, merged print PDF |
| Objections | "Do I need to email them one by one?" | "Will the alignment print correctly?" "Is it allowed?" | "No email delivery or verification link." | **"It can't print Hindi."** |
| Discovery channels | WhatsApp groups, Instagram reels, college developer clubs, Google | Colleagues, Google search, faculty WhatsApp groups | LinkedIn, Google, YouTube | YouTube tutorials in Hindi, colleagues |
| Would they use it? | **Yes, if email delivery is solved or not needed** | **Yes** | Maybe; needs email | **No, until Indic fonts exist** |

## 3.4 Audience prioritisation (1 = low, 5 = high)

| Segment | Problem severity | Size | WTP | Acquisition access | Competitive intensity (5 = low) | Product fit | **Total** |
|---|---|---|---|---|---|---|---|
| A. College coordinators | 4 | 4 | 1 | 5 | 2 | 5 | **21** |
| B. Trainers / L&D | 3 | 3 | 3 | 3 | 2 | 4 | **18** |
| C. Schools (India) | 4 | 5 | 2 | 2 | 3 | 2 | **18** (blocked by Indic support) |
| D. Privacy-sensitive orgs | 3 | 2 | 3 | 1 | 4 | 4 | **17** |
| E. Developers (as buyers) | 2 | 3 | 3 | 4 | 1 | 1 | 14 |
| F. Enterprise | 3 | 5 | 5 | 1 | 1 | 1 | 16 (fit too poor) |

- **Primary:** A (college coordinators): the best reach and fit, the worst payers. Right for an **open-source or free distribution** strategy.
- **Secondary:** B (trainers and L&D): the future paying segment if monetisation is ever validated.
- **Don't target yet:** C until Indic fonts ship; E and F.

---

# Phase 4: Competitor and alternative analysis

*All prices as researched on 22 Dec 2026. Aggregator figures conflict in places; official pages were fetched where possible. "Unknown" means I couldn't verify it.*

## 4.1–4.2 Competitor profiles

### Direct competitors (spreadsheet + template → personalised documents)

| Product | Model and price | Free tier | Strengths | Weaknesses (vs. EasyDocs) | Distribution |
|---|---|---|---|---|---|
| **[Certifier](https://certifier.io/pricing)** | SaaS. Starter **free**. Professional and Advanced paid; the page shows conflicting figures (about US$49–118/mo billed annually for mid tiers; Advanced US$254/mo). Enterprise custom. | **Yes: 250 credentials a year, includes bulk creation from CSV or Excel** | Email delivery, verification pages, badges, analytics | Account and upload required; uses its own designer | SEO (lots of "certificate generator" content), G2/Capterra |
| **[Certopus](https://www.certopus.com/pricing)** (India-origin) | SaaS. Free; Standard about US$17–24/mo (annual, sale price); Professional about US$63–90/mo | **Yes: 250 credentials a year, 2 events; bulk upload via sheets** | Event-oriented, Indian audience, verification | Account and upload; credential limits | Indian college events, G2 |
| **[Give My Certificate](https://givemycertificate.com/pricing)** (India) | SaaS. Free; Basic **US$99/yr**; white label | **10 certificates a month** | Cheap paid tier; INR toggle | Tiny free tier; no clear bulk CSV feature on the pricing page | Product Hunt, Indian colleges |
| **[Document Studio](https://digitalinspiration.com/docs/document-studio/pricing)** (Google Sheets add-on) | Freemium. Starter **US$49.95/yr**; Pro **US$99.95/yr** | **25 rows or documents a week** | Lives in Google Sheets; email, Drive, Forms triggers, integrations; Google security assessment | Requires a Google account and Drive permissions; Google Docs or Slides templates, not arbitrary PDFs | Workspace Marketplace, strong SEO |
| **[Autocrat](https://workspace.google.com/marketplace/app/autocrat/539341275670)** (Sheets add-on) | Free (price "not available" on the listing) | Yes | Popular in schools, free, emails PDFs | Broad permissions (send email as you, run offline); Google Docs templates only; Apps Script quotas | Workspace Marketplace, teacher word of mouth |
| **[Canva Bulk Create](https://www.canva.com/en_in/pricing/)** | Bundled in paid plans. Pro about **₹4,000/yr** in India (search snapshot; the official page returned 403 to my fetch) | Bulk Create appears to be **paid-only**; Canva Education (free Pro features) for eligible K-12 teachers | Designers already use Canva; huge brand | Must design inside Canva; data on Canva servers; paid outside Education | Owns the design workflow |
| **[MailMergic](https://workspace.google.com/marketplace/app/mailmergic_pdf_mail_merge_from_google_sh/441969410831)** | Freemium. Pro about US$39/mo; Enterprise about US$66/mo; Offline app about US$107 ([GetApp](https://www.getapp.com/all-software/a/pdf-mail-merger/), [Unverified] against the official page) | Yes (always-free plan) | PDF template plus email in one run; **offline desktop option** | Account; Google ecosystem | Workspace Marketplace |
| **[Private PDF Bulk Fill](https://chromewebstore.google.com/detail/cknmdchhghmpphgkibokmndajhikmjoj)** (Chrome extension) | Pro **US$5.99/mo** | Partial | **Local processing**, the same pitch as EasyDocs | Fillable forms focus; 6 users listed | Chrome Web Store |
| **[PDF Mail Merge: Fill Forms from Sheets & CSV](https://chromewebstore.google.com/detail/oilohbffbpbcjdicdfcmpiedbhlghohk)** | Appears free on Workspace | Yes | Local export | Needs fillable form fields; 15 users listed | Chrome Web Store, Workspace |

### Indirect competitors and alternatives

| Alternative | Price | Why people use it | Why they'd switch |
|---|---|---|---|
| **Microsoft Word mail merge** ([Microsoft support](https://support.microsoft.com/word/mail-merge-using-an-excel-spreadsheet)) | Included with Office | Already installed; trusted; text reflows | Fiddly setup; Word layouts only; per-record PDF output is awkward |
| **Python or self-built scripts** (e.g. [DSC ABESEC generator](https://github.com/Developer-Students-Club-ABESEC/certificate-generator)) | Free | Developer students build them for their club | Not usable by non-developers; rebuilt every year |
| **[Docupilot](https://docupilot.com/pricing)** | US$29–699/mo, 100–10,000 docs a month; no free plan, 14-day trial | Business documents, integrations, e-sign | Overkill and expensive for certificates |
| **[PDFMonkey](https://pdfmonkey.io/pricing/) / Bannerbear / Placid** | From about €5/mo (PDFMonkey) to US$49+/mo (Bannerbear) | API-driven generation for developers | Not for non-technical users |
| **Event platforms** (e.g. [Devfolio](https://devfolio.co/projects/events-1)) | Varies | Certificates bundled with registration | Only within their own events |
| **Manual editing in Canva Free, PowerPoint or Photoshop** | Free | No learning curve | Too slow beyond about 30 records |

## 4.3 Feature comparison matrix

Legend: ✅ Available · ◐ Partial · ❌ Not available · ? Unknown / not verified

| Feature | **EasyDocs** | Certifier | Certopus | Document Studio | Autocrat | Canva Bulk Create | Word mail merge | Local Chrome extensions |
|---|---|---|---|---|---|---|---|---|
| No account needed | ✅ | ❌ | ❌ | ❌ (Google) | ❌ (Google) | ❌ | ✅ | ◐ (browser) |
| Data never leaves the device | ✅ | ❌ | ❌ | ❌ (Google Drive) | ❌ (Google Drive) | ❌ | ✅ | ✅ (claimed) |
| Use any existing PDF as the template | ✅ | ? | ? | ❌ | ❌ | ◐ (import) | ❌ | ◐ (fillable forms) |
| Word template | ◐ (flattened) | ? | ? | ❌ (Google Docs) | ❌ (Google Docs) | ❌ | ✅ (native, reflows) | ❌ |
| Visual drag placement | ✅ | ✅ | ✅ | ❌ (tags) | ❌ (tags) | ✅ | ❌ (fields) | ? |
| Text reflow and multi-line | ❌ | ? | ? | ✅ | ✅ | ◐ | ✅ | ? |
| Per-record photos | ✅ | ? | ? | ✅ | ✅ | ✅ | ◐ | ? |
| Hindi or Indic scripts | ❌ | ? | ? | ✅ (Google fonts) | ✅ | ✅ | ✅ | ? |
| Merged print PDF | ✅ | ? | ? | ◐ | ❌ | ✅ (multi-page) | ✅ | ? |
| ZIP of individual PDFs | ✅ | ✅ (Professional) | ✅ | ◐ (Drive folder) | ◐ (Drive folder) | ◐ | ❌ | ✅ |
| Email delivery | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ | ◐ (Outlook) | ❌ |
| Verification link / QR | ❌ | ✅ | ✅ | ◐ | ❌ | ❌ | ❌ | ❌ |
| Volume | 500 per batch, unlimited batches | 250/yr free | 250/yr free | 25/week free | Apps Script quotas | Paid | Unlimited | ? |
| Open source | ◐ (public; **no licence yet**) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ? |
| Price for small user | **Free** | Free to US$49+/mo | Free to about US$17+/mo | Free to US$49.95/yr | Free | about ₹4,000/yr (Pro) | Office licence | Free to US$5.99/mo |

## 4.4 Competitive positioning

- **Where EasyDocs is stronger:** no account; no upload; any existing PDF or image is the template (no redesign); unlimited batches at no cost; merged print PDF; per-record photo matching; open source (once licensed).
- **Where it's weaker:** no email delivery; no verification links; no Indic scripts; no reflow; one line per field; 500-row cap; no Google Sheets link; no brand recognition.
- **What competitors do better:** they handle the **whole job** (generate → deliver → verify). EasyDocs handles only step 1.
- **Underserved segments:** (1) people who already have a finished design as a PDF and don't want to rebuild it; (2) privacy-conscious institutions; (3) Indian-language institutions, *if* Indic support ships, because local tools and certificate SaaS rarely highlight correct Devanagari shaping [Hypothesis].
- **Defensibility:** **Weak.** The core technique (pdf-lib overlays) is easy to copy, and a dozen student repos do something similar. Possible moats: open-source community and trust, SEO content, and best-in-class Indic rendering. None are strong alone.

**Note on the current website's comparison table** (`PublicSite.tsx` around lines 597–700): it lists "Canva $12.99+/mo per user" (India Pro is about ₹4,000/yr) and implies certificate SaaS tools have "per-document fees" with no free tier, but Certifier and Certopus both offer free bulk tiers. Comparative claims you can't support are a trust and legal risk. Correct or remove them.

---

# Phase 5: Business model and monetisation

## 5.1 Model evaluation

| Model | Revenue potential | Costs and complexity | Fit | Verdict |
|---|---|---|---|---|
| 1. Completely free (closed) | None | Lowest | Good for reach; misses the open-source trust advantage | Inferior to #2 |
| **2. Open source (MIT) + free hosted version** | Indirect (portfolio, reputation, contributors, sponsors) | Low; needs licence, contribution docs, issue triage | **Matches the privacy and trust pitch; builds reach with the primary segment; costs about ₹0** | **Recommended now** |
| 3. Freemium (hosted) | Low to moderate | Needs accounts or licence keys, which **conflicts with "no account"**; payment handling | Possible later for segment B | Phase 2, only if validated |
| 4. Subscription SaaS | Low in India for this niche | Recurring billing, support, churn; competitors already own "SaaS with delivery" | Weak | **Avoid now** |
| 5. One-time payment | Low | Simple; works offline | Fits local-first ("buy once, runs on your device") | Candidate for a desktop or Pro build later |
| 6. Lifetime licence | Low, one-off | Simple | Same as #5; attractive to Indian buyers who dislike subscriptions [Hypothesis] | Candidate later |
| 7. Usage-based | Low | Metering needs a server, which breaks the no-upload model | Poor | Avoid |
| 8. B2B licensing (institution) | Moderate per deal, slow | Procurement, invoices, GST | Possible for colleges or universities wanting a self-hosted instance | Opportunistic |
| 9. White-label | Low to moderate | Customisation work | Event platforms might embed it | Opportunistic |
| 10. Enterprise | n/a | n/a | Poor product fit | Avoid |
| 11. Paid support or services | Low to moderate | Founder time | "We set up your certificate batch" for institutions; doesn't scale | Opportunistic income only |
| 12. Sponsorships or donations | Very low (₹0 to a few thousand a month) | Very low | Fits open source | Turn on at launch; expect little |

## 5.2 Financial feasibility

### Cost structure [Estimates; verify current vendor prices]

| Cost | Free/OSS phase | If monetised |
|---|---|---|
| Domain | Already owned (subdomain of a personal domain) | Possibly a dedicated domain, about ₹1,000/yr [Assumption] |
| Hosting | Vercel Hobby: free, **non-commercial only**, 100 GB/month Fast Data Transfer ([Vercel](https://vercel.com/docs/limits/fair-use-guidelines)) | Vercel Pro or similar required for commercial use. Pro includes 1 TB, then about US$0.15/GB ([Vercel pricing](https://vercel.com/pricing)). Pro seat price [Unverified]. |
| **WASM bandwidth** | About **103 MB per first-time Word or XLS user** (README). 100 GB ÷ 0.103 GB ≈ **970 uncached first conversions a month** before hitting the Hobby limit [Estimate] | At US$0.15/GB beyond the included quota: ≈ US$0.015 per first-time Word user [Estimate] |
| Mitigation | Move WASM to a zero-egress object store or CDN (e.g. Cloudflare R2), with CORP headers for COEP. Encourage PDF export (no WASM). | Same |
| Third-party APIs | None | Email delivery would add a provider (e.g. the user's own Gmail OAuth, as MailMyCertificate does, which needs a Google verification review) |
| Payment processing | None | Razorpay standard **2% + 18% GST ≈ 2.36%** per domestic transaction ([Razorpay](https://razorpay.com/pricing)) |
| Support and maintenance | About 4–6 hours a week of founder time [Assumption] | About 8–10 hours a week [Assumption] |
| Customer acquisition | Organic only (₹0 cash) | Paid ads are uneconomic at a ₹1,000 price point |

### Revenue scenarios (if a paid "Pro" were launched in month 4, priced at ₹999/yr for individuals and ₹4,999/yr for institutions) [all Estimates from Assumptions]

| | Conservative | Moderate | Optimistic |
|---|---|---|---|
| Monthly active users by month 12 | 300 | 1,500 | 5,000 |
| Paid conversion of active users | 1% | 2% | 3% |
| Payers (mix 80% individual / 20% institution) | 3 | 30 | 150 |
| Annual revenue | ≈ ₹5,400 | ≈ ₹54,000 | ≈ ₹2.7 lakh |
| Less payment fees (2.36%) and Vercel Pro (≈ ₹20,000/yr [Assumption]) | **Negative** | ≈ ₹33,000 | ≈ ₹2.4 lakh |
| Founder hours (≈ 400/yr) → effective hourly rate | < ₹0 | ≈ ₹80/hr | ≈ ₹600/hr |

**Break-even:** About 25 institution licences or about 120 individual licences a year just to cover a commercial hosting plan and fees, before valuing founder time [Estimate]. There is **no evidence today** that EasyDocs can reach this.

## 5.3 Pricing (test only; not established)

Use these figures only in a **fake-door or pre-order test** after demand is shown (see the Phase 10 thresholds):

| Tier | INR | USD | Includes | Upgrade trigger |
|---|---|---|---|---|
| **Free** (always) | ₹0 | $0 | Everything that exists today: 500 rows per batch, all formats, ZIP, merged PDF | n/a |
| **Supporter** | Pay what you want (₹199+) | $3+ | Name in README; no feature lock | Goodwill |
| **Pro (one-time or annual)** [Hypothesis] | ₹999/yr or ₹2,499 lifetime | $12/yr or $29 lifetime | Indic and custom fonts *(only if Free doesn't get them; see note)*, 5,000-row batches, permanent template library, email delivery via own Gmail, QR verification code | >500 rows; needs email; repeated monthly use |
| **Institution / self-host** [Hypothesis] | ₹4,999–14,999/yr | $60–180/yr | Self-hosted Docker build, logo-free, priority support, invoice with GST | Procurement or privacy requirement |

**Reasoning:** individual Pro sits below Canva Pro India (about ₹4,000/yr) and near Document Studio Starter (US$49.95/yr ≈ ₹4,100 [Estimate]), because EasyDocs does less (no delivery or integrations). The institution tier sits below Certopus or Certifier paid annual plans. **Note:** keep Indic fonts **free** if you're pursuing the India school segment; locking language support behind a paywall would damage reputation and adoption.

## Deliverable 5: Recommendation

**Recommended model now:** open source (MIT) plus a free hosted version, with a donation link. **Why the alternatives are less suitable:** subscription and usage pricing conflict with the no-account, no-server design and face entrenched free tiers. Freemium needs accounts or licence keys and has no demand evidence yet. Enterprise has no product fit. **Revisit** in 90 days using the thresholds in Phase 10; the most plausible paid path is a **one-time "Pro" desktop or self-host licence** for training providers and institutions.

---

# Phase 6: Positioning and messaging

## 6.1 Positioning statement

> **For** event coordinators, teachers and trainers **who** already have a certificate or form design and a spreadsheet of names, **EasyDocs** is a free, open-source browser tool **that** turns them into personalised, print-ready PDFs in minutes, **without** creating an account or uploading anyone's personal data. **Unlike** certificate platforms and design tools, it works with the exact PDF you already have, and nothing leaves your computer.

## 6.2 Value proposition and copy

- **One-sentence value proposition:** Put names from your spreadsheet onto your existing certificate or form and download every PDF, with no signup and no upload.
- **Short description (for social bios and listings, ≤160 characters):** Free, open-source bulk PDF maker. Your design + your spreadsheet = one PDF per person. Runs in your browser; no account, no upload.
- **Detailed description:**
  > EasyDocs turns a design you already have (a PDF exported from Canva, a scanned form, a Word file or an image) into hundreds of personalised PDFs. Import a CSV or Excel sheet, drag each column onto the page, check a preview of any record, and generate. Download individual files named after each person, a ZIP, or one merged PDF for the printer. Add a shared signature or a photo per person. Everything runs inside your browser: there's no account and no server receiving your spreadsheet. EasyDocs is free and open source.
- **Headline:** *Your design. Your spreadsheet. Every certificate, done.*
- **Tagline:** *Free bulk PDFs that never leave your computer.*
- **Messaging pillars:**
  1. **Use what you already have.** Any PDF, image or Word file is the template; no redesign.
  2. **Private by design.** No account, no upload; open-source code anyone can check.
  3. **Made for the print run.** Exact placement, photos and signatures, merged print PDF, ZIP named by person.

**Remove or soften:** "offer letters, contracts, invoices" (needs reflow), "Apple-grade" and other superlatives in `llms.txt`, "Web Workers", "inactivity protection" (until it's implemented), unsupported competitor claims, and "MIT" (until a LICENSE file exists).

## 6.3 Credible differentiators (from the code and the competitor research)

1. **No account and no upload** (verified: no backend, `next.config.ts` and the route list). Among the profiled competitors, only Word mail merge and small Chrome extensions share this.
2. **Any existing PDF or image as the background, with correct handling of rotated and cropped pages** (`template.ts:107–115`). Google add-ons need Docs or Slides templates; Canva needs its own editor.
3. **Per-record photo matching by filename or row number** (`assets.ts`), useful for ID cards and admit cards.
4. **Merged print PDF plus ZIP plus individual files in one run** (`exports.ts`).
5. **Open source** (once licensed): auditable privacy, which matters for institutions under DPDP.

## 6.4 Brand

- **Category:** "Free bulk certificate and PDF generator", the term people actually search for. Avoid "document automation platform".
- **Personality:** practical, honest, quietly competent. Like a helpful senior in the college tech club.
- **Communication style:** short, concrete, show-don't-tell (before-and-after GIFs; "400 certificates in 3 minutes" *only once measured*).
- **Trust builders:** licence badge and a GitHub link above the fold; "how it works without a server" explainer; a short privacy page that matches the code exactly; changelog; a real person's name and face (already present).
- **No rebrand needed.** "EasyDocs" is generic and hard to rank for, but renaming costs more than it gains right now. Rank for intent-driven phrases instead ("bulk certificate generator free no login").

---

# Phase 7: Go-to-market strategy

## 7.1 Channel prioritisation

| Channel | Priority | Why |
|---|---|---|
| **Direct outreach to college clubs and fest committees** (GDG on Campus, IEEE branches, NSS, E-cells) | **1** | Primary segment, reachable, seasonal; one coordinator can reach a whole committee |
| **SEO: intent landing pages** ("bulk certificate generator free", "certificate generator from Excel no login", "admit card generator with photo", "Canva PDF to bulk certificates") | **2** | Search is how this need is solved; the site already has sitemap, JSON-LD and Search Console |
| **YouTube (short tutorials, English and Hindi)** | **3** | Teachers and coordinators learn tools from tutorials; a 3-minute demo works as SEO too |
| **GitHub + Hacker News "Show HN"** | **4** | Validates the open-source and local-first angle; brings contributors (Indic fonts, workers). One-off spike. |
| **LinkedIn (founder posts)** | **5** | Reaches faculty, trainers and L&D; the founder already has a profile |
| **Product Hunt** | **6** | One-day spike; low fit with the primary audience. Do it once, after the fixes. |
| **Reddit** (r/Teachers, r/edtech, r/selfhosted, r/opensource) | Selective | Only with genuinely helpful answers; strict self-promotion rules |
| Paid ads, affiliates, app marketplaces | **Don't** | Economics don't work at ₹0 to ₹1,000 a user |

## 7.2 Funnel and metrics

| Stage | Definition | Metric | 90-day target [Hypothesis] |
|---|---|---|---|
| Awareness | Sees a post, video or search result | Search Console impressions | 30,000 cumulative |
| Discovery | Clicks through | Search Console clicks, referrers | 2,500 |
| Visit | Lands on `/` or `/app` | Cookieless page views | 3,000 |
| Trial | Uploads a template | Anonymous "template_loaded" count | 800 |
| **Activation** | **Generates at least 1 batch** | Anonymous "batch_generated" count | **300** |
| Retention | Generates again after 7+ days | Repeat-use estimate (local, anonymous flag) | 20% of activated |
| Conversion | (Later) supporter or Pro interest | Clicks on a "Pro: notify me" fake-door | 3% of activated |
| Referral | Shares or recommends | GitHub stars, "found via a friend" form answers | 150 stars |

**Measurement without breaking the privacy promise:** add **cookieless, aggregate-only** counting of page views and anonymous events that contain no file contents, names or row data (for example self-hosted Plausible, Umami, or Vercel Web Analytics). Then **update the privacy page to say exactly what is counted.** Today the page says there is no tracking, so changing this silently would breach the core promise.

## 7.3 First 10, 100 and 1,000 users

- **First 10 (weeks 1–3):** Personally message 30 coordinators of college clubs and fests you can reach (own college, alumni, LinkedIn, Devfolio or Unstop event organisers). Offer to sit with them on a call while they make their next batch. Watch where they get stuck. Note who asks for email delivery and who needs Hindi.
- **First 100 (weeks 3–8):** Turn those sessions into 3 tutorials (YouTube plus an embedded page): *"Canva design → 300 certificates, free, no login"*, *"Admit cards with photos from Excel"*, *"Signed certificates from your college letterhead PDF"*. Post in college developer-club and faculty WhatsApp or Telegram groups through the first users. Answer existing forum threads (Adobe, Microsoft community) where EasyDocs genuinely solves the asker's problem, and disclose that you built it.
- **First 1,000 (weeks 8–16):** Publish 5–8 SEO landing pages, one per intent. Do a **Show HN** ("Local-first bulk PDF generator, open source") and a Product Hunt launch *after* the licence, claim and Indic fixes. Partner with 2–3 student-club networks (e.g. a GDG chapter lead) to recommend it before fest season. Add a "Made with EasyDocs? Star us on GitHub" prompt after a download.

## 7.4 Launch strategy

| Stage | Activities |
|---|---|
| **Pre-launch (weeks 1–2)** | Fix the Critical items (Phase 8). Add a LICENSE, CONTRIBUTING and an issue template. Record a 90-second demo. Write the "how no-upload works" page. Set up aggregate metrics. |
| **Beta (weeks 3–6)** | 10–30 hand-held users. Feedback form after download ("What were you making? What's missing?"). Weekly fixes. |
| **Public launch (weeks 7–8)** | Show HN, LinkedIn post, Product Hunt, Reddit r/opensource and r/selfhosted. Coordinate with the first fest-season users. |
| **Post-launch (weeks 9–13)** | Publish SEO pages and tutorials. Label "good first issue" items (Indic fonts, worker rendering) to attract contributors. Monthly changelog. Check the Phase 10 thresholds at day 90. |
| **Community** | GitHub Discussions; showcase page of real (permission-granted) use cases; credit contributors. |

---

# Phase 8: Product roadmap and prioritisation

## 8.1 Prioritised backlog

| Priority | Item | Demand evidence | Impact | Effort | Strategic relevance |
|---|---|---|---|---|---|
| **Critical** | Add a LICENSE file (MIT, as claimed) | Required for the OSS claim | High (trust, legal) | XS | Core |
| **Critical** | Make public claims match the code: inactivity → "after download" (or implement real inactivity detection); remove "Web Workers"; fix the competitor table; drop letter, contract and invoice use cases | Trust is the product | High | S | Core |
| **Critical** | Aggregate, cookieless usage counting + updated privacy page | Can't validate without it | High | S | Core |
| **Critical** | Move the WASM runtime to a zero-egress CDN or bucket (with CORP headers), or lazy-load it only for Word or XLS input with a size warning | Hosting limit | High | S–M | Core |
| **High** | Indic script support: embed Noto Sans Devanagari (and later other Noto families) with **correct glyph shaping**. pdf-lib does not shape complex scripts by itself, so test conjuncts carefully, or render text to canvas and embed it as an image. | India schools, personas P2 and P4 | High | M–L | Unlocks segment C |
| **High** | Multi-line or wrapped text in a box | Letters, longer course titles | Medium–High | M | Widens use cases |
| **High** | Email delivery using the user's own Gmail (reuse MailMyCertificate's approach) **or** a guided "download, then mail merge in Gmail" path | Every certificate competitor offers delivery | High | M–L (OAuth verification) | Main reason users stay with SaaS |
| **High** | Playwright end-to-end test: template → fields → generate → check PDF text position | Reliability | Medium | M | Contributor confidence |
| **Medium** | Render in a Web Worker, cache the parsed template and fonts, raise the cap to 2,000+ rows | Trainer and institution volume | Medium | M | Future Pro |
| **Medium** | Google Sheets import (public CSV link, done client-side) | Coordinators use Forms and Sheets | Medium | S | Convenience |
| **Medium** | Custom font upload (TTF) | Brand fidelity | Medium | S–M | Pro candidate |
| **Medium** | Template library export and import (JSON + file) so it outlives 7-day retention | Repeat users | Medium | S | Retention |
| **Low** | QR code or verification link | Competitor parity; needs a server for real verification | Low–Medium | M | Conflicts with local-first |
| **Low** | Wire up the unused DOCX `{{placeholder}}` reflow path | Letters | Medium | M | Speculative |
| **Low** | Desktop wrapper (Tauri) for an offline, sellable build | Possible future monetisation | Unknown | M | Only after validation |
| **Low** | Split the large components; remove unused deps (`zustand`); stop committing `tsconfig.tsbuildinfo`; fix stale doc links | Maintainability | Low | S | Contributor experience |

## 8.2 30/60/90-day roadmap

| | Product development | Marketing and business development |
|---|---|---|
| **Days 1–30** | LICENSE; claim fixes; aggregate metrics; WASM to CDN; CSP header; Playwright smoke test; feedback prompt after download | 10 hand-held users; 90-second demo; "how it works without a server" page; GitHub README polish with GIF; set up Search Console tracking for target phrases |
| **Days 31–60** | Devanagari support (beta); text boxes with wrapping; template export and import; Google Sheets CSV-link import | 3 tutorials (EN + HI); 4 SEO landing pages; Show HN and LinkedIn launch; outreach to 2–3 student-club networks; label "good first issues" |
| **Days 61–90** | Worker-based rendering and higher row cap; email delivery spike (decide Gmail OAuth vs. guided path); "Pro: notify me" fake-door | Product Hunt; 4 more SEO pages; 5 case-study posts from real users (with permission); **day-90 go/no-go review against the thresholds** |

---

# Phase 9: SWOT and risk analysis

## SWOT

| **Strengths** | **Weaknesses** |
|---|---|
| Truly local, no account, no backend: very low running cost and attack surface | No licence; public claims inaccurate in three places |
| Works with any existing PDF or image; handles rotated and cropped pages | Latin only; one line per field; no reflow |
| Photos per record, shared signatures, merged print PDF, ZIP | No delivery, verification or integrations |
| Recovery after failures; careful validation and error messages | 500-row cap; main-thread rendering |
| Already live, SEO groundwork done, founder has a related project (MailMyCertificate) | No users, no telemetry, 0 GitHub stars, solo maintainer |
| | About 103 MB WASM download for Word or XLS; niche WASM dependency |

| **Opportunities** | **Threats** |
|---|---|
| DPDP compliance pressure makes "no upload" relevant to Indian institutions | Free tiers from Certifier, Certopus, Document Studio, Autocrat and Canva Education |
| Indic-script certificates are a likely gap [Hypothesis] | Canva or Google could make bulk features free or easier at any time |
| Student developer clubs as contributors and distributors | Low switching motivation: "good enough" free alternatives |
| SEO for long-tail intent phrases | Anyone can clone it (pdf-lib overlay is simple; many student repos) |
| Self-host or offline licence for privacy-sensitive organisations | Vercel Hobby restrictions; WASM package abandonment; browser storage quotas |

## Risk register

| Type | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| Technical | `@matbee/libreoffice-converter` (v1.x, niche) breaks or is abandoned | Medium | High for Word input | Pin the version; vendor the assets; keep PDF and image flows independent; document "export to PDF first" |
| Technical | Mis-shaped Indic text after adding fonts (pdf-lib has no complex shaping) | High if done naively | High (wrong names on certificates) | Shaping-aware approach; golden-file tests with native speakers |
| Technical | Placement errors in print | Medium | High | End-to-end tests; print-calibration sample; keep preview of real records |
| Technical | Browser memory and storage limits with large images | Medium | Medium | Keep the cap; warn about size; chunking |
| Commercial | No demand to switch | **High** | High | 90-day thresholds; stay low-cost |
| Commercial | Mismatch between claims and code damages trust if noticed | Medium | High | Fix in week 1 |
| Financial | Commercial use on Vercel Hobby violates its terms | Certain if monetised there | Medium | Move to a commercial plan or a static host before charging |
| Legal | Comparative advertising with inaccurate competitor facts | Medium | Medium | Cite sources or remove the table |
| Legal / privacy | Adding analytics or email delivery changes privacy obligations (DPDP; Google OAuth restricted-scope review for `gmail.send`) | Medium | Medium | Aggregate-only metrics; precise disclosures; consult a professional before processing personal data on a server. *Not legal advice.* |
| Legal | Licence obligations of bundled LibreOffice WASM (MPL-2.0 / LGPL components) | Low–Medium | Medium | Check the converter package's licence and include required notices with the served runtime [Unverified: package licence not inspected because `node_modules` is absent] |
| Platform | Google or Canva change free-tier terms | Medium | Medium (either direction) | Not controllable; stay focused on the local and open-source niche |
| Acquisition | Seasonal demand (fest season) makes testing noisy | High | Medium | Time outreach to academic calendars; read results over 90 days |

---

# Phase 10: Final strategic recommendation

| # | Question | Answer |
|---|---|---|
| 1 | Commercially viable? | **Not in its current form.** Possibly as a small one-time-licence or self-host product for trainers and institutions *after* email delivery, Indic support and validated usage. Revenue ceiling in the near term: low lakhs of rupees a year at best [Estimate]. |
| 2 | Genuine demand? | **The need: yes** (recurring forum questions, universal e-certificate practice, student-built tools). **Demand for this product: unproven** (0 users, 0 stars, no metrics). **Willingness to pay for local-only generation: weak** (local Chrome extensions show 6–15 users). |
| 3 | Strongest initial audience? | Indian college event and club coordinators (and faculty coordinators). |
| 4 | Geography first? | **India** (English-medium higher education), then English-speaking global users via SEO and open source. Indian schools after Indic support. |
| 5 | Most important competitors? | Certifier and Certopus (free bulk tiers plus delivery), Canva Bulk Create (owns the design step), Document Studio and Autocrat (Google ecosystem), Word mail merge (default). |
| 6 | Strongest differentiation? | "Your existing PDF + your spreadsheet → every PDF, with no account and no upload, open source", plus (if delivered) **correct Indic-script certificates**. |
| 7 | Free, freemium, paid or open source? | **Open source and free now.** |
| 8 | Business model with the most potential? | Later: **one-time Pro or self-host licence** for training providers and institutions. Not subscription SaaS. |
| 9 | Pricing to test? | Fake-door at **₹999/yr or ₹2,499 lifetime (US$12/US$29)** for Pro and **₹4,999–14,999/yr** for institution self-hosting, *only after* the 90-day thresholds are met. |
| 10 | Channels? | Direct outreach to college clubs → SEO intent pages → YouTube tutorials (EN/HI) → Show HN/GitHub → LinkedIn. One-off Product Hunt. No paid ads. |
| 11 | Must fix before launch? | LICENSE; accurate privacy and feature claims; corrected competitor table; aggregate metrics with disclosure; WASM hosting; CSP; end-to-end smoke test. |
| 12 | Avoid? | Building billing or accounts now; promising letters, contracts or invoices; paid ads; enterprise sales; competing on verification or credential wallets; unverified superlatives. |
| 13 | Biggest risks? | No reason for users to switch from free incumbents; trust damage from inaccurate claims; Indic rendering done badly; dependence on one niche WASM package. |
| 14 | Next 30 days? | See the action list below. |

## Final decision: **Launch as an open-source project** (with a 90-day validation gate)

**Why:** The product's only defensible advantages are **trust** (local, no account) and **existing-design fidelity**. Open source makes the trust claim provable, costs nothing to run, and matches the primary segment, which has strong reach but little ability to pay. All paid paths currently have **no evidence of willingness to pay** and would need features (accounts, delivery, servers) that weaken the core promise.

**Go/no-go thresholds at day 90** [Hypotheses, set now so the decision isn't made on gut feel]:

| Signal | Continue investing | Consider a paid Pro or self-host test | Stop or maintain only |
|---|---|---|---|
| Batches generated per month | ≥ 300 | ≥ 1,000 | < 50 |
| Users returning after 7+ days | ≥ 15% | ≥ 25% | < 5% |
| "Pro: notify me" sign-ups | n/a | ≥ 50 | n/a |
| Inbound institution or trainer requests (self-host, >500 rows, email) | ≥ 3 | ≥ 10 | 0 |
| GitHub stars or external contributors | ≥ 100 / ≥ 1 | n/a | < 20 / 0 |

**What evidence is still missing:** search volumes for target keywords; real activation and retention data; any customer interview; the licence terms of the bundled WASM package; current Canva India Bulk Create tier (official page blocked automated fetch).

---

## Prioritised action list (do these in order)

1. **Add an MIT `LICENSE` file** and check that the LibreOffice WASM package's licence notices are included in the served runtime. *(Day 1)*
2. **Correct inaccurate claims** in `PublicSite.tsx`, `layout.tsx` (JSON-LD FAQ and featureList) and `llms.txt/route.ts`: inactivity → "3 minutes after download", remove "Web Workers", remove "MIT" until step 1 is done, remove letter, contract and invoice use cases, and fix or source the competitor table. *(Days 1–3)*
3. **Add cookieless, aggregate-only usage counts** (page views, `template_loaded`, `batch_generated`, row-count bucket) and update `/privacy` to say exactly what is counted. *(Days 3–7)*
4. **Move the WASM runtime off the Vercel function** to a zero-egress bucket or CDN with the right CORP headers; add a CSP header. *(Week 2)*
5. **Recruit and personally onboard 10 college coordinators**; record where they struggle; ask each: *"What would make you use this for every event?"* *(Weeks 1–3)*
6. **Ship Devanagari text support with correct shaping**, tested with native readers, and keep it free. *(Weeks 3–8)*
7. **Decide on delivery:** prototype Gmail delivery (reusing MailMyCertificate's approach) vs. a documented "download, then mail merge" path, based on what the 10 users say. *(Weeks 4–8)*
8. **Publish 3 tutorials and 4 SEO landing pages** for intent phrases; track them in Search Console. *(Weeks 4–8)*
9. **Launch publicly** (Show HN, LinkedIn, then Product Hunt) only after steps 1–4 are done. *(Weeks 7–9)*
10. **Day-90 review** against the go/no-go table. Only then decide whether to test a paid Pro or self-host licence. *(Day 90, about 22 March 2027)*

---

## Sources and references (accessed 22 December 2026)

**Repository evidence:** [README.md](README.md), [package.json](package.json), [next.config.ts](next.config.ts), [src/lib/template.ts](src/lib/template.ts), [src/lib/database.ts](src/lib/database.ts), [src/lib/dataset.ts](src/lib/dataset.ts), [src/lib/exports.ts](src/lib/exports.ts), [src/lib/assets.ts](src/lib/assets.ts), [src/lib/office-engine.ts](src/lib/office-engine.ts), [src/lib/types.ts](src/lib/types.ts), [src/components/Workbench.tsx](src/components/Workbench.tsx), [src/components/TemplateDesigner.tsx](src/components/TemplateDesigner.tsx), [src/components/PublicSite.tsx](src/components/PublicSite.tsx), [src/app/layout.tsx](src/app/layout.tsx), [src/app/llms.txt/route.ts](src/app/llms.txt/route.ts), [src/app/office-runtime/[asset]/route.ts](src/app/office-runtime/[asset]/route.ts), [tests/](tests/), [MAILMYCERTIFICATE_AUDIT.md](MAILMYCERTIFICATE_AUDIT.md); GitHub API (`gh repo view`); live site HTTP checks.

**Market size and regulation**
- The Insight Partners, Document Generation Software Market: https://www.theinsightpartners.com/reports/document-generation-software-market
- Verified Market Research, Document Generation Software Market: https://www.verifiedmarketresearch.com/product/document-generation-software-market/
- LP Information (via MarketResearch.com): https://marketresearch.com/LP-Information-Inc-v4134/Global-Document-Generation-Automation-Software-39754775
- PIB, AISHE 2021–22: https://pib.gov.in/PressReleasePage.aspx?PRID=1999713
- PIB, UDISE+ 2024–25: https://pib.gov.in/PressReleasePage.aspx?PRID=2161543
- PIB, DPDP Rules 2025 document: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf
- Bar & Bench, DPDP Rules 2025: https://www.barandbench.com/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025

**Competitors and pricing**
- Certifier pricing: https://certifier.io/pricing
- Certopus pricing: https://www.certopus.com/pricing
- Give My Certificate pricing: https://givemycertificate.com/pricing
- Document Studio pricing: https://digitalinspiration.com/docs/document-studio/pricing
- Autocrat (Workspace Marketplace): https://workspace.google.com/marketplace/app/autocrat/539341275670
- MailMergic (Workspace Marketplace): https://workspace.google.com/marketplace/app/mailmergic_pdf_mail_merge_from_google_sh/441969410831 ; GetApp listing: https://www.getapp.com/all-software/a/pdf-mail-merger/
- Canva India pricing: https://www.canva.com/en_in/pricing/ (search snapshot; direct fetch returned 403)
- Canva Education for teachers: https://www.canva.com/en_in/education/teachers/
- Docupilot pricing: https://docupilot.com/pricing
- PDFMonkey pricing: https://pdfmonkey.io/pricing/
- Private PDF Bulk Fill (Chrome): https://chromewebstore.google.com/detail/cknmdchhghmpphgkibokmndajhikmjoj
- PDF Mail Merge (Chrome): https://chromewebstore.google.com/detail/oilohbffbpbcjdicdfcmpiedbhlghohk
- Microsoft Word mail merge: https://support.microsoft.com/word/mail-merge-using-an-excel-spreadsheet

**Demand signals**
- Adobe Community thread: https://community.adobe.com/t5/acrobat-discussions/create-multiple-pdfs-from-excel-spreadsheet-rows-automatically/m-p/9630691
- Microsoft Tech Community thread: https://techcommunity.microsoft.com/discussions/word/ms-word-and-excel-mail-merge-certificates-advanced/4518261
- Microsoft Q&A (certificates without mail merge): https://learn.microsoft.com/en-us/answers/questions/5402603/create-certificates-in-excel-(only-i-e-not-mail-me
- IEEE Smart Hackathon 2026 (Internshala): https://internshala.com/competitions/ieee-smart-hackathon-2026/
- HackIndia 2026: https://www.indcareer.com/events/hackindia-2026
- DSC ABESEC certificate generator: https://github.com/Developer-Students-Club-ABESEC/certificate-generator
- Certify-VIT-Hack: https://github.com/Fool-Stack/Certify-VIT-Hack

**Costs and infrastructure**
- Vercel fair use guidelines: https://vercel.com/docs/limits/fair-use-guidelines
- Vercel pricing: https://vercel.com/pricing
- Razorpay pricing: https://razorpay.com/pricing

*Limitations: no keyword-volume data, no customer interviews, Reddit searches returned nothing relevant, some competitor prices come from aggregators that disagree (noted where so), and unit tests weren't run because dependencies aren't installed.*
