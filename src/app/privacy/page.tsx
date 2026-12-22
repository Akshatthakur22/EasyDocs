import type { Metadata } from "next";
import { PrivacyPage } from "@/components/PublicSite";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What EasyDocs does with your files: processed and stored only in your browser, removed after seven days or three minutes after download, with anonymous page counts and no cookies.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function Page() {
  return <PrivacyPage />;
}
