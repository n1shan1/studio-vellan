import type { MetadataRoute } from "next";
import { PROJECT_STORIES } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://studiovellan.example.com";
  const staticRoutes = ["", "/projects", "/studio", "/services", "/enquiry"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    }),
  );

  const storyRoutes = Object.keys(PROJECT_STORIES).map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...storyRoutes];
}
