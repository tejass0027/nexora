import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/register", priority: 0.9 },
  { path: "/internships", priority: 0.9 },
  { path: "/students", priority: 0.8 },
  { path: "/colleges", priority: 0.8 },
  { path: "/industry-partners", priority: 0.8 },
  { path: "/partner-enquiry", priority: 0.8 },
  { path: "/services", priority: 0.7 },
  { path: "/how-it-works", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return pages.map(({ path, priority }) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
