import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { STORIES } from "@/content/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...STORIES.map(({ slug }) => `/projects/${slug}`), "/studio", "/services", "/enquiry"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
