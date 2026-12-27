import type { Metadata } from "next";

export const SITE_URL = "https://esummit.ecelliitbhu.in";

export function pageMeta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  return {
    title,
    description,
    referrer: "origin-when-cross-origin",
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "E-Cell IIT BHU",
      locale: "en_US",
      type: "website",
      images: [{ url: "/logos/ecell-search-logo-blackbg.jpeg", alt: "E-Summit 27 Logo" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/logos/ecell-search-logo-blackbg.jpeg"] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
