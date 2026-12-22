// Shared copy for visible FAQs and their JSON-LD, so the two never drift apart.

export interface Faq {
  question: string;
  answer: string;
}

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://easydocs.akshatt.in";
export const REPO_URL = "https://github.com/Akshatthakur22/EasyDocs";

export const HOME_FAQS: Faq[] = [
  {
    question: "Is EasyDocs free?",
    answer: "Yes. EasyDocs is free and open source under the MIT License. There are no per-document fees, no watermark and no account. Each batch can hold up to 500 spreadsheet rows, and you can run as many batches as you need.",
  },
  {
    question: "Are my templates or spreadsheets uploaded to a server?",
    answer: "No. Templates, spreadsheet rows and generated PDFs are processed and stored in your browser. The site only loads its own code and the Word conversion runtime from the EasyDocs domain. It counts anonymous page views, which never include file contents, names or spreadsheet values.",
  },
  {
    question: "Can I use a certificate or form design I already have?",
    answer: "Yes. Upload a PDF (scanned PDFs work too), a PNG or JPG image, or a Word file. The page becomes a fixed background and your spreadsheet values are placed on top. Word files are converted to PDF in your browser first, which can change fonts or pagination, so check the preview.",
  },
  {
    question: "Can I print names in Hindi or other Indian languages?",
    answer: "Yes. Text in Hindi, Marathi and other scripts is drawn by your browser, which shapes conjuncts correctly, and placed in the PDF as a 288 dpi image, so it prints sharply. Devanagari uses the bundled Noto Sans Devanagari font; other scripts, such as Tamil or Bengali, use the fonts installed on your computer. This text cannot be selected or searched inside the PDF. Latin text stays real PDF text.",
  },
  {
    question: "Does EasyDocs work for letters and contracts?",
    answer: "Partly. EasyDocs places values on top of a fixed page, so text that is already in the template does not move to make room. You can set a wrap width to fit a paragraph inside a box. For documents where body text must reflow around inserted values, Word mail merge is the better tool.",
  },
  {
    question: "How do signatures, stamps and photos work?",
    answer: "Add an image field. Use one shared image, such as a signature or stamp, on every document, or a different photo per record, matched by file name to a spreadsheet column or to the row number. Resize it with the handles or the signature, stamp and photo presets.",
  },
  {
    question: "Can I get one combined PDF for printing?",
    answer: "Yes. After generating you can download one merged PDF in spreadsheet order, a ZIP of separate PDFs named after a column such as the recipient name, or single files.",
  },
  {
    question: "What happens when a row is missing a value?",
    answer: "The review step flags every row that is missing a required value. You can edit the value in place or exclude the row before generating.",
  },
  {
    question: "How long does my data stay in the browser?",
    answer: "Batches and saved templates stay in this browser for up to seven days and are removed the next time you open the studio. Three minutes after you download results, EasyDocs clears that batch automatically unless you cancel the countdown; saved templates are kept. Delete all local data removes everything at once.",
  },
];

export interface Guide {
  slug: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  steps: Array<{ title: string; text: string }>;
  notes: string[];
  faqs: Faq[];
}

