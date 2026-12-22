import type { Metadata } from "next";
import { LandingPage } from "@/components/PublicSite";
import { faqJsonLd, HOME_FAQS, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQS, `${SITE_URL}/#faq`)) }} />
      <LandingPage />
    </>
  );
}
