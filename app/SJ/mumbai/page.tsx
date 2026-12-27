import type { Metadata } from "next";
import SJPage from "../page";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Startup Junction Mumbai | E-Cell IIT BHU",
  description: "Startup Junction 2026 in Mumbai: meet active venture capitalists, pitch and get real feedback. By E-Cell, IIT (BHU) Varanasi.",
  path: "/SJ/mumbai",
});

export default function SJMumbai() {
  return <SJPage city="Mumbai" date="December 5, 2026" />;
}

