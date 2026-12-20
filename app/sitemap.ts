import type { MetadataRoute } from "next";
import { site } from "@/lib/config/site";

const paths = [
  "",
  "/platform",
  "/how-it-works",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/get-started",
  "/portal",
  "/workspace",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path || "/"}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
