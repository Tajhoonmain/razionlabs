import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/case-studies", "/legal/privacy", "/legal/cookies"].map((p) => ({
    url: new URL(p, site.url).toString(),
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p === "/case-studies" ? 0.6 : 0.2,
  }));
}
