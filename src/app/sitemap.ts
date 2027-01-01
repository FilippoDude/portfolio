import type { MetadataRoute } from "next";
import { models } from "./3d/data";
import { SITE_URL } from "./site";

const pages = ["", "/cv", "/projects", "/projects/simpleclickandup", "/3d", "/cool", "/game"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...models.map((m) => `/3d/${m.slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
