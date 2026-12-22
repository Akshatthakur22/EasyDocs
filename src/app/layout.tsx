import type { Metadata } from "next";
import "@fontsource/noto-sans-devanagari/devanagari-400.css";
import "@fontsource/noto-sans-devanagari/devanagari-700.css";
import "./globals.css";
import { REPO_URL, SITE_URL } from "@/lib/content";

const description =
  "Put names from an Excel or CSV sheet onto the certificate, pass or form you already have, and download one PDF per person. Free, open source, runs in your browser with no account.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EasyDocs: free bulk certificate and PDF generator from Excel",
    template: "%s | EasyDocs",
  },
  description,
  keywords: [
    "bulk certificate generator",
    "certificate generator from Excel",
    "generate multiple PDFs from Excel",
    "fill PDF from Excel",
    "CSV to PDF certificates",
    "admit card generator with photo",
    "bulk PDF generator free",
    "open source certificate generator",
  ],
  authors: [{ name: "Akshat Thakur", url: "https://akshatt.in" }],
  creator: "Akshat Thakur",
  publisher: "Akshat Thakur",
  applicationName: "EasyDocs",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "EasyDocs",
    title: "EasyDocs: free bulk certificate and PDF generator",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "EasyDocs: free bulk certificate and PDF generator",
    description,
    creator: "@akshatthakur22",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: "Q_4iJe2-dQi-PaSKqqaQZW0Hijwbaid7u-VAEglI0ww" },
};

const person = {
  "@type": "Person",
  "@id": "https://akshatt.in/#person",
  name: "Akshat Thakur",
  url: "https://akshatt.in",
  sameAs: ["https://github.com/Akshatthakur22", "https://www.linkedin.com/in/akshatthakur22/"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "EasyDocs",
      url: SITE_URL,
      description,
      publisher: { "@id": person["@id"] },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: "EasyDocs",
      url: `${SITE_URL}/app`,
      description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any modern web browser",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      license: `${REPO_URL}/blob/main/LICENSE`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      featureList: [
        "Use an existing PDF, PNG, JPG, DOC or DOCX as the page background",
        "Import CSV, XLSX, XLSM and XLS spreadsheets up to 500 rows per batch",
        "Drag spreadsheet columns onto the page and style them",
        "Shared signatures and stamps, or a photo per record matched by file name",
        "Fields on the current page, all pages or selected pages",
        "Line breaks and wrap width for longer text",
        "Hindi (Devanagari) text rendered with Noto Sans Devanagari",
        "Download single PDFs, a ZIP named by a column, or one merged PDF",
        "Processed and stored in the browser; nothing is uploaded",
      ],
      author: { "@id": person["@id"] },
    },
    person,
  ],
};

// Vercel Web Analytics: cookieless page views, served from this domain. See /privacy.
const analyticsQueue = "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {process.env.VERCEL && (
          <>
            <script dangerouslySetInnerHTML={{ __html: analyticsQueue }} />
            <script defer src="/_vercel/insights/script.js" />
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
