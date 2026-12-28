import type { MetadataRoute } from "next";
import { getInitiatives, getPublishedArticles } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/about",
    "/initiatives",
    "/journal",
    "/journal/submit",
    "/team",
    "/get-involved",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const [articles, initiatives] = await Promise.all([
    getPublishedArticles(),
    getInitiatives(),
  ]);

  const articleRoutes = articles.map((a) => ({
    url: `${baseUrl}/journal/${a.slug}`,
    lastModified: a.updatedAt,
  }));

  const initiativeRoutes = initiatives.map((i) => ({
    url: `${baseUrl}/initiatives/${i.slug}`,
    lastModified: i.updatedAt,
  }));

  return [...staticRoutes, ...initiativeRoutes, ...articleRoutes];
}
