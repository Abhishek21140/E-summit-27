import type { Metadata } from "next";
import SJPage from "../page";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Startup Junction Delhi | E-Cell IIT BHU",
  description: "Startup Junction 2026 in Delhi: meet active venture capitalists, pitch and get real feedback. By E-Cell, IIT (BHU) Varanasi.",
  path: "/SJ/delhi",
});

export default function SJDelhi() {
  return <SJPage city="Delhi" date="December 5, 2026" />;
}

