import type { Metadata } from "next";
import Workbench from "@/components/Workbench";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Upload your certificate or form design and an Excel or CSV list, place the columns on the page and download one PDF per row. Free, no account, nothing uploaded.",
  alternates: {
    canonical: "/app",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AppPage() {
  return <Workbench />;
}
