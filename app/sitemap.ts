import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yohannes-merga.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(), // build time; the page is fully static
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
