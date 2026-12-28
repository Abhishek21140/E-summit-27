import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PAGES: [string, number][] = [
  ["/", 1],
  ["/events", 0.9],
  ["/pass", 0.9],
  ["/speakers", 0.8],
  ["/itinerary", 0.8],
  ["/startup-expo", 0.8],
  ["/milliondollarpitch", 0.8],
  ["/partners", 0.7],
  ["/merch", 0.6],
  ["/initiative", 0.5],
  ["/SJ", 0.6],
  ["/SJ/bangalore", 0.5],
  ["/SJ/delhi", 0.5],
  ["/SJ/mumbai", 0.5],
  ["/contact", 0.6],
  ["/recommendations", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly", priority }));
}
