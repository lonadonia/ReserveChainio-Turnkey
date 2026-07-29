import type { Metadata } from "next";

import {
  PAGE_DEFINITIONS,
  PAGE_IMAGE_LIBRARY,
  getPageDefinition,
  type PageDefinition,
} from "./content/pages";

export const SITE_NAME = "ReserveChain";
export const SITE_HOSTNAME = "reservechain.io";
export const DEFAULT_SITE_URL = "https://reservechain.io";
export const DEFAULT_OG_IMAGE =
  "/images/generated/home/reservechain-home-industrial-rwa-hero-wide.webp";
export const DEFAULT_SEO_DESCRIPTION =
  "ReserveChain is developing evidence-first infrastructure for physical industrial assets, controlled records, Digital Asset Passports and future RWA workflows.";

const normalizeBaseUrl = (value: string): string => {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, "");
};

export const getSiteUrl = (): string =>
  normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL);

const normalizePath = (path: string): string => {
  if (!path || path === "/") return "/";
  const withoutOrigin = path.replace(/^https?:\/\/[^/]+/i, "");
  const withLeadingSlash = withoutOrigin.startsWith("/")
    ? withoutOrigin
    : `/${withoutOrigin}`;
  return withLeadingSlash.replace(/\/{2,}/g, "/").replace(/\/+$/, "") || "/";
};

export const canonicalUrl = (
  path: string,
  baseUrl: string = getSiteUrl(),
): string => new URL(normalizePath(path), `${normalizeBaseUrl(baseUrl)}/`).toString();

export type SeoOptions = Readonly<{
  title?: string;
  description?: string;
  image?: string;
  index?: boolean;
  canonicalPath?: string;
  page?: PageDefinition;
}>;

export const buildMetadata = (
  route: string,
  options: SeoOptions = {},
): Metadata => {
  const page = options.page ?? getPageDefinition(route);
  const title = options.title ?? page?.title ?? SITE_NAME;
  const description =
    options.description ?? page?.description ?? DEFAULT_SEO_DESCRIPTION;
  const canonicalPath = options.canonicalPath ?? route;
  const index = options.index ?? page?.index ?? false;
  const image =
    options.image ??
    (page ? PAGE_IMAGE_LIBRARY[page.image].src : DEFAULT_OG_IMAGE);
  const canonical = canonicalUrl(canonicalPath);

  return {
    metadataBase: new URL(getSiteUrl()),
    title,
    description,
    applicationName: SITE_NAME,
    alternates: {
      canonical,
    },
    robots: {
      index,
      follow: index,
      nocache: !index,
      googleBot: {
        index,
        follow: index,
        noimageindex: !index,
        "max-image-preview": index ? "large" : "none",
        "max-snippet": index ? -1 : 0,
        "max-video-preview": index ? -1 : 0,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [
        {
          url: image,
          alt:
            page !== undefined
              ? PAGE_IMAGE_LIBRARY[page.image].alt
              : "ReserveChain institutional industrial-asset infrastructure",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    category: "technology",
  };
};

export const DEFAULT_METADATA: Metadata = buildMetadata("/", {
  page: getPageDefinition("/"),
});

export const INDEXABLE_PUBLIC_ROUTES = PAGE_DEFINITIONS.filter(
  (page) => page.index && !page.route.includes("["),
).map((page) => page.route);

export const DYNAMIC_INDEXABLE_ROUTE_TEMPLATES = PAGE_DEFINITIONS.filter(
  (page) => page.index && page.route.includes("["),
).map((page) => page.route);

export const NOINDEX_ROUTES = PAGE_DEFINITIONS.filter(
  (page) => !page.index,
).map((page) => page.route);

/**
 * Restrained structured data only. It intentionally omits offers, products,
 * financial products, ratings, prices, availability and aggregate statistics.
 */
export const buildWebsiteStructuredData = (
  baseUrl: string = getSiteUrl(),
): readonly Record<string, unknown>[] => [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: canonicalUrl("/", baseUrl),
    logo: canonicalUrl(
      "/images/brand/reservechain-logo-full-transparent.png",
      baseUrl,
    ),
    description: DEFAULT_SEO_DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: canonicalUrl("/", baseUrl),
    description: DEFAULT_SEO_DESCRIPTION,
    inLanguage: "en",
  },
];

export const SEO_CONFIG = {
  siteName: SITE_NAME,
  hostname: SITE_HOSTNAME,
  defaultSiteUrl: DEFAULT_SITE_URL,
  defaultDescription: DEFAULT_SEO_DESCRIPTION,
  defaultImage: DEFAULT_OG_IMAGE,
  prelaunchIndexing: {
    publicApprovedPages: "index",
    portals: "noindex",
    admin: "noindex",
    maintenance: "noindex",
    drafts: "noindex",
  },
} as const;
