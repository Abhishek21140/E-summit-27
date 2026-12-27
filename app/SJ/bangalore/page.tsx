import type { Metadata } from "next";
import SJPage from "../page";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Startup Junction Bangalore | E-Cell IIT BHU",
  description: "Startup Junction 2026 in Bangalore: meet active venture capitalists, pitch and get real feedback. By E-Cell, IIT (BHU) Varanasi.",
  path: "/SJ/bangalore",
});

export default function SJBangalore() {
  return <SJPage city="Bangalore" date="December 12, 2026" />;
}

