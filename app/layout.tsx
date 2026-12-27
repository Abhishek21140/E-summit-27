import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/seo";
import { ClientLayout } from "./client-layout";

export const viewport: Viewport = { themeColor: "#020407" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "IIT BHU Varanasi: E-Summit'27",
  description: "E-Summit is a high-energy celebration where innovation, entrepreneurship, and bold idea converge to shape the future, brought to you by the Entrepreneurship cell IIT BHU",
  
  icons: {
    icon: [
      {
        url: "/logos/icon-blackbg.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/logos/icon-whitebg.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
    ],
  },
  
  openGraph: {
    title: "IIT BHU Varanasi: E-Summit'27",
    description: "E-Summit is a high-energy celebration where innovation, entrepreneurship, and bold idea converge to shape the future, brought to you by the Entrepreneurship cell IIT BHU",
    url: "https://esummit.ecelliitbhu.in",
    siteName: "E-Cell IIT BHU",
    images: [
      {
        url: "/logos/ecell-search-logo-blackbg.jpeg", 
        width: 1200,
        height: 630,
        alt: "E-Summit 27 Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
  twitter: {
    card: "summary_large_image",
    title: "IIT BHU Varanasi: E-Summit'27",
    description: "E-Summit is a high-energy celebration where innovation, entrepreneurship, and bold idea converge to shape the future, brought to you by the Entrepreneurship cell IIT BHU",
    images: ["/logos/ecell-search-logo-blackbg.jpeg"], 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClientLayout>{children}</ClientLayout>;
}