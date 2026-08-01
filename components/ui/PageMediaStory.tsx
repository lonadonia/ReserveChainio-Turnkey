import { SectionHeading } from "./SectionHeading";

import type { PageDefinition, PageKind } from "@/lib/content/pages";

type MediaAsset = Readonly<{
  stem: string;
  title: string;
  alt: string;
  caption: string;
}>;

type MediaAssetKey = keyof typeof MEDIA_ASSETS;

const MEDIA_ASSETS = {
  home: {
    stem: "/images/generated/home/reservechain-home-industrial-rwa-hero",
    title: "Material-led infrastructure",
    alt: "Illustrative copper powder and nickel wire in a controlled industrial setting",
    caption: "A conceptual physical-asset setting; no inventory or facility is represented.",
  },
  copper: {
    stem: "/images/generated/copper/copper-powder-macro-illustrative",
    title: "Copper powder context",
    alt: "Illustrative copper-colored powder sample on a laboratory bench",
    caption: "Material appearance is illustrative and does not establish grade, purity or ownership.",
  },
  copperApplications: {
    stem: "/images/generated/copper/copper-industrial-applications-illustrative",
    title: "Application questions",
    alt: "Illustrative copper-colored powder beside neutral industrial application components",
    caption: "Possible contexts for technical review, not evidence of suitability or end use.",
  },
  nickel: {
    stem: "/images/generated/nickel/nickel-wire-lab-measurement-illustrative",
    title: "Nickel wire context",
    alt: "Illustrative fine metallic wire spool in a precision laboratory setting",
    caption: "Visual scale and material appearance are illustrative, not a measurement record.",
  },
  nickelApplications: {
    stem: "/images/generated/nickel/nickel-industrial-applications-illustrative",
    title: "Precision-use questions",
    alt: "Illustrative fine wire spool beside neutral sensor, mesh and electronic components",
    caption: "Possible contexts for technical review, not evidence of specification or use.",
  },
  verification: {
    stem: "/images/generated/platform/asset-verification-chain-of-evidence-illustrative",
    title: "Evidence workflow",
    alt: "Illustrative controlled material inspection and evidence capture workflow",
    caption: "A proposed evidence sequence; no laboratory or completed review is represented.",
  },
  laboratory: {
    stem: "/images/generated/platform/laboratory-inspection-materials-analysis-illustrative",
    title: "Inspection context",
    alt: "Illustrative materials inspection bench with laboratory equipment",
    caption: "A conceptual inspection environment without test results or provider claims.",
  },
  custody: {
    stem: "/images/generated/platform/secure-custody-segregated-storage-illustrative",
    title: "Segregated custody concept",
    alt: "Illustrative controlled storage corridor with segregated industrial containers",
    caption: "A custody design concept; no provider, location or arrangement is represented.",
  },
  passport: {
    stem: "/images/generated/platform/digital-asset-passport-interface-demo-illustrative",
    title: "Structured asset identity",
    alt: "Illustrative Digital Asset Passport interface beside material samples",
    caption: "A demo interface, not an approved record or live blockchain entry.",
  },
  reserves: {
    stem: "/images/generated/platform/proof-of-reserves-reconciliation-demo-illustrative",
    title: "Reconciliation structure",
    alt: "Illustrative reserve reconciliation interface with neutral data states",
    caption: "A structural demo without reserve values, attestation or coverage claims.",
  },
  tokenization: {
    stem: "/images/generated/platform/tokenization-control-architecture-illustrative",
    title: "Controlled record architecture",
    alt: "Illustrative sequence connecting a physical material to controlled digital records",
    caption: "A proposed control architecture; issuance and transfer remain inactive.",
  },
  redemption: {
    stem: "/images/generated/platform/physical-redemption-logistics-workflow-illustrative",
    title: "Release and logistics concept",
    alt: "Illustrative secured container in a controlled logistics workflow",
    caption: "A future workflow concept; no release, shipment or redemption is available.",
  },
  enterprise: {
    stem: "/images/generated/enterprise/enterprise-rwa-infrastructure-illustrative",
    title: "Enterprise infrastructure",
    alt: "Illustrative modular enterprise asset-data infrastructure",
    caption: "A design concept, not a deployed client system or active service.",
  },
  onboarding: {
    stem: "/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative",
    title: "Asset onboarding review",
    alt: "Illustrative asset sample, controlled container and document review desk",
    caption: "A proposed intake context; no asset or owner has been accepted.",
  },
  buyer: {
    stem: "/images/generated/enterprise/industrial-buyer-material-review-illustrative",
    title: "Industrial requirements review",
    alt: "Illustrative industrial material review desk with unbranded equipment",
    caption: "A requirements context, not evidence of product availability or an order.",
  },
  licensing: {
    stem: "/images/generated/enterprise/technology-licensing-white-label-illustrative",
    title: "Modular technology context",
    alt: "Illustrative configurable enterprise interface across desktop and tablet",
    caption: "A modular interface concept, not a licensed or deployed implementation.",
  },
  document: {
    stem: "/images/generated/hero-archetypes/document-governance-hero",
    title: "Controlled publication",
    alt: "Illustrative unbranded institutional document beside physical-material references",
    caption: "A publication concept, not an approved or downloadable document.",
  },
  security: {
    stem: "/images/generated/editorial/security-access-control-illustrative",
    title: "Access-control layers",
    alt: "Illustrative dark metal shield and hardware security key",
    caption: "A role and access-control concept without a live security state.",
  },
  eligibility: {
    stem: "/images/generated/editorial/eligibility-review-workflow-illustrative",
    title: "Eligibility review",
    alt: "Illustrative blank review checklist, secure document tray and neutral shield marker",
    caption: "A staged review concept; it does not show approval or participant eligibility.",
  },
  jurisdiction: {
    stem: "/images/generated/editorial/jurisdiction-policy-gates-illustrative",
    title: "Jurisdictional policy gates",
    alt: "Illustrative dark globe, neutral access gates and geometric rules matrix",
    caption: "A policy-boundary concept that does not describe geographic availability.",
  },
  antiFraud: {
    stem: "/images/generated/editorial/anti-fraud-channel-verification-illustrative",
    title: "Trusted-channel verification",
    alt: "Illustrative sealed communication inspected with a magnifying lens and security key",
    caption: "A verification reminder without depicting a real message, account or incident.",
  },
  futurePrecious: {
    stem: "/images/generated/future-assets/future-precious-metals-illustrative",
    title: "Future material category",
    alt: "Illustrative precious-metal forms in a controlled inspection setting",
    caption: "Future category / pre-launch; no holding, program or availability is represented.",
  },
  futureRealEstate: {
    stem: "/images/generated/future-assets/future-real-estate-illustrative",
    title: "Future built-asset category",
    alt: "Illustrative architectural model and unbranded review documents",
    caption: "Future category / pre-launch; no property or title record is represented.",
  },
} as const satisfies Readonly<Record<string, MediaAsset>>;

