import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { NEW_PRODUCTS } from "@/lib/site";

/** /store is an external redirect to Naver Smart Store, so it stays out of the sitemap. */
const STATIC_PATHS = ["/", "/new", "/about", "/contact", "/faq"] as const;

const LAST_MODIFIED = new Date("2026-12-13T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PATHS.map((path) => ({
      url: absoluteUrl(path),
      lastModified: LAST_MODIFIED,
    })),
    ...NEW_PRODUCTS.map((product) => ({
      url: absoluteUrl(`/new/${product.id}`),
      lastModified: LAST_MODIFIED,
    })),
  ];
}
