import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/affiliate-disclosure", "/privacy-policy", "/contact"];
  const articleRoutes = articles.map((article) => `/${article.slug}`);

  return [...staticRoutes, ...articleRoutes].map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.75,
  }));
}
