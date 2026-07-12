import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { techniques } from "@/content/techniques";
import { courses } from "@/content/courses";
import { journalArticles } from "@/content/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    "",
    "/system",
    "/courses",
    "/free-7days",
    "/about",
    "/journal",
    "/stories",
    "/partnership",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const techniquePages = techniques.map((t) => ({
    url: `${baseUrl}/system/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const coursePages = courses.map((c) => ({
    url: `${baseUrl}/courses/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: c.slug === "free-7days" ? 0.9 : 0.7,
  }));

  const journalPages = journalArticles.map((a) => ({
    url: `${baseUrl}/journal/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...techniquePages, ...coursePages, ...journalPages];
}