export const GUIDES: Guide[] = [
  {
    slug: "bulk-certificate-generator",
    title: "Bulk certificate generator from Excel, free and without login",
    description: "Turn your Canva or PDF certificate design and an Excel or CSV list of names into one PDF certificate per person. Free, open source, runs in your browser.",
    heading: "Make certificates for everyone on your list",
    intro: "You already have the certificate design, usually a PDF exported from Canva or a college letterhead. EasyDocs puts each name, event and date from your spreadsheet onto that exact design and gives you one PDF per participant, plus one merged file for printing.",
    steps: [
      { title: "Export the design as PDF or PNG", text: "In Canva, Word or PowerPoint, remove the sample name and download the certificate as a PDF (or PNG). Keep the empty space where the name goes." },
      { title: "Prepare the list", text: "One header row, such as Name, Event and Date, then one participant per row. Google Forms responses exported as CSV or Excel work as they are." },
      { title: "Place the fields", text: "Open the studio, upload the design and the list, then drag the Name column onto the certificate. Set the font, size, colour and centre alignment so long names stay balanced." },
      { title: "Check and generate", text: "Preview real rows, including the longest name. Generate, then download a ZIP named after each participant or one combined PDF for the printer." },
    ],
    notes: [
      "Up to 500 participants per batch. Split bigger lists into several batches.",
      "Add a signature or college stamp as a shared image field so it appears on every certificate.",
      "Hindi names work. They are drawn with Noto Sans Devanagari at print resolution.",
      "EasyDocs does not email certificates. Send the ZIP files with your usual mail tool.",
    ],
    faqs: [
      { question: "Can I use my Canva certificate design?", answer: "Yes. Download it from Canva as a PDF or PNG without the sample name, then place the name field in EasyDocs. You do not need Canva Pro or Bulk Create." },
      { question: "How many certificates can I make for free?", answer: "Up to 500 per batch, with no limit on the number of batches and no watermark." },
      { question: "Are participant names uploaded anywhere?", answer: "No. The spreadsheet is read and the certificates are generated inside your browser." },
    ],
  },
  {
    slug: "admit-card-generator",
    title: "Admit card and ID card generator with photos from Excel",
    description: "Create admit cards, hall tickets and ID cards with a photo per student from an Excel sheet and your existing card layout. Free and processed in your browser.",
    heading: "Admit cards and ID cards with a photo for every student",
    intro: "Use the admit card or ID card layout your institution already prints. EasyDocs fills in roll numbers, names and exam details from your spreadsheet and matches each student's photo by file name.",
    steps: [
      { title: "Start from your card layout", text: "Use the blank admit card as a PDF or image. Multi-page PDFs work, and a field can repeat on every page." },
      { title: "Name the photos after a column", text: "Save each photo with the student's roll number, for example 2026-114.jpg, and keep a Roll number column in the spreadsheet." },
      { title: "Add text and a photo field", text: "Place the text columns, then add an image field with the Photo (3:4) preset and match it to the Roll number column." },
      { title: "Review and print", text: "The review step lists students without a matching photo. Fix or exclude them, then download one merged PDF to print." },
    ],
    notes: [
      "Photos can be JPG, PNG or WebP.",
      "Make the photo field required if no card should be printed without a photo.",
      "Data stays in the browser, which suits student records on shared office computers.",
    ],
    faqs: [
      { question: "How are photos matched to students?", answer: "By file name. A photo named after the value in a chosen column, such as the roll number, is matched to that row. Files named by row number (1.jpg, 001.jpg) also work." },
      { question: "Can I print several cards on one sheet?", answer: "Not yet. EasyDocs makes one document per row. Use your printer's pages-per-sheet option on the merged PDF." },
    ],
  },
  {
    slug: "fill-pdf-from-excel",
    title: "Fill an existing PDF from Excel or CSV, one PDF per row",
    description: "Generate multiple PDFs from Excel rows using a PDF you already have, including scanned or flat PDFs without form fields. Free, no account, runs in your browser.",
    heading: "Fill the same PDF for every row of a spreadsheet",
    intro: "Most tools need a fillable PDF form. EasyDocs works with any PDF, including scanned and flat ones, because you place each spreadsheet column visually where it belongs on the page.",
    steps: [
      { title: "Upload the PDF", text: "Any PDF works, including scans. Rotated and cropped pages are handled." },
      { title: "Import the spreadsheet", text: "CSV, XLSX, XLSM or older XLS. Text values and leading zeros are kept exactly as written." },
      { title: "Place each column", text: "Drag columns onto the page. Use the X and Y inputs for exact positions in points, and set a wrap width for longer text." },
      { title: "Generate", text: "Get one PDF per row, a ZIP named by any column, or one merged PDF in row order." },
    ],
    notes: [
      "Existing text in the PDF does not move. Values are placed on top of the page.",
      "Line breaks inside a cell become separate lines in the PDF.",
      "Fillable form fields in the PDF are not filled; EasyDocs draws over the page instead.",
    ],
    faqs: [
      { question: "Does the PDF need form fields?", answer: "No. You position values visually, so flat and scanned PDFs work." },
      { question: "Can I fill several pages of the same PDF?", answer: "Yes. Each field can be placed on one page, on all pages or on selected pages." },
    ],
  },
];

export function faqJsonLd(faqs: Faq[], id: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
