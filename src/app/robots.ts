import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/pricing"],
        disallow: ["/dashboard", "/login", "/register"],
      },
    ],
    sitemap: "https://avitomarkettrack.ru/sitemap.xml",
  };
}
