import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { europeClimateCountries } from "@/content/europeClimateData";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/affiliate-disclosure", "/privacy-policy", "/contact"];
  const articleRoutes = articles.map((article) => `/${article.slug}`);
  const climateRoutes = europeClimateCountries.map((country) => `/climate/${country.id}`);

  return [...staticRoutes, ...articleRoutes, ...climateRoutes].map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/climate/") ? 0.7 : 0.75,
  }));
}
