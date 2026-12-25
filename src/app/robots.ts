import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

// "*" also covers the AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
