import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/PublicSite";
import { faqJsonLd, GUIDES, SITE_URL } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: guide.title, description: guide.description, url: `${SITE_URL}/guides/${guide.slug}` },
  };
}

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.heading,
    description: guide.description,
    tool: { "@type": "HowToTool", name: "EasyDocs" },
    step: guide.steps.map((step, index) => ({ "@type": "HowToStep", position: index + 1, name: step.title, text: step.text })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([howTo, faqJsonLd(guide.faqs, `${url}#faq`)]) }} />
      <GuidePage guide={guide} />
    </>
  );
}
