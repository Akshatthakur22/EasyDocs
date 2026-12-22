import type { Metadata } from "next";
import { ContactPage } from "@/components/PublicSite";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Report a bug, ask for a feature or contact the maintainer of EasyDocs.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Page() {
  return <ContactPage />;
}
