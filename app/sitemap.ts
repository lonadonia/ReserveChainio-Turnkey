import type { MetadataRoute } from "next";

import { PUBLIC_PAGE_DEFINITIONS } from "@/lib/content/pages";
import { passports, registryRecords } from "@/lib/data/canonical";
import { canonicalUrl } from "@/lib/seo";

const LAST_REVIEWED = new Date("2026-07-29T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = PUBLIC_PAGE_DEFINITIONS.filter(
    (page) => page.index && !page.route.includes("["),
  ).map((page) => ({
    url: canonicalUrl(page.route),
    lastModified: LAST_REVIEWED,
    changeFrequency:
      page.route === "/" ? ("weekly" as const) : ("monthly" as const),
    priority:
      page.route === "/"
        ? 1
        : page.kind === "asset" || page.kind === "platform"
          ? 0.8
          : 0.6,
  }));

  const assetRoutes = registryRecords.map((record) => ({
    url: canonicalUrl(`/registry/assets/${record.assetId}`),
    lastModified: LAST_REVIEWED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const passportRoutes = passports.map((passport) => ({
    url: canonicalUrl(`/passports/${passport.passportId}`),
    lastModified: LAST_REVIEWED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...assetRoutes, ...passportRoutes];
}
