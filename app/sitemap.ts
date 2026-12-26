import type { MetadataRoute } from "next";
import { getAllLab, getAllProjects } from "@/lib/content";
import { siteUrl } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const lastModified = new Date();
  const page = (path: string) => ({ url: `${base}${path}`, lastModified });

  return [
    page(""),
    ...["/projects", "/about", "/resume", "/lab", "/contact"].map(page),
    ...getAllProjects().map((project) => page(`/projects/${project.slug}`)),
    ...getAllLab().map((note) => page(`/lab/${note.slug}`)),
  ];
}
