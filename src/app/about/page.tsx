import type { Metadata } from "next";
import { AboutPage } from "@/components/PublicSite";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why EasyDocs exists and how it builds PDFs from your design and spreadsheet in the browser, without a server. Open source by Akshat Thakur.",
  alternates: {
    canonical: "/about",
  },
};

export default function Page() {
  return <AboutPage />;
}