const ROUTE_STORIES: Readonly<Partial<Record<PageDefinition["route"], readonly MediaAssetKey[]>>> = {
  "/": ["home", "copperApplications", "nickelApplications"],
  "/about": ["enterprise", "verification", "custody"],
  "/development-status": ["verification", "security", "onboarding"],
  "/governance": ["security", "antiFraud", "jurisdiction"],
  "/contact": ["onboarding", "enterprise", "security"],
  "/platform/how-it-works": ["verification", "tokenization", "redemption"],
  "/platform/infrastructure": ["enterprise", "custody", "security"],
  "/platform/technology": ["tokenization", "security", "passport"],
  "/platform/security": ["security", "antiFraud", "custody"],
  "/platform/verification": ["verification", "laboratory", "passport"],
  "/platform/custody": ["custody", "redemption", "verification"],
  "/platform/proof-of-reserves": ["reserves", "custody", "passport"],
  "/platform/digital-asset-passports": ["passport", "verification", "reserves"],
  "/platform/tokenization": ["tokenization", "enterprise", "security"],
  "/platform/redemption": ["redemption", "custody", "buyer"],
  "/assets": ["copper", "nickel", "home"],
  "/assets/programs": ["copper", "nickel", "verification"],
  "/assets/initial-programs": ["copper", "nickel", "custody"],
  "/assets/industrial-metals": ["home", "copperApplications", "nickelApplications"],
  "/assets/copper-powder": ["copperApplications", "verification", "custody"],
  "/assets/nickel-wire": ["nickelApplications", "laboratory", "custody"],
  "/participation": ["eligibility", "jurisdiction", "onboarding"],
  "/participation/overview": ["onboarding", "security", "jurisdiction"],
  "/participation/acquisition-process": ["tokenization", "eligibility", "onboarding"],
  "/participation/discount-methodology": ["document", "jurisdiction", "security"],
  "/participation/eligibility": ["eligibility", "security", "onboarding"],
  "/participation/restricted-jurisdictions": ["jurisdiction", "eligibility", "document"],
  "/waitlist": ["eligibility", "security", "onboarding"],
  "/industrial-buyers": ["buyer", "laboratory", "redemption"],
  "/asset-owners": ["onboarding", "verification", "custody"],
  "/enterprise": ["enterprise", "licensing", "security"],
  "/enterprise/tokenization": ["tokenization", "enterprise", "passport"],
  "/enterprise/licensing": ["licensing", "enterprise", "security"],
  "/strategy/future-of-rwa": ["home", "futurePrecious", "futureRealEstate"],
  "/legal/risk-disclosure": ["jurisdiction", "security", "document"],
  "/legal/anti-fraud": ["antiFraud", "security", "jurisdiction"],
  "/legal": ["document", "jurisdiction", "security"],
  "/legal/privacy": ["security", "document", "eligibility"],
  "/legal/terms": ["document", "jurisdiction", "security"],
  "/support": ["security", "document", "onboarding"],
};

