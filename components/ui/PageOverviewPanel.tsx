/* eslint-disable @next/next/no-img-element -- Supporting media uses pre-cropped local AVIF assets. */
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Boxes,
  Building2,
  CircleAlert,
  Database,
  FileKey2,
  Fingerprint,
  GitBranch,
  Landmark,
  Layers3,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import type {
  PageDefinition,
  PageImage,
  PageKind,
} from "@/lib/content/pages";

type PageOverviewPanelProps = {
  page: PageDefinition;
  image: PageImage;
};

const ICONS_BY_KIND: Readonly<Partial<Record<PageKind, readonly LucideIcon[]>>> = {
  company: [Landmark, BadgeCheck, GitBranch, FileKey2],
  platform: [Layers3, Database, ShieldCheck, GitBranch],
  asset: [Fingerprint, ScanSearch, FileKey2, LockKeyhole],
  participation: [BadgeCheck, ShieldCheck, FileKey2, CircleAlert],
  market: [ScanSearch, FileKey2, Boxes, Building2],
  enterprise: [Building2, Layers3, GitBranch, ShieldCheck],
  strategy: [Landmark, Layers3, GitBranch, CircleAlert],
  resource: [FileKey2, Database, BadgeCheck, ScanSearch],
  legal: [CircleAlert, ShieldCheck, FileKey2, Landmark],
  support: [ScanSearch, FileKey2, ShieldCheck, BadgeCheck],
  portal: [Database, Fingerprint, LockKeyhole, GitBranch],
  registry: [Database, Fingerprint, ScanSearch, FileKey2],
  passport: [Fingerprint, FileKey2, BadgeCheck, GitBranch],
  internal: [LockKeyhole, Database, GitBranch, ShieldCheck],
  system: [CircleAlert, ShieldCheck, Database, GitBranch],
};

const ROUTE_MEDIA: Readonly<Record<string, string>> = {
  "/about": "/images/generated/home/reservechain-home-industrial-rwa-hero-card.avif",
  "/governance": "/images/generated/platform/asset-verification-chain-of-evidence-illustrative-card.avif",
  "/platform/how-it-works": "/images/generated/platform/asset-verification-chain-of-evidence-illustrative-card.avif",
  "/platform/infrastructure": "/images/generated/enterprise/enterprise-rwa-infrastructure-illustrative-card.avif",
  "/platform/technology": "/images/generated/platform/tokenization-control-architecture-illustrative-card.avif",
  "/platform/security": "/images/generated/platform/digital-asset-passport-interface-demo-illustrative-card.avif",
  "/platform/verification": "/images/generated/platform/laboratory-inspection-materials-analysis-illustrative-card.avif",
  "/platform/custody": "/images/generated/platform/secure-custody-segregated-storage-illustrative-card.avif",
  "/platform/proof-of-reserves": "/images/generated/platform/proof-of-reserves-reconciliation-demo-illustrative-card.avif",
  "/platform/digital-asset-passports": "/images/generated/platform/digital-asset-passport-interface-demo-illustrative-card.avif",
  "/platform/tokenization": "/images/generated/platform/tokenization-control-architecture-illustrative-card.avif",
  "/platform/redemption": "/images/generated/platform/physical-redemption-logistics-workflow-illustrative-card.avif",
  "/portal/redemption": "/images/generated/platform/physical-redemption-logistics-workflow-illustrative-card.avif",
  "/industrial-buyers": "/images/generated/enterprise/industrial-buyer-material-review-illustrative-card.avif",
  "/asset-owners": "/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative-card.avif",
  "/enterprise": "/images/generated/enterprise/technology-licensing-white-label-illustrative-card.avif",
  "/enterprise/tokenization": "/images/generated/platform/tokenization-control-architecture-illustrative-card.avif",
  "/enterprise/licensing": "/images/generated/enterprise/technology-licensing-white-label-illustrative-card.avif",
};

function patternFor(page: PageDefinition): string {
  if (page.kind === "platform" || page.kind === "participation" || page.kind === "portal") {
    return "process";
  }
  if (page.kind === "enterprise" || page.kind === "market" || page.kind === "strategy") {
    return "audience";
  }
  if (page.kind === "resource" || page.kind === "support") return "directory";
  if (page.kind === "asset") return "evidence";
  return "editorial";
}

function supportingMedia(page: PageDefinition, image: PageImage): string {
  const routeMedia = ROUTE_MEDIA[page.route];
  if (routeMedia) return routeMedia;

  if (page.kind === "legal" || page.kind === "resource" || page.kind === "support") {
    return "/images/generated/hero-archetypes/document-governance-hero-card.avif";
  }
  if (page.kind === "participation") {
    return "/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative-card.avif";
  }
  if (page.kind === "asset") {
    return "/images/generated/home/reservechain-home-industrial-rwa-hero-card.avif";
  }

  return image.src.replace("-wide.avif", "-card.avif");
}

export function PageOverviewPanel({ page, image }: PageOverviewPanelProps) {
  const [intro, ...details] = page.sections;
  const icons = ICONS_BY_KIND[page.kind] ?? ICONS_BY_KIND.company!;

  return (
    <section
      className="section page-overview"
      data-pattern={patternFor(page)}
      data-route={page.route}
    >
      <div className="container">
        <div className="page-overview__frame">
          <header className="page-overview__intro" id={intro?.id}>
            <span className="eyebrow">Page purpose</span>
            <h2>{intro?.title ?? page.heroTitle}</h2>
            <p>{intro?.body ?? page.heroSummary}</p>
            {intro?.points && intro.points.length > 0 ? (
              <ul className="page-overview__intro-points">
                {intro.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </header>

          <figure className="page-overview__media">
            <img
              src={supportingMedia(page, image)}
              alt=""
              width="1000"
              height="1250"
              loading="lazy"
            />
            <figcaption>
              Illustrative context only · not operational evidence or an approved record.
            </figcaption>
          </figure>

          <div className="page-overview__cards" data-count={details.length}>
            {details.map((section, index) => {
              const Icon = icons[index % icons.length];
              return (
                <article
                  className="page-overview-card"
                  id={section.id}
                  key={section.id}
                >
                  <div className="page-overview-card__topline">
                    <span className="page-overview-card__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="page-overview-card__index">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{section.title}</h3>
                  <p>{section.body}</p>
                  {section.points && section.points.length > 0 ? (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
