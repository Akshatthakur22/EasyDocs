import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  FileCheck,
  FileSpreadsheet,
  FileText,
  Github,
  HardDrive,
  Languages,
  Layers,
  Linkedin,
  LockKeyhole,
  Mail,
  MousePointer2,
  Printer,
  ShieldCheck,
  Timer,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import { GUIDES, HOME_FAQS, REPO_URL, type Faq, type Guide } from "@/lib/content";

const LINKEDIN = "https://www.linkedin.com/in/akshatthakur22/";
const PORTFOLIO = "https://akshatt.in/";
const EMAIL = "mailto:akshatthakur22@gmail.com";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="public-site">
      <PublicHeader />
      <main className="public-main">{children}</main>
      <PublicFooter />
    </div>
  );
}

function Brand({ className = "brand" }: { className?: string }) {
  return (
    <Link href="/" className={className} aria-label="EasyDocs home">
      <span className="brand-mark">
        <FileText size={18} />
      </span>
      <span className="brand-name">
        easy<span>docs</span>
      </span>
    </Link>
  );
}

const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#compare", label: "Comparison" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
];

function PublicHeader() {
  return (
    <header className="public-header">
      <Brand />
      <nav aria-label="Main navigation" className="public-nav">
        {NAV.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <a href={REPO_URL} target="_blank" rel="noreferrer" className="header-gh-link" aria-label="EasyDocs on GitHub">
          <Github size={16} />
          <span className="gh-label">GitHub</span>
        </a>
        <Link href="/app" className="button public-cta">
          Open the studio <ArrowRight size={14} />
        </Link>
      </div>
      <details className="public-mobile-menu">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation">
          <Link href="/">Home</Link>
          {NAV.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="/contact">Contact</Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="mobile-gh-link">
            <Github size={14} /> GitHub
          </a>
        </nav>
      </details>
    </header>
  );
}

function PublicFooter() {
  return (
    <footer className="public-footer">
      <section className="prefooter-stage" aria-label="Start a batch">
        <div className="prefooter-content">
          <span className="prefooter-eyebrow">No account, no upload</span>
          <h2 className="prefooter-title">Make your next batch in a few minutes</h2>
          <p className="prefooter-desc">
            Bring the design and the spreadsheet. Place each column once, check a real record, then download every PDF.
          </p>
          <div className="prefooter-action">
            <Link href="/app" className="button button-apple-primary button-large">
              Open the studio <ArrowRight size={15} />
            </Link>
            <span className="prefooter-subtext">Free and open source under the MIT License</span>
          </div>
        </div>
      </section>

      <div className="footer-directory-stage">
        <div className="footer-inner">
          <div className="footer-directory-grid">
            <div className="footer-brand-column">
              <Brand className="brand footer-brand" />
              <p className="footer-tagline">
                Puts spreadsheet values onto the certificate, pass or form you already have, and makes one PDF per person in your browser.
              </p>
              <p className="footer-copyright-text">
                &copy; {new Date().getFullYear()} EasyDocs. MIT License.
                <br />
                Built by{" "}
                <a href={PORTFOLIO} target="_blank" rel="noreferrer" className="footer-author-link">Akshat Thakur</a>
              </p>
            </div>

            <div className="footer-nav-columns">
              <nav aria-label="Product">
                <h2>Product</h2>
                <Link href="/app">Studio</Link>
                <Link href="/#how-it-works">How it works</Link>
                <Link href="/#features">Features</Link>
                <Link href="/#compare">Comparison</Link>
                <Link href="/#faq">FAQ</Link>
              </nav>
              <nav aria-label="Guides">
                <h2>Guides</h2>
                <Link href="/guides/bulk-certificate-generator">Certificates from Excel</Link>
                <Link href="/guides/admit-card-generator">Admit cards with photos</Link>
                <Link href="/guides/fill-pdf-from-excel">Fill a PDF from Excel</Link>
              </nav>
              <nav aria-label="Project">
                <h2>Project</h2>
                <Link href="/about">About</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/contact">Contact</Link>
                <a href={REPO_URL} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={12} /></a>
                <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer">MIT License <ArrowUpRight size={12} /></a>
              </nav>
              <nav aria-label="Samples">
                <h2>Samples</h2>
                <a href="/sample-attendance-warning.docx" download>Sample template (.docx)</a>
                <a href="/sample-students.csv" download>Sample data (.csv)</a>
              </nav>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <div className="footer-bottom-copy">For coordinators, teachers and trainers who print in batches</div>
            <div className="footer-bottom-links">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <span aria-hidden="true">&middot;</span>
              <a href="https://github.com/Akshatthakur22" target="_blank" rel="noreferrer">GitHub</a>
              <span aria-hidden="true">&middot;</span>
              <a href={EMAIL}>Email</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq-grid">
      {faqs.map((faq, index) => (
        <details key={faq.question} className="faq-item" open={index === 0}>
          <summary className="faq-question">{faq.question}</summary>
          <div className="faq-answer"><p>{faq.answer}</p></div>
        </details>
      ))}
    </div>
  );
}

function StudioPreview() {
  return (
    <div className="apple-studio-window" aria-label="Preview of the EasyDocs studio placing a name on a certificate">
      <div className="studio-window-bar">
        <div className="studio-window-dots"><i /><i /><i /></div>
        <div className="studio-window-title">certificate.pdf &times; participants.csv</div>
        <div className="studio-window-badge">Saved in this browser</div>
      </div>

      <div className="studio-workflow-bar">
        <div className="studio-step-chip done"><Check size={12} /> Template</div>
        <div className="studio-step-chip done"><Check size={12} /> Data</div>
        <div className="studio-step-chip active"><span>3</span> Place fields</div>
        <div className="studio-step-chip"><span>4</span> Review</div>
        <div className="studio-step-chip"><span>5</span> Generate</div>
      </div>

      <div className="studio-canvas-stage">
        <div className="studio-doc-canvas">
          <div className="doc-canvas-paper">
            <div className="doc-header-kicker">Certificate of participation</div>
            <h3 className="doc-title-line">Tech Fest 2026</h3>
            <p className="doc-body-lead">This certificate is presented to</p>

            <div className="canvas-field-box active-field">
              <span className="field-tag-badge">Name</span>
              <div className="field-sample-text">Ananya Rao</div>
              <span className="field-handle handle-nw" />
              <span className="field-handle handle-ne" />
              <span className="field-handle handle-se" />
              <span className="field-handle handle-sw" />
            </div>

            <p className="doc-body-desc">for taking part in the national hackathon held on 14–15 March 2026.</p>

            <div className="doc-footer-row">
              <div className="canvas-field-box static-field">
                <span className="field-tag-badge">Date</span>
                <div className="field-sample-text-sub">15 March 2026</div>
              </div>
              <div className="canvas-field-box signature-field">
                <span className="field-tag-badge">Signature · 160 × 60 pt</span>
                <div className="field-signature-preview"><em>R. Iyer</em></div>
                <span className="field-handle handle-se" />
              </div>
            </div>
          </div>
        </div>

        <div className="studio-inspector-panel">
          <div className="inspector-head">
            <span className="eyebrow">Field</span>
            <h4>Name</h4>
          </div>
          <div className="inspector-group">
            <label>Type</label>
            <div className="inspector-pill-toggle">
              <span className="active">Text</span>
              <span>Image</span>
            </div>
          </div>
          <div className="inspector-group">
            <label>Font</label>
            <div className="inspector-row">
              <span className="inspector-val">Times · 22 pt · centre</span>
            </div>
          </div>
          <div className="inspector-group">
            <label>Pages</label>
            <div className="inspector-row">
              <span className="inspector-val">Current page</span>
            </div>
          </div>
          <div className="inspector-record-nav">
            <span className="record-label">Preview record</span>
            <div className="record-stepper">
              <span className="record-curr">1 of 248</span>
              <span className="record-name">Ananya Rao</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const COMPARISON: Array<{ label: string; easydocs: string; canva: string; sheets: string; platforms: string }> = [
  {
    label: "Price",
    easydocs: "Free, open source",
    canva: "Paid plans; free for eligible K-12 teachers",
    sheets: "Free quotas; paid plans from about US$50 a year",
    platforms: "Free tiers of about 250 certificates a year",
  },
  {
    label: "Where your list goes",
    easydocs: "Stays in your browser",
    canva: "Canva's servers",
    sheets: "Your Google Drive",
    platforms: "The platform's servers",
  },
  {
    label: "Account",
    easydocs: "None",
    canva: "Canva account",
    sheets: "Google account with Drive access",
    platforms: "Platform account",
  },
  {
    label: "Template",
    easydocs: "Any PDF, image or Word file you have",
    canva: "A design made in Canva",
    sheets: "A Google Docs or Slides file",
    platforms: "The platform's designer",
  },
  {
    label: "Email delivery",
    easydocs: "Not included",
    canva: "Not included",
    sheets: "Included",
    platforms: "Included",
  },
  {
    label: "Verification link",
    easydocs: "Not included",
    canva: "Not included",
    sheets: "Varies by add-on",
    platforms: "Included",
  },
];

export function LandingPage() {
  return (
    <PublicLayout>
      <section className="marketing-hero apple-hero">
        <div className="hero-content">
          <span className="hero-kicker">Free bulk certificate and PDF generator</span>
          <h1 className="hero-headline">
            Every name from your sheet, on the certificate you <span className="field-mark">already have</span>
          </h1>
          <p className="hero-subhead">
            Upload your PDF, image or Word design and an Excel or CSV list. Drag each column onto the page and download one PDF per person, or a single file for the printer.
          </p>
          <div className="hero-actions">
            <Link href="/app" className="button button-apple-primary button-large">
              Open the studio <ArrowRight size={15} />
            </Link>
            <a href="#quickstart" className="button secondary button-apple-secondary button-large">
              <Download size={15} /> Try with sample files
            </a>
          </div>
          <div className="hero-trust-bar">
            <span><LockKeyhole size={14} /> Nothing is uploaded</span>
            <span className="hero-trust-sep" aria-hidden="true">&middot;</span>
            <span><ShieldCheck size={14} /> No account</span>
            <span className="hero-trust-sep" aria-hidden="true">&middot;</span>
            <span><Github size={14} /> MIT licensed</span>
          </div>
        </div>
      </section>

      <section className="marketing-section showcase-section" id="how-it-works" aria-label="How it works">
        <StudioPreview />
      </section>

      <section className="apple-spec-strip" aria-label="Key capabilities">
        <div className="spec-strip-inner">
          <div className="spec-strip-item">
            <div className="spec-strip-icon"><FileCheck size={20} strokeWidth={1.75} /></div>
            <h3>Keeps your design</h3>
            <p>Your PDF, scan or image stays the page. Values are placed on top, so borders, logos and fonts in the design do not change.</p>
          </div>
          <div className="spec-strip-item">
            <div className="spec-strip-icon"><MousePointer2 size={20} strokeWidth={1.75} /></div>
            <h3>Placed where you drag</h3>
            <p>Position each column by hand or by exact points. Add a shared signature or a photo for each person.</p>
          </div>
          <div className="spec-strip-item">
            <div className="spec-strip-icon"><Printer size={20} strokeWidth={1.75} /></div>
            <h3>Ready for the printer</h3>
            <p>One merged PDF in spreadsheet order, a ZIP named after each person, or single files.</p>
          </div>
        </div>
      </section>

      <section className="marketing-section quickstart-section" id="quickstart">
        <div className="section-intro text-center">
          <span className="eyebrow">Try it in a minute</span>
          <h2>Start with the sample files</h2>
          <p>A sample attendance notice and a list of students. Load both in the studio to see a full batch before you use your own files.</p>
        </div>
        <div className="quickstart-grid">
          <div className="quickstart-card">
            <div className="quickstart-card-icon"><FileText size={20} /></div>
            <div className="quickstart-card-body">
              <h3>Sample template</h3>
              <p>Attendance and performance notice, Word document</p>
            </div>
            <a href="/sample-attendance-warning.docx" download className="button secondary quickstart-download">
              <Download size={14} /> Download .docx
            </a>
          </div>
          <div className="quickstart-card">
            <div className="quickstart-card-icon"><FileSpreadsheet size={20} /></div>
            <div className="quickstart-card-body">
              <h3>Sample data</h3>
              <p>Students with names, attendance and dates, CSV</p>
            </div>
            <a href="/sample-students.csv" download className="button secondary quickstart-download">
              <Download size={14} /> Download .csv
            </a>
          </div>
          <div className="quickstart-card quickstart-cta-card">
            <div className="quickstart-card-icon cta-icon"><Workflow size={20} /></div>
            <div className="quickstart-card-body">
              <h3>Open the studio</h3>
              <p>Drop in both files and generate your first batch</p>
            </div>
            <Link href="/app" className="button button-apple-primary quickstart-action">
              Open the studio <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="marketing-section features-section" id="features">
        <div className="section-intro text-center">
          <span className="eyebrow">Features</span>
          <h2>What the studio does</h2>
          <p>Everything below runs in your browser. Nothing here needs an account.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><MousePointer2 size={20} /></div>
            <h3>Signatures, stamps and photos</h3>
            <p>Use one signature or stamp on every document, or match a photo to each person by file name. Resize with handles or presets.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Layers size={20} /></div>
            <h3>Multi-page documents</h3>
            <p>Show a field on one page, on every page, or on the pages you pick.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Languages size={20} /></div>
            <h3>Hindi and other scripts</h3>
            <p>Names in Devanagari and other scripts print with correct conjuncts. Line breaks and a wrap width handle longer text.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><HardDrive size={20} /></div>
            <h3>Nothing uploaded</h3>
            <p>Spreadsheets, templates and PDFs are processed and stored in this browser, then cleared after seven days.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Timer size={20} /></div>
            <h3>Cleared after download</h3>
            <p>Three minutes after you download, the batch is removed from the browser unless you cancel. Useful on shared office computers.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FileCheck size={20} /></div>
            <h3>Checked before generating</h3>
            <p>Rows missing a required value are flagged. Fix or exclude them, and preview any record as the final PDF.</p>
          </div>
        </div>
      </section>

      <section className="marketing-section comparison-section" id="compare">
        <div className="section-intro">
          <span className="eyebrow">Comparison</span>
          <h2>How EasyDocs compares</h2>
          <p>EasyDocs makes the PDFs and stops there. If you need email delivery or verification links, the platforms on the right do more.</p>
        </div>
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th scope="col" className="comp-feature"><span className="sr-only">Compared on</span></th>
                <th scope="col" className="comp-highlight"><strong>EasyDocs</strong></th>
                <th scope="col"><strong>Canva Bulk Create</strong></th>
                <th scope="col"><strong>Google Sheets add-ons</strong><span className="comp-sub">Autocrat, Document Studio</span></th>
                <th scope="col"><strong>Certificate platforms</strong><span className="comp-sub">Certifier, Certopus</span></th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className="comp-highlight">{row.easydocs}</td>
                  <td>{row.canva}</td>
                  <td>{row.sheets}</td>
                  <td>{row.platforms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="comparison-note">Checked against each vendor&apos;s public pages in December 2026. Plans change, so confirm on their pricing pages.</p>
      </section>

      <section className="marketing-section usecase-section-expanded" id="use-cases">
        <div className="section-intro">
          <span className="eyebrow">Use cases</span>
          <h2>Documents with a fixed layout and a few changing details</h2>
          <p>EasyDocs fits any page where the design stays the same and only names, numbers, dates or photos change.</p>
        </div>
        <div className="usecase-cards-grid">
          <div className="usecase-card">
            <div className="usecase-card-header">
              <span className="usecase-badge">Colleges and schools</span>
              <h3>Fests, departments and exam cells</h3>
            </div>
            <ul className="usecase-items">
              <li><Check size={14} /> Participation and merit certificates</li>
              <li><Check size={14} /> Admit cards and hall tickets with photos</li>
              <li><Check size={14} /> Notices with fill-in blanks</li>
            </ul>
          </div>
          <div className="usecase-card">
            <div className="usecase-card-header">
              <span className="usecase-badge">Events and communities</span>
              <h3>Hackathons, conferences and NGOs</h3>
            </div>
            <ul className="usecase-items">
              <li><Check size={14} /> Attendee and speaker badges</li>
              <li><Check size={14} /> Entry passes</li>
              <li><Check size={14} /> Volunteer certificates</li>
            </ul>
          </div>
          <div className="usecase-card">
            <div className="usecase-card-header">
              <span className="usecase-badge">Training and HR</span>
              <h3>Trainers, institutes and small teams</h3>
            </div>
            <ul className="usecase-items">
              <li><Check size={14} /> Course completion certificates</li>
              <li><Check size={14} /> Employee ID cards with photos</li>
              <li><Check size={14} /> Printed forms filled for each person</li>
            </ul>
          </div>
        </div>
        <p className="comparison-note">
          Letters and contracts where body text must move around inserted values are a better fit for Word mail merge.
        </p>
      </section>

      <section className="privacy-band">
        <div className="privacy-icon"><ShieldCheck size={24} /></div>
        <div>
          <span className="eyebrow">Privacy</span>
          <h2>Your list stays on this computer</h2>
          <p>
            The studio reads your spreadsheet, renders each PDF and stores the batch inside the browser. No server receives your files, and the code is open for anyone to check.
          </p>
          <div className="privacy-perks">
            <span><HardDrive size={13} /> Kept for up to seven days</span>
            <span><Timer size={13} /> Cleared three minutes after download</span>
            <span><Github size={13} /> Open source</span>
          </div>
        </div>
        <Link href="/privacy" className="text-link">
          How your data is handled <ArrowRight size={14} />
        </Link>
      </section>

      <section className="marketing-section faq-section" id="faq">
        <div className="section-intro">
          <span className="eyebrow">FAQ</span>
          <h2>Questions people ask</h2>
        </div>
        <FaqList faqs={HOME_FAQS} />
      </section>

      <section className="marketing-section creator-highlight-section">
        <div className="creator-card-expanded">
          <div className="creator-monogram-large" aria-hidden="true">AT</div>
          <div className="creator-details">
            <span className="eyebrow">Who builds it</span>
            <h2>Akshat Thakur</h2>
            <p>
              I build small tools for repetitive office work. Bug reports and pull requests are welcome on GitHub.
            </p>
            <div className="creator-actions">
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="button secondary">
                <Github size={14} /> Source code
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="button secondary">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href={EMAIL} className="button secondary">
                <Mail size={14} /> Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export function GuidePage({ guide }: { guide: Guide }) {
  const others = GUIDES.filter((item) => item.slug !== guide.slug);
  return (
    <PublicLayout>
      <article className="story-page guide-page">
        <header className="story-hero">
          <span className="eyebrow">Guide</span>
          <h1>{guide.heading}</h1>
          <p>{guide.intro}</p>
          <div className="story-actions">
            <Link href="/app" className="button button-large">
              Open the studio <ArrowRight size={16} />
            </Link>
          </div>
        </header>

        <section className="about-workflow" aria-labelledby="guide-steps">
          <div className="about-section-heading">
            <h2 id="guide-steps">Steps</h2>
          </div>
          <ol className="workflow-list">
            {guide.steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="guide-notes" aria-labelledby="guide-notes">
          <h2 id="guide-notes">Good to know</h2>
          <ul>
            {guide.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </section>

        <section className="faq-section" aria-labelledby="guide-faq">
          <h2 id="guide-faq">Questions</h2>
          <FaqList faqs={guide.faqs} />
        </section>

        <nav className="guide-related" aria-label="Other guides">
          <h2>Other guides</h2>
          {others.map((item) => (
            <Link key={item.slug} href={`/guides/${item.slug}`} className="text-link">
              {item.heading} <ArrowRight size={14} />
            </Link>
          ))}
        </nav>
      </article>
    </PublicLayout>
  );
}

export function AboutPage() {
  return (
    <PublicLayout>
      <article className="story-page about-page">
        <header className="story-hero">
          <span className="eyebrow">About</span>
          <h1>A small, private tool for documents made in batches</h1>
          <p>
            Making certificates or passes for a few hundred people usually means typing names one by one, wrestling with Word mail merge, or uploading the list to a paid service. EasyDocs does the repetitive part in your browser instead.
          </p>
          <div className="story-actions">
            <Link href="/app" className="button button-large">
              Open the studio <ArrowRight size={16} />
            </Link>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="button secondary button-large">
              <Github size={15} /> Source code
            </a>
          </div>
        </header>

        <section className="about-workflow" id="about-workflow" aria-labelledby="about-workflow-title">
          <div className="about-section-heading">
            <h2 id="about-workflow-title">Keep the layout, change only the details</h2>
            <p>Start from the PDF, scan, image or Word file you already use. You never redesign it.</p>
          </div>
          <ol className="workflow-list">
            <li>
              <span>01</span>
              <div>
                <strong>Bring your document</strong>
                <p>A PDF, an image, or a Word file converted to PDF inside the browser.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Add your spreadsheet</strong>
                <p>CSV or Excel. Every column becomes a field you can place.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Place, check and download</strong>
                <p>Drag text, signatures and photos onto the page, preview real records, then download single PDFs, a ZIP or one merged PDF.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="about-capabilities" id="privacy" aria-labelledby="about-architecture-title">
          <div className="about-section-heading">
            <h2 id="about-architecture-title">How it works without a server</h2>
          </div>
          <div className="capability-rows">
            <article>
              <span className="capability-icon"><FileCheck size={18} /></span>
              <div>
                <h3>PDFs built with pdf-lib</h3>
                <p>Each record is drawn onto a copy of your page in the browser, one at a time. Latin text stays real PDF text; other scripts are shaped by the browser and placed as high-resolution images.</p>
              </div>
            </article>
            <article>
              <span className="capability-icon"><HardDrive size={18} /></span>
              <div>
                <h3>Saved in IndexedDB</h3>
                <p>The batch, its rows and finished PDFs are saved in the browser&apos;s own storage, so closing the tab does not lose your work. Nothing is sent elsewhere.</p>
              </div>
            </article>
            <article>
              <span className="capability-icon"><FileText size={18} /></span>
              <div>
                <h3>Word conversion in WebAssembly</h3>
                <p>DOC, DOCX and older XLS files are converted by a LibreOffice WebAssembly runtime in a background worker. The runtime is about 100 MB, downloads once from this site and is then cached.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="creator-section" aria-labelledby="creator-title">
          <div className="creator-monogram" aria-hidden="true">AT</div>
          <div className="creator-copy">
            <span className="eyebrow">Built by</span>
            <h2 id="creator-title">Akshat Thakur</h2>
            <p>Software engineer working on local-first web tools. EasyDocs is open source under the MIT License.</p>
            <div className="creator-links">
              <a href={PORTFOLIO} target="_blank" rel="noreferrer">Portfolio <ArrowUpRight size={14} /></a>
              <a href="https://github.com/Akshatthakur22" target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a>
              <a href={EMAIL}><Mail size={14} /> Email</a>
            </div>
          </div>
        </section>
      </article>
    </PublicLayout>
  );
}

export function ContactPage() {
  return (
    <PublicLayout>
      <article className="story-page contact-page-redesign">
        <header className="contact-hero">
          <span className="eyebrow">Contact</span>
          <h1>Questions, bugs and ideas</h1>
          <p>EasyDocs is maintained by Akshat Thakur. GitHub issues are the fastest way to report a problem or ask for a feature.</p>
        </header>

        <section className="contact-guidance" aria-labelledby="contact-guidance-title">
          <div className="contact-guidance-mark"><Github size={20} /></div>
          <div className="contact-guidance-copy">
            <h2 id="contact-guidance-title">Report an issue</h2>
            <p>Describe what you expected and what happened. Please do not attach real spreadsheets or documents with personal data to public issues.</p>
          </div>
          <div className="contact-guidance-note">
            <a href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer" className="button secondary">
              Open GitHub issues <ArrowUpRight size={14} />
            </a>
          </div>
        </section>

        <section className="contact-next" aria-labelledby="contact-next-title">
          <div className="about-section-heading">
            <h2 id="contact-next-title">Other ways to reach me</h2>
          </div>
          <div className="contact-link-list">
            <a href={EMAIL}>
              <span><strong>Email</strong><small>akshatthakur22@gmail.com</small></span>
              <Mail size={17} />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <span><strong>LinkedIn</strong><small>Akshat Thakur</small></span>
              <Linkedin size={17} />
            </a>
            <a href={PORTFOLIO} target="_blank" rel="noreferrer">
              <span><strong>Website</strong><small>akshatt.in</small></span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </article>
    </PublicLayout>
  );
}

export function PrivacyPage() {
  return (
    <PublicLayout>
      <article className="privacy-page">
        <header className="privacy-hero">
          <span className="eyebrow">Privacy</span>
          <h1>Your files stay in your browser</h1>
          <p>EasyDocs has no account system and no document storage on a server. This page lists exactly what happens to your data.</p>
        </header>

        <section className="privacy-summary" aria-labelledby="privacy-summary-title">
          <div className="privacy-summary-icon"><ShieldCheck size={20} /></div>
          <div>
            <h2 id="privacy-summary-title">Nothing you load is uploaded</h2>
            <p>
              Templates, spreadsheets, images and generated PDFs are read and processed by code running in your browser. The Word conversion runtime is downloaded from the EasyDocs domain and runs locally in a background worker.
            </p>
          </div>
          <Link href="/app" className="text-link">
            Open the studio <ArrowRight size={14} />
          </Link>
        </section>

        <section className="privacy-details" id="lifecycle" aria-label="How EasyDocs handles your data">
          <article>
            <span className="privacy-detail-index">01</span>
            <div>
              <h2>Stored in this browser</h2>
              <p>Templates, column mappings, rows and finished PDFs are saved in the browser&apos;s IndexedDB so a closed tab does not lose work. Other websites cannot read it.</p>
            </div>
          </article>
          <article>
            <span className="privacy-detail-index">02</span>
            <div>
              <h2>Removed automatically</h2>
              <p>Batches and saved templates older than seven days are deleted the next time you open the studio. Three minutes after you download results, that batch is deleted unless you cancel the countdown; saved templates are kept.</p>
            </div>
          </article>
          <article>
            <span className="privacy-detail-index">03</span>
            <div>
              <h2>Delete everything at once</h2>
              <p>Use Delete all local data at the bottom of the studio to remove templates, batches and PDFs immediately. Clearing this site&apos;s data in your browser does the same.</p>
            </div>
          </article>
          <article>
            <span className="privacy-detail-index">04</span>
            <div>
              <h2>Anonymous page counts</h2>
              <p>The site uses Vercel Web Analytics to count page views and a &quot;batch generated&quot; event with a rough row count. It sets no cookies and never receives file contents, names or spreadsheet values. There are no ads and no session recording.</p>
            </div>
          </article>
        </section>

        <footer className="privacy-page-end">
          <p>Want to check this yourself? The full source code is public.</p>
          <div>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="text-link">
              Read the source <ArrowUpRight size={14} />
            </a>
            <Link href="/about" className="text-link">
              How it works <ArrowRight size={14} />
            </Link>
          </div>
        </footer>
      </article>
    </PublicLayout>
  );
}