const COPY_BY_KIND: Readonly<Partial<Record<PageKind, Readonly<{ title: string; description: string }>>>> = {
  company: {
    title: "Evidence, governance and operating context.",
    description: "Selected visuals connect the institutional design to its physical and control layers without presenting an active operation.",
  },
  platform: {
    title: "From physical evidence to controlled system state.",
    description: "Each scene explains one dependency in the proposed architecture while keeping demo and operational boundaries visible.",
  },
  asset: {
    title: "Material context, separated from verified facts.",
    description: "The imagery supports technical questions and workflow design; specifications still require approved source evidence.",
  },
  participation: {
    title: "A controlled path, before any future access.",
    description: "Review, jurisdiction and documentation remain separate gates. Registration does not create an entitlement.",
  },
  market: {
    title: "Requirements begin with the material and its evidence.",
    description: "Illustrative scenes support an institutional discussion without implying inventory, acceptance, delivery or service availability.",
  },
  enterprise: {
    title: "Infrastructure shaped around controlled requirements.",
    description: "The visuals show possible review and implementation contexts, not an active client deployment.",
  },
  strategy: {
    title: "A broader thesis, with category-specific gates.",
    description: "Future categories remain illustrative and require their own legal, evidence, custody and operating model.",
  },
  legal: {
    title: "Visual guardrails for trust and verification.",
    description: "These scenes reinforce controlled channels and policy boundaries without replacing the governing legal text.",
  },
  support: {
    title: "Context for a safer, more precise enquiry.",
    description: "Use the appropriate channel and avoid sharing sensitive evidence or identity documents through this preview.",
  },
};

const OMITTED_ROUTES = new Set<PageDefinition["route"]>([
  "/news",
  "/resources",
  "/resources/documentation",
  "/resources/whitepaper",
  "/resources/investor-presentation",
  "/resources/faq",
]);

export function PageMediaStory({ page }: { page: PageDefinition }) {
  if (OMITTED_ROUTES.has(page.route)) return null;

  const assetKeys = ROUTE_STORIES[page.route];
  const copy = COPY_BY_KIND[page.kind];
  if (!assetKeys || !copy) return null;

  const headingId = `media-story-${page.route.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}`;

  return (
    <section className="section page-media-story" aria-labelledby={headingId}>
      <div className="container">
        <SectionHeading
          eyebrow="Illustrative context"
          title={copy.title}
          description={copy.description}
          id={headingId}
        />

        <div className="page-media-story__grid" data-count={assetKeys.length}>
          {assetKeys.map((assetKey) => {
            const asset = MEDIA_ASSETS[assetKey];
            const desktopVariant = "wide";

            return (
              <figure className="page-media-story__item" key={assetKey}>
                <picture>
                  <source
                    media="(max-width: 640px)"
                    type="image/avif"
                    srcSet={`${asset.stem}-mobile.avif`}
                  />
                  <source
                    media="(max-width: 640px)"
                    type="image/webp"
                    srcSet={`${asset.stem}-mobile.webp`}
                  />
                  <source
                    type="image/avif"
                    srcSet={`${asset.stem}-${desktopVariant}.avif`}
                  />
                  <img
                    src={`${asset.stem}-${desktopVariant}.webp`}
                    alt={asset.alt}
                    width="1600"
                    height="900"
                    loading="lazy"
                  />
                </picture>
                <figcaption>
                  <span>Illustrative / concept image</span>
                  <h3>{asset.title}</h3>
                  <p>{asset.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
