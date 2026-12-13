import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const pages = ["/", "/services", "/solutions", "/projects", "/case-studies", "/how-we-deliver", "/legal/privacy", "/legal/cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: new URL(p, site.url).toString(),
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.startsWith("/legal") ? 0.2 : 0.7,
  }));
}
