import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/post-login"],
    },
    sitemap: "https://esummit.ecelliitbhu.in/sitemap.xml",
  };
}
