/**
 * Canonical public-page content architecture.
 *
 * The 51 PDF assignments are intentionally separate from the Registry, Passport,
 * admin and maintenance additions. This layer supplies page-specific content and
 * metadata; evidence values must still come from the canonical domain repository.
 */

import {
  FOOTER_NAVIGATION,
  PRIMARY_NAVIGATION,
  flattenNavigation,
} from "./navigation";

export const PDF_ASSIGNMENT_ROUTES = [
  "/",
  "/about",
  "/development-status",
  "/governance",
  "/news",
  "/contact",
  "/platform/how-it-works",
  "/platform/infrastructure",
  "/platform/technology",
  "/platform/security",
  "/platform/verification",
  "/platform/custody",
  "/platform/proof-of-reserves",
  "/platform/digital-asset-passports",
  "/platform/tokenization",
  "/platform/redemption",
  "/portal/redemption",
  "/assets",
  "/assets/programs",
  "/assets/initial-programs",
  "/assets/industrial-metals",
  "/assets/copper-powder",
  "/assets/copper-powder/gallery",
  "/assets/nickel-wire",
  "/assets/nickel-wire/gallery",
  "/assets/future-categories",
  "/participation",
  "/participation/overview",
  "/participation/acquisition-process",
  "/participation/discount-methodology",
  "/participation/eligibility",
  "/participation/restricted-jurisdictions",
  "/waitlist",
  "/industrial-buyers",
  "/asset-owners",
  "/enterprise",
  "/enterprise/tokenization",
  "/enterprise/licensing",
  "/strategy/future-of-rwa",
  "/resources",
  "/resources/documentation",
  "/resources/whitepaper",
  "/resources/investor-presentation",
  "/resources/faq",
  "/legal/risk-disclosure",
  "/legal/anti-fraud",
  "/legal",
  "/legal/privacy",
  "/legal/terms",
  "/support",
  "/portal",
] as const;

export type AssignmentRoute = (typeof PDF_ASSIGNMENT_ROUTES)[number];

export const ADDITIVE_ROUTES = [
  "/registry",
  "/registry/assets/[assetId]",
  "/passports/[passportId]",
  "/admin",
  "/maintenance",
] as const;

export type AdditiveRoute = (typeof ADDITIVE_ROUTES)[number];
export type PageRoute = AssignmentRoute | AdditiveRoute;

export type PageKind =
  | "home"
  | "company"
  | "platform"
  | "asset"
  | "participation"
  | "market"
  | "enterprise"
  | "strategy"
  | "resource"
  | "legal"
  | "support"
  | "portal"
  | "registry"
  | "passport"
  | "internal"
  | "system";

export type PageStatus =
  | "prelaunch"
  | "in-development"
  | "planned"
  | "illustrative-demo"
  | "not-yet-published"
  | "inactive";

export type PageImageKey =
  | "home"
  | "institutional"
  | "document"
  | "dashboard"
  | "copper"
  | "nickel"
  | "verification"
  | "laboratory"
  | "custody"
  | "passport"
  | "reserves"
  | "tokenization"
  | "redemption"
  | "enterprise"
  | "originator"
  | "buyer"
  | "licensing"
  | "future";

export type PageSection = Readonly<{
  id: string;
  title: string;
  body: string;
  points?: readonly string[];
}>;

export type PageCta = Readonly<{
  label: string;
  href: string;
  intent: "primary" | "secondary" | "text";
}>;

export type PageDefinition = Readonly<{
  route: PageRoute;
  pdfAssignment?: number;
  kind: PageKind;
  status: PageStatus;
  index: boolean;
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  heroSummary: string;
  sections: readonly PageSection[];
  ctas: readonly PageCta[];
  image: PageImageKey;
}>;

export type PageImage = Readonly<{
  src: string;
  mobileSrc: string;
  alt: string;
  caption: string;
  illustrative: true;
  layout?: "safe-left" | "full-bleed";
}>;

export const PAGE_IMAGE_LIBRARY: Readonly<Record<PageImageKey, PageImage>> = {
  home: {
    src: "/images/generated/hero-archetypes/ecosystem-multi-asset-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/ecosystem-multi-asset-hero-mobile.avif",
    alt: "Illustrative composition of copper powder, nickel wire, precious metal, gemstone and framed art",
    caption: "Illustrative visual — not evidence of assets, ownership, verification or custody.",
    illustrative: true,
    layout: "safe-left",
  },
  institutional: {
    src: "/images/generated/hero-archetypes/institutional-metals-globe-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/institutional-metals-globe-hero-mobile.avif",
    alt: "Illustrative institutional composition of industrial materials, a controlled case and network globe",
    caption: "Illustrative visual — no asset, provider, facility or operating state is represented.",
    illustrative: true,
    layout: "safe-left",
  },
  document: {
    src: "/images/generated/hero-archetypes/document-governance-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/document-governance-hero-mobile.avif",
    alt: "Illustrative institutional report with industrial material references",
    caption: "Illustrative document visual — not a published or approved ReserveChain document.",
    illustrative: true,
    layout: "safe-left",
  },
  dashboard: {
    src: "/images/generated/hero-archetypes/platform-dashboard-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/platform-dashboard-hero-mobile.avif",
    alt: "Illustrative platform dashboard with industrial material references",
    caption: "Illustrative interface — no live platform, reserve value or operational status is represented.",
    illustrative: true,
    layout: "safe-left",
  },
  copper: {
    src: "/images/generated/hero-archetypes/copper-powder-product-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/copper-powder-product-hero-mobile.avif",
    alt: "Illustrative macro view of copper-colored powder in a controlled laboratory setting",
    caption: "Illustrative visual — not a ReserveChain asset, sample or laboratory result.",
    illustrative: true,
    layout: "safe-left",
  },
  nickel: {
    src: "/images/generated/hero-archetypes/nickel-wire-product-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/nickel-wire-product-hero-mobile.avif",
    alt: "Illustrative ultrafine nickel wire measurement scene with a precision instrument",
    caption: "Illustrative visual — not a measurement record, specification or product sample.",
    illustrative: true,
    layout: "safe-left",
  },
  verification: {
    src: "/images/generated/hero-archetypes/platform-emblem-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/platform-emblem-hero-mobile.avif",
    alt: "Illustrative chain-of-evidence workflow for an industrial material",
    caption: "Illustrative visual — no laboratory, provider or verification outcome is represented.",
    illustrative: true,
    layout: "safe-left",
  },
  laboratory: {
    src: "/images/generated/platform/laboratory-inspection-materials-analysis-illustrative-wide.avif",
    mobileSrc: "/images/generated/platform/laboratory-inspection-materials-analysis-illustrative-mobile.avif",
    alt: "Illustrative materials-inspection environment with laboratory equipment",
    caption: "Illustrative visual — not evidence of testing, certification or a retained sample.",
    illustrative: true,
  },
  custody: {
    src: "/images/generated/hero-archetypes/vault-custody-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/vault-custody-hero-mobile.avif",
    alt: "Illustrative segregated industrial storage and inventory-control environment",
    caption: "Illustrative visual — not an actual ReserveChain facility or custody arrangement.",
    illustrative: true,
    layout: "safe-left",
  },
  passport: {
    src: "/images/generated/hero-archetypes/platform-dashboard-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/platform-dashboard-hero-mobile.avif",
    alt: "Illustrative Digital Asset Passport interface with evidence and status fields",
    caption: "Illustrative interface — not a live blockchain record or approved asset passport.",
    illustrative: true,
    layout: "safe-left",
  },
  reserves: {
    src: "/images/generated/hero-archetypes/platform-dashboard-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/platform-dashboard-hero-mobile.avif",
    alt: "Illustrative reserve-reconciliation interface with pending data states",
    caption: "Illustrative interface — no reserve amount, coverage or attestation is represented.",
    illustrative: true,
    layout: "safe-left",
  },
  tokenization: {
    src: "/images/generated/hero-archetypes/platform-emblem-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/platform-emblem-hero-mobile.avif",
    alt: "Illustrative controlled tokenization architecture connected to physical-asset records",
    caption: "Illustrative visual — tokenization is not active and no token terms are represented.",
    illustrative: true,
    layout: "safe-left",
  },
  redemption: {
    src: "/images/generated/hero-archetypes/vault-custody-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/vault-custody-hero-mobile.avif",
    alt: "Illustrative controlled logistics workflow for a possible future physical release",
    caption: "Illustrative visual — redemption, custody release and logistics are not active.",
    illustrative: true,
    layout: "safe-left",
  },
  enterprise: {
    src: "/images/generated/enterprise/enterprise-rwa-infrastructure-illustrative-wide.avif",
    mobileSrc: "/images/generated/enterprise/enterprise-rwa-infrastructure-illustrative-mobile.avif",
    alt: "Illustrative enterprise asset-data infrastructure in a restrained technical environment",
    caption: "Illustrative visual — not a deployed client system or operational service.",
    illustrative: true,
  },
  originator: {
    src: "/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative-wide.avif",
    mobileSrc: "/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative-mobile.avif",
    alt: "Illustrative industrial asset-owner onboarding and document inspection",
    caption: "Illustrative visual — no owner, asset or onboarding outcome is represented.",
    illustrative: true,
  },
  buyer: {
    src: "/images/generated/enterprise/industrial-buyer-material-review-illustrative-wide.avif",
    mobileSrc: "/images/generated/enterprise/industrial-buyer-material-review-illustrative-mobile.avif",
    alt: "Illustrative industrial buyer reviewing material and documentation requirements",
    caption: "Illustrative visual — no product availability, order or delivery is represented.",
    illustrative: true,
  },
  licensing: {
    src: "/images/generated/hero-archetypes/platform-emblem-hero-wide.avif",
    mobileSrc: "/images/generated/hero-archetypes/platform-emblem-hero-mobile.avif",
    alt: "Illustrative modular technology architecture for an enterprise implementation",
    caption: "Illustrative visual — no licensed deployment or client implementation is represented.",
    illustrative: true,
    layout: "safe-left",
  },
  future: {
    src: "/images/generated/future-assets/future-precious-metals-illustrative-wide.avif",
    mobileSrc: "/images/generated/future-assets/future-precious-metals-illustrative-mobile.avif",
    alt: "Illustrative future-category materials composition",
    caption: "FUTURE CATEGORY / PRE-LAUNCH — illustrative visual only.",
    illustrative: true,
  },
};

const s = (
  id: string,
  title: string,
  body: string,
  points?: readonly string[],
): PageSection => ({ id, title, body, points });

const cta = (
  label: string,
  href: string,
  intent: PageCta["intent"] = "primary",
): PageCta => ({ label, href, intent });

export const PAGE_DEFINITIONS: readonly PageDefinition[] = [
  {
    route: "/",
    pdfAssignment: 1,
    kind: "home",
    status: "prelaunch",
    index: true,
    title: "ReserveChain | Institutional Industrial Asset Infrastructure",
    description:
      "Explore ReserveChain’s prelaunch infrastructure for industrial-asset records, evidence, Digital Asset Passports and planned reconciliation controls.",
    eyebrow: "Institutional RWA infrastructure · Prelaunch",
    heroTitle: "Physical assets first. Evidence at every controlled step.",
    heroSummary:
      "ReserveChain is developing a Swiss-oriented infrastructure layer for physical industrial assets, independent evidence, provenance, planned custody controls, Digital Asset Passports and future tokenization architecture.",
    sections: [
      s("trust-chain", "One chain of trust", "The platform is organized around a controlled sequence: physical asset, verification, value, custody, passport, tokenization, reconciliation, participation and possible future redemption. Each stage exposes its own maturity and publication state instead of borrowing confidence from the next."),
      s("initial-programs", "Two initial program structures", "Ultrafine Copper Powder and Ultrafine Nickel Wire 0.025 mm are the first prelaunch program models. Their public records use canonical illustrative data, pending technical specifications and evidence-aware status labels."),
      s("evidence-layer", "Registry, passports and reconciliation", "A public Registry and Digital Asset Passports are designed to connect identity, documents, history and controlled publication. The Proof of Reserves module remains a demo until approved inventory and supporting evidence are available."),
      s("enterprise", "Infrastructure for institutional workflows", "Planned enterprise capabilities support originator intake, technical records, evidence review, policy controls and reporting. Engagement begins with requirements and dependency mapping, not a claim of operational deployment."),
      s("status", "Development made visible", "Corporate, technical, legal and asset-onboarding workstreams publish conservative states such as In Progress, Planned and Awaiting Approval. Unsupported milestones remain explicitly incomplete."),
    ],
    ctas: [cta("Explore asset programs", "/assets"), cta("Review development status", "/development-status", "secondary")],
    image: "home",
  },
  {
    route: "/about",
    pdfAssignment: 2,
    kind: "company",
    status: "in-development",
    index: true,
    title: "About ReserveChain | Evidence-First RWA Infrastructure",
    description:
      "Learn why ReserveChain is developing evidence-first infrastructure for industrial assets, controlled records and future digital participation.",
    eyebrow: "Company · Purpose and operating model",
    heroTitle: "About ReserveChain",
    heroSummary:
      "ReserveChain is being developed to connect physical-asset identity, documentation and controlled digital records without treating tokenization as a substitute for proof.",
    sections: [
      s("purpose", "Our purpose", "The intended platform gives institutional reviewers a traceable view of what an asset record says, which evidence supports it, who may review it and whether it is eligible for publication."),
      s("principles", "Evidence before claims", "Physical identity and approved source records sit upstream of passports, reserve reconciliation and any future token architecture. Missing inputs stay visible as pending rather than being filled with assumptions."),
      s("operating-model", "A configurable operating model", "The architecture separates asset owners, independent reviewers, custody providers, administrators and approved publishers. Roles and counterparties will only be named after formal selection and approval."),
      s("present-stage", "Current stage", "ReserveChain is in Swiss pre-incorporation and prelaunch development. Corporate structure, service providers, legal documents and launch readiness remain subject to completion and final approval."),
    ],
    ctas: [cta("View development status", "/development-status"), cta("See how it works", "/platform/how-it-works", "secondary")],
    image: "home",
  },
  {
    route: "/development-status",
    pdfAssignment: 3,
    kind: "company",
    status: "in-development",
    index: true,
    title: "Corporate Development Status | ReserveChain",
    description:
      "Review conservative status reporting for ReserveChain corporate, technology, asset, legal and launch-readiness workstreams.",
    eyebrow: "Transparency dashboard · In development",
    heroTitle: "A clear view of what exists, what is progressing and what remains dependent.",
    heroSummary:
      "This dashboard separates completed foundation work from active development, planned modules, missing information and items awaiting formal approval.",
    sections: [
      s("corporate-legal", "Corporate and legal readiness", "Swiss corporate formation, definitive agreements, jurisdiction rules and future offering documentation are tracked as separate dependencies. No downstream function is treated as active before those controls are resolved."),
      s("platform", "Technology and public platform", "The working draft demonstrates data models, status controls, public evidence surfaces and portal architecture. Production security, integrations and operating procedures require further implementation and testing."),
      s("assets", "Asset onboarding and evidence", "Copper and Nickel records demonstrate the intended structure only. Technical specifications, laboratory evidence, ownership, custody, insurance and reserve eligibility remain pending approved source records."),
      s("future-modules", "Tokenization, reserves and redemption", "Tokenization and redemption remain inactive. Proof of Reserves is an illustrative reconciliation interface awaiting approved inventory, token-program configuration and attestation arrangements."),
    ],
    ctas: [cta("Inspect platform architecture", "/platform/infrastructure"), cta("Read legal disclosures", "/legal", "secondary")],
    image: "enterprise",
  },
  {
    route: "/governance",
    pdfAssignment: 4,
    kind: "company",
    status: "planned",
    index: true,
    title: "Proposed Governance Architecture | ReserveChain",
    description:
      "Explore ReserveChain’s planned governance responsibilities, approval stages, policy register and audit-oriented control model.",
    eyebrow: "Governance · Proposed framework",
    heroTitle: "Decision rights designed to be explicit, reviewable and status-controlled.",
    heroSummary:
      "The proposed model separates preparation, independent review, approval, publication and operational oversight while the corporate and policy framework is still being established.",
    sections: [
      s("responsibilities", "Proposed responsibilities", "Administrative, review, publishing, compliance and read-only responsibilities are modeled separately. Named officeholders and formal committees will appear only after appointment and authorization."),
      s("approval", "Controlled approval paths", "Material asset data, legal notices and program changes move through Draft, Under Review, Approved and Published states. Approval never converts illustrative evidence into a verified fact."),
      s("policy-register", "Versioned policy register", "The planned register records document owner, revision, effective status, review date and publication scope. Draft policies remain clearly distinct from binding or approved documents."),
      s("auditability", "Append-only event history", "Normal admin controls do not edit historical events. The demonstration uses sequenced, hash-linked entries to show how material changes can remain attributable and tamper-evident."),
    ],
    ctas: [cta("Review the admin demonstration", "/admin"), cta("Open development status", "/development-status", "secondary")],
    image: "enterprise",
  },
  {
    route: "/news",
    pdfAssignment: 5,
    kind: "company",
    status: "not-yet-published",
    index: true,
    title: "News & Approved Announcements | ReserveChain",
    description:
      "Find status-controlled ReserveChain notices; only content approved for public release appears in this prelaunch archive.",
    eyebrow: "Company updates · Publication controlled",
    heroTitle: "Announcements belong in public only after review and approval.",
    heroSummary:
      "The news archive is connected to controlled content states. Draft concepts, unconfirmed providers and unsupported milestones are not published as announcements.",
    sections: [
      s("publication", "Publication discipline", "Each notice requires an owner, review state, approved copy and publication timestamp. Withdrawn or superseded material retains its history without remaining presented as current."),
      s("categories", "A focused archive", "Future categories include corporate development, platform releases, program documentation and legal notices. Filters are designed for retrieval, not to imply a volume of existing announcements."),
      s("current-state", "No approved announcement is manufactured", "When the approved publication set is empty, the interface displays a transparent no-data state. Placeholder partnerships, audits, laboratories and launch dates are never substituted."),
    ],
    ctas: [cta("View project status", "/development-status"), cta("Browse resources", "/resources", "secondary")],
    image: "enterprise",
  },
  {
    route: "/contact",
    pdfAssignment: 6,
    kind: "company",
    status: "prelaunch",
    index: true,
    title: "Contact ReserveChain | Institutional and Enterprise Enquiries",
    description:
      "Route institutional, asset-owner, industrial-buyer, enterprise, media or support enquiries to ReserveChain’s prelaunch team.",
    eyebrow: "Contact · Enquiry routing",
    heroTitle: "Start with the context your enquiry needs.",
    heroSummary:
      "Use the enquiry form to identify your organization, purpose and area of interest. A submission is a communication request, not participation, reservation or acceptance.",
    sections: [
      s("routing", "Purpose-specific routing", "Institutional review, asset onboarding, industrial procurement, enterprise infrastructure, documentation and support requests use separate categories so each can reach an appropriate future workflow."),
      s("information", "Provide only necessary information", "The form requests limited contact and organizational context. Sensitive identity, financial, asset or technical documents should not be sent before an authorized secure channel is confirmed."),
      s("response", "No implied engagement", "Receipt confirms only that an enquiry entered the prelaunch workflow. Commercial terms, eligibility, provider relationships and service availability require separate review and documentation."),
      s("fraud", "Verify channels first", "ReserveChain does not use this website to request token payments. Review the Anti-Fraud Notice before responding to messages that claim urgency, allocation or guaranteed access."),
    ],
    ctas: [cta("Read the Anti-Fraud Notice", "/legal/anti-fraud"), cta("Enterprise services", "/enterprise", "secondary")],
    image: "enterprise",
  },
  {
    route: "/platform/how-it-works",
    pdfAssignment: 7,
    kind: "platform",
    status: "in-development",
    index: true,
    title: "How ReserveChain Works | Physical Asset to Controlled Record",
    description:
      "Follow ReserveChain’s proposed nine-stage chain from physical asset identity through evidence, reconciliation and possible future redemption.",
    eyebrow: "Platform · Chain of trust",
    heroTitle: "A physical-to-digital lifecycle where every transition has a gate.",
    heroSummary:
      "The model connects physical asset, verification, value, custody, Digital Asset Passport, tokenization, reconciliation, participation and redemption without implying that inactive stages are complete.",
    sections: [
      s("physical-evidence", "1–3 · Physical asset, verify, value", "A unique physical record begins the process. Technical evidence and valuation methodology are separate review streams, each with its own sources, responsible party and publication state."),
      s("custody-passport", "4–5 · Custody and passport", "Planned custody records would document segregation, location controls and movements. The passport assembles approved fields and evidence links while preserving pending or unpublished states."),
      s("token-reconcile", "6–7 · Tokenize and reconcile", "Any future token program would depend on approved legal terms, eligible reserve rules and control configuration. Reconciliation would compare separate inventory and program states rather than display unsupported coverage."),
      s("participate-redeem", "8–9 · Participate and redeem", "Possible future participation and physical redemption remain eligibility-controlled, jurisdiction-dependent and inactive. Registration of interest does not advance a user through these stages."),
    ],
    ctas: [cta("Explore infrastructure", "/platform/infrastructure"), cta("Review initial programs", "/assets/initial-programs", "secondary")],
    image: "home",
  },
  {
    route: "/platform/infrastructure",
    pdfAssignment: 8,
    kind: "platform",
    status: "in-development",
    index: true,
    title: "Platform Infrastructure | ReserveChain",
    description:
      "Explore the in-development topology connecting physical asset records, evidence, approvals, passports, reconciliation and controlled access.",
    eyebrow: "Platform · Infrastructure topology",
    heroTitle: "One canonical record layer, multiple controlled views.",
    heroSummary:
      "ReserveChain’s proposed infrastructure keeps physical identity, evidence, status, publication and downstream program data connected without duplicating facts across pages.",
    sections: [
      s("record-layer", "Canonical asset record layer", "Program, lot, batch, container and coil records provide typed identities for different materials. Public pages, Registry, passports and portal previews read from the same approved record boundary."),
      s("evidence-control", "Evidence and approval control", "Documents, verification, custody, valuation and insurance remain independent records with provenance and status. Publication rules determine what may be exposed without converting a pending state into a claim."),
      s("reconciliation", "Reserve and program boundaries", "The planned reserve engine links approved inventory eligibility, any future program state, exceptions and snapshots. It is designed to report unavailable data honestly instead of inferring a reserve total."),
      s("access", "APIs, portals and reporting", "Role-aware interfaces provide public, participant, reviewer and administrative views. Production integrations, authentication and external services remain environment-configured dependencies."),
    ],
    ctas: [cta("Inspect the Registry demo", "/registry"), cta("Review technology boundaries", "/platform/technology", "secondary")],
    image: "enterprise",
  },
  {
    route: "/platform/technology",
    pdfAssignment: 9,
    kind: "platform",
    status: "in-development",
    index: true,
    title: "Technology Architecture | ReserveChain",
    description:
      "Review ReserveChain’s proposed data services, audit events, publication controls, integration boundaries and technical roadmap.",
    eyebrow: "Platform · Technology",
    heroTitle: "Technology should preserve evidence context, not manufacture certainty.",
    heroSummary:
      "The architecture is designed around validated domain records, server-side access boundaries, explicit feature flags and attributable state changes.",
    sections: [
      s("domain", "Typed domain services", "Copper and Nickel use material-specific schemas while sharing program, evidence, document and approval primitives. Unknown technical values remain explicit status-bearing fields."),
      s("events", "Traceable events", "Material changes generate structured audit entries identifying actor role, action, record and resulting state. The demo hash-links events; production tamper evidence and retention require deployment controls."),
      s("integrations", "Bounded integrations", "Laboratory, custody, identity, document and blockchain references are modeled as adapters. No vendor, network or technical standard is presented as selected until approved configuration exists."),
      s("delivery", "Server-first delivery", "Public content favors server rendering, optimized media and minimal client code. Administrative and form interactions add validation, rate controls and secure persistence at write boundaries."),
    ],
    ctas: [cta("See security architecture", "/platform/security"), cta("Explore passports", "/platform/digital-asset-passports", "secondary")],
    image: "tokenization",
  },
  {
    route: "/platform/security",
    pdfAssignment: 10,
    kind: "platform",
    status: "planned",
    index: true,
    title: "Security Control Architecture | ReserveChain",
    description:
      "Understand ReserveChain’s current and planned identity, application, infrastructure, data, monitoring and incident-control layers.",
    eyebrow: "Platform · Security controls",
    heroTitle: "Security claims follow implemented controls and retained evidence.",
    heroSummary:
      "This page distinguishes safeguards included in the working draft from production controls that require configuration, independent testing and operating procedures.",
    sections: [
      s("identity", "Identity and role controls", "The role model separates administrators, reviewers, publishers, compliance, support and read-only access. Secure sessions, MFA readiness, expiration and recovery are production requirements, not implied current certifications."),
      s("application", "Application and data safeguards", "Write boundaries use validation, bounded payloads, safe errors and planned rate controls. Sensitive values remain outside public source and deployment environments are kept separate."),
      s("monitoring", "Logging and response", "Security-relevant events are intended to feed protected logs, alerting and incident workflows. Response ownership, escalation paths and retention periods remain subject to operating approval."),
      s("assurance", "Testing and third parties", "Dependency review, vulnerability testing, access review and vendor due diligence are tracked as evidence-producing controls. Completion states require retained artifacts, not descriptive copy."),
    ],
    ctas: [cta("Review Anti-Fraud guidance", "/legal/anti-fraud"), cta("View development status", "/development-status", "secondary")],
    image: "verification",
  },
  {
    route: "/platform/verification",
    pdfAssignment: 11,
    kind: "platform",
    status: "planned",
    index: true,
    title: "Independent Asset Verification Framework | ReserveChain",
    description:
      "Explore the proposed independent-review workflow for material identity, sampling, documents, exceptions and publication-gated evidence.",
    eyebrow: "Platform · Independent verification",
    heroTitle: "Evidence becomes publishable through a controlled review process.",
    heroSummary:
      "The proposed workflow separates source documents, sample identity, test scope, provider output, internal review and public status. No laboratory or verification outcome is currently claimed.",
    sections: [
      s("scope", "Define the verification scope", "Each assignment would identify the asset record, material question, method expectation, provider authority and acceptable evidence before testing or document review begins."),
      s("chain", "Maintain chain of evidence", "Sample, batch, container or coil references must remain linked from collection through analysis and document receipt. Breaks, mismatches and missing context create exceptions rather than silent approval."),
      s("review", "Review before publication", "Provider outputs enter a review state and may be approved, withheld, suspended or archived. Public wording is generated from approved fields and never from an image or filename alone."),
      s("reverification", "Plan for change", "Expiry, asset movement, specification change or contradictory evidence can trigger re-review. Earlier events remain visible so current status is distinguishable from historical status."),
    ],
    ctas: [cta("View the evidence Registry", "/registry"), cta("Inspect Copper structure", "/assets/copper-powder", "secondary")],
    image: "verification",
  },
  {
    route: "/platform/custody",
    pdfAssignment: 12,
    kind: "platform",
    status: "planned",
    index: true,
    title: "Proposed Custody & Vault Structure | ReserveChain",
    description:
      "Review the proposed segregation, asset-identification, movement-control and evidence framework for future industrial-asset custody.",
    eyebrow: "Platform · Custody framework",
    heroTitle: "Custody is a documented control relationship, not a visual promise.",
    heroSummary:
      "ReserveChain is designing records for future provider, location, segregation, access and movement evidence. No custodian, facility, insurance arrangement or in-custody status is currently confirmed.",
    sections: [
      s("segregation", "Segregated identity", "Containers and coils are intended to retain unique identifiers linked to their lot, batch, owner record and approved documents. Commingling rules and physical marking require program-specific approval."),
      s("movements", "Controlled movement history", "Proposed check-in, relocation, inspection, hold and release events record actor, timestamp, reason and evidence. Exceptions prevent an unexplained move from appearing as a continuous custody history."),
      s("provider", "Provider and facility due diligence", "Future providers would require legal, operational, security and reporting review. Names, addresses, certifications and coverage details stay unpublished until evidence and permission support disclosure."),
      s("dependencies", "Downstream dependencies", "Reserve eligibility and possible redemption would depend on approved custody records and asset identity. A planned framework does not establish that any asset is held or releasable."),
    ],
    ctas: [cta("Review reserve methodology", "/platform/proof-of-reserves"), cta("See the planned redemption flow", "/platform/redemption", "secondary")],
    image: "custody",
  },
  {
    route: "/platform/proof-of-reserves",
    pdfAssignment: 13,
    kind: "platform",
    status: "illustrative-demo",
    index: true,
    title: "Proof of Reserves Demo | ReserveChain",
    description:
      "Inspect an illustrative reserve-reconciliation module with pending inventory, exception, snapshot, document and attestation states.",
    eyebrow: "Platform · ILLUSTRATIVE / DEMO DATA",
    heroTitle: "Reconciliation designed to expose what is known, eligible and unresolved.",
    heroSummary:
      "The module demonstrates how physical inventory, eligible reserve, any future tokenized reserve, redemption reservations, releases and exceptions could be reconciled. It contains no approved reserve totals.",
    sections: [
      s("inventory", "Inventory states", "Physical, reviewed and eligible inventory are modeled separately so a received record cannot automatically become reserve backing. Current demo metrics display pending data or structurally empty states."),
      s("reconciliation", "Controlled reconciliation", "A snapshot would compare approved inventory eligibility with future token-program and redemption states at a defined cutoff. Missing evidence, stale inputs and mismatches remain visible exceptions."),
      s("history", "Snapshots and source documents", "Each snapshot preserves its methodology version, input references, status and publication decision. Supporting documents remain gated by permissions and source approval."),
      s("attestation", "Attestation placeholder", "The interface reserves a place for a future independent attestation relationship without naming a provider or implying assurance. Publication requires final scope, evidence and authorization."),
    ],
    ctas: [cta("Open the Registry demo", "/registry"), cta("Understand the custody framework", "/platform/custody", "secondary")],
    image: "reserves",
  },
  {
    route: "/platform/digital-asset-passports",
    pdfAssignment: 14,
    kind: "platform",
    status: "illustrative-demo",
    index: true,
    title: "Digital Asset Passports | ReserveChain",
    description:
      "Explore the proposed Digital Asset Passport model for asset identity, technical fields, evidence links, status history and controlled QR access.",
    eyebrow: "Platform · Passport architecture",
    heroTitle: "A durable, status-aware identity layer for each physical asset record.",
    heroSummary:
      "A Digital Asset Passport assembles approved canonical fields without concealing pending evidence. The public example is illustrative and does not represent a live blockchain transaction.",
    sections: [
      s("identity", "Unique physical identity", "The passport links program, lot, batch and container or coil identifiers with the material-specific field structure. Identifiers in the demo are visibly illustrative."),
      s("evidence", "Evidence relationships", "Provenance, verification, documents, custody, valuation, insurance and reserve records retain separate statuses and source links. A passport summarizes them without overriding their controls."),
      s("history", "Version and change history", "Published changes identify what changed, why, when and under which approval event. Superseded values remain distinguishable from the current approved view."),
      s("access", "QR and download", "A QR code may resolve to the local passport URL, and a downloadable representation may capture its current demo state. Neither mechanism implies an on-chain record or cryptographic certification."),
    ],
    ctas: [cta("Open the sample passport", "/passports/RC-DAP-DEMO-CU-001"), cta("Browse Registry records", "/registry", "secondary")],
    image: "passport",
  },
  {
    route: "/platform/tokenization",
    pdfAssignment: 15,
    kind: "platform",
    status: "inactive",
    index: true,
    title: "Proposed Tokenization Architecture | ReserveChain",
    description:
      "Review the inactive, dependency-led architecture for possible future token programs, controls, reconciliation and transfer restrictions.",
    eyebrow: "Platform · Planned / inactive",
    heroTitle: "Tokenization begins only after the asset, evidence and legal structure.",
    heroSummary:
      "ReserveChain is modeling a configurable future layer for program terms, eligibility, transfer controls and reconciliation. No tokens are issued, offered, sold, allocated or available.",
    sections: [
      s("dependencies", "Upstream approval gates", "A future program would require final corporate and legal structure, definitive documentation, approved asset evidence, custody arrangements, reserve rules and jurisdiction configuration."),
      s("program-model", "Configurable program model", "The architecture can represent program state, instrument terms, rights, restrictions and technical references without selecting or publishing them prematurely. Empty fields are not inferred from reference designs."),
      s("controls", "Eligibility and transfer controls", "Planned controls include KYC/KYB, AML, sanctions, jurisdiction and role restrictions. Their exact scope depends on counsel-approved rules and the final structure."),
      s("reconciliation", "Lifecycle reconciliation", "If activated, program state would reconcile against eligible physical records and controlled release events. Issuance, trading and redemption actions remain disabled behind feature flags."),
    ],
    ctas: [cta("Review legal status", "/legal"), cta("See the chain of trust", "/platform/how-it-works", "secondary")],
    image: "tokenization",
  },
  {
    route: "/platform/redemption",
    pdfAssignment: 16,
    kind: "platform",
    status: "inactive",
    index: true,
    title: "Planned Physical Redemption Framework | ReserveChain",
    description:
      "Understand the inactive framework for possible future eligibility review, settlement, custody release, logistics and documentation.",
    eyebrow: "Platform · Future workflow",
    heroTitle: "Physical release would require coordinated legal, compliance and operational controls.",
    heroSummary:
      "The proposed workflow is explanatory only. No asset is currently redeemable, and no request, settlement, custody release or logistics service is active.",
    sections: [
      s("eligibility", "Request and eligibility", "A future request would identify the participant, relevant position, selected asset structure and jurisdiction. Identity, compliance, program and minimum-condition checks would precede any operational instruction."),
      s("settlement", "Program settlement", "The architecture reserves a controlled stage for any required burn or settlement event. Exact mechanics, rights, timing and fees remain subject to final documentation."),
      s("release", "Custody release controls", "Approved instructions would need to reconcile asset identity, holds, ownership, reserve state and authorized recipient before a provider could act. No current provider or process is represented."),
      s("logistics", "Logistics and records", "Future packaging, transport, customs, insurance and receipt evidence would be program- and jurisdiction-specific. Completion would require reconciled documents and an auditable close event."),
    ],
    ctas: [cta("Preview the redemption portal", "/portal/redemption"), cta("Review risk disclosure", "/legal/risk-disclosure", "secondary")],
    image: "redemption",
  },
  {
    route: "/portal/redemption",
    pdfAssignment: 17,
    kind: "portal",
    status: "inactive",
    index: false,
    title: "Redemption Portal Preview | ReserveChain",
    description:
      "Preview a disabled, read-only architecture for possible future redemption requests, compliance, release, logistics and records.",
    eyebrow: "Portal preview · PLANNED / INACTIVE",
    heroTitle: "A controlled future workflow, shown without executable actions.",
    heroSummary:
      "This preview demonstrates information architecture only. It contains no holdings, eligible positions, requests, release instructions or production credentials.",
    sections: [
      s("position", "Eligibility context", "The planned view would distinguish position, program, identity and jurisdiction status before request creation. Demo panels remain empty or explicitly illustrative."),
      s("workflow", "Request lifecycle", "Future stages include asset selection, compliance review, settlement, custody release, logistics and completion. Controls prevent users from skipping dependencies."),
      s("documents", "Document workspace", "Program terms, instructions, confirmations and logistics records would be versioned and permission-controlled. No unavailable file is presented as downloadable."),
      s("support", "Escalation and history", "Participants would be able to view request history and route questions without altering controlled events. All current actions are disabled by feature flag."),
    ],
    ctas: [cta("Read the redemption framework", "/platform/redemption"), cta("Return to participant portal", "/portal", "secondary")],
    image: "redemption",
  },
  {
    route: "/assets",
    pdfAssignment: 18,
    kind: "asset",
    status: "prelaunch",
    index: true,
    title: "Explore Real-World Asset Programs | ReserveChain",
    description:
      "Explore ReserveChain’s two initial industrial-metal program structures and clearly labeled future asset categories.",
    eyebrow: "Assets · Prelaunch explorer",
    heroTitle: "Start with the physical asset and its evidence requirements.",
    heroSummary:
      "Copper Powder and Nickel Wire are the initial program structures. All displayed records are illustrative unless an approved canonical source explicitly states otherwise.",
    sections: [
      s("initial", "Initial industrial programs", "The explorer prioritizes Ultrafine Copper Powder and Ultrafine Nickel Wire 0.025 mm. Each leads to an evidence hub built around material-specific fields and controlled statuses."),
      s("discovery", "Status-aware discovery", "Search and filters distinguish current prelaunch program structures, publication state and future categories. A visible label prevents concept imagery from being mistaken for an onboarded asset."),
      s("evidence", "Evidence before availability", "Technical documents, verification, custody, reserve and tokenization states are displayed independently. No card implies that material is owned, available, purchasable or reserved."),
      s("future", "Future categories remain separate", "Precious metals, gemstones, energy assets, real estate, art and collectibles, and other categories are strategic possibilities only and carry a persistent prelaunch label."),
    ],
    ctas: [cta("Compare initial programs", "/assets/initial-programs"), cta("Open Asset Registry", "/registry", "secondary")],
    image: "home",
  },
  {
    route: "/assets/programs",
    pdfAssignment: 19,
    kind: "asset",
    status: "illustrative-demo",
    index: true,
    title: "All Asset Programs Directory | ReserveChain",
    description:
      "Browse a canonical, status-controlled directory of ReserveChain initial programs and explicitly future categories.",
    eyebrow: "Assets · Program directory",
    heroTitle: "One directory for program purpose, maturity and publication state.",
    heroSummary:
      "The directory prevents duplicate program facts by reading shared records. Current entries are illustrative program structures, not active offerings or materials catalogues.",
    sections: [
      s("taxonomy", "Program taxonomy", "Programs are grouped by asset category, material form and lifecycle maturity. Current, upcoming and future concepts remain visually and semantically distinct."),
      s("states", "Publication and evidence states", "A published page may still contain pending evidence; those states are not interchangeable. Filters expose both so users can interpret a record accurately."),
      s("records", "Canonical program records", "Descriptions, identifiers, document relationships and downstream module states originate from one data source. Page content never independently invents a reserve or technical value."),
      s("selection", "Review before enquiry", "Visitors can compare evidence structures and development dependencies before routing an institutional or enterprise enquiry. The directory contains no pricing or order controls."),
    ],
    ctas: [cta("View Copper Powder", "/assets/copper-powder"), cta("View Nickel Wire", "/assets/nickel-wire", "secondary")],
    image: "home",
  },
  {
    route: "/assets/initial-programs",
    pdfAssignment: 20,
    kind: "asset",
    status: "prelaunch",
    index: true,
    title: "Initial Asset Programs | Copper Powder and Nickel Wire",
    description:
      "Compare ReserveChain’s prelaunch Copper Powder and Nickel Wire program structures, schemas and evidence dependencies.",
    eyebrow: "Assets · Initial programs",
    heroTitle: "Two materials, two technical schemas, one evidence-control model.",
    heroSummary:
      "The initial programs demonstrate how canonical records adapt to powder batches and containers versus ultrafine wire coils and batches.",
    sections: [
      s("copper", "Ultrafine Copper Powder", "The Copper structure tracks program, lot, batch and container identity alongside material form, packaging, technical specification and evidence states. Values remain pending until an approved source record exists."),
      s("nickel", "Ultrafine Nickel Wire 0.025 mm", "The Nickel structure adds coil identity and diameter, length and weight status fields. The 0.025 mm descriptor comes from the brief; formal specification evidence remains pending."),
      s("shared", "Shared trust architecture", "Both programs connect provenance, documents, verification, planned custody, passport, reserve and inactive tokenization/redemption states through common controlled records."),
      s("comparison", "Compare evidence, not promotional metrics", "The program view contains no price, supply, reserve amount, asset-to-token ratio or availability claim. Review focuses on field completeness and approval state."),
    ],
    ctas: [cta("Explore Copper structure", "/assets/copper-powder"), cta("Explore Nickel structure", "/assets/nickel-wire", "secondary")],
    image: "home",
  },
  {
    route: "/assets/industrial-metals",
    pdfAssignment: 21,
    kind: "asset",
    status: "prelaunch",
    index: true,
    title: "Industrial Metal Programs | ReserveChain",
    description:
      "Explore the evidence architecture for ReserveChain’s initial Copper Powder and Nickel Wire industrial-metal programs.",
    eyebrow: "Assets · Industrial metals",
    heroTitle: "Industrial materials require identity down to the batch, container or coil.",
    heroSummary:
      "The industrial-metals hub explains how material form changes the required technical fields, handling records and evidence workflow.",
    sections: [
      s("material-identity", "Material-specific identity", "Powder may be organized through lots, batches and containers, while wire adds coil-level continuity and diameter context. The domain model preserves those differences instead of forcing one generic asset schema."),
      s("technical-evidence", "Technical evidence structure", "Specification, measurement, laboratory and document statuses remain discrete. An approved document relationship is required before a technical characteristic can be published as fact."),
      s("controls", "Handling and control context", "Packaging, movement and planned custody records connect to the same physical identity. Generated imagery is storytelling material and never substitutes for product or custody evidence."),
      s("scope", "Controlled program scope", "Copper Powder and Nickel Wire are the only initial material programs named in the brief. Any other industrial metal remains a future category unless formally added and approved."),
    ],
    ctas: [cta("Compare the programs", "/assets/initial-programs"), cta("Browse program directory", "/assets/programs", "secondary")],
    image: "home",
  },
  {
    route: "/assets/copper-powder",
    pdfAssignment: 22,
    kind: "asset",
    status: "illustrative-demo",
    index: true,
    title: "Ultrafine Copper Powder Program | Illustrative Evidence Hub",
    description:
      "Inspect the prelaunch Copper Powder program structure, pending technical fields, evidence workflow, Registry link and demo passport.",
    eyebrow: "Initial program · ILLUSTRATIVE / DEMO DATA",
    heroTitle: "Ultrafine Copper Powder, structured as an evidence hub.",
    heroSummary:
      "This page demonstrates batch and container identity, technical-field states, documents and planned downstream controls. It does not represent owned, verified, held or available material.",
    sections: [
      s("technical", "Copper-specific technical structure", "Program, lot, batch and container identifiers connect to material form, purity status, particle-size status, weight status and packaging. Unknown values display “Pending approved specification” or “Documentation pending.”"),
      s("evidence", "Verification and documents", "The proposed workflow links sampling context, laboratory assignment, certificate records, reviewer decisions and publication status. No provider or result is named without approved evidence."),
      s("provenance-custody", "Provenance and planned custody", "Ownership, origin, movement, custody and insurance are separate records with independent states. A pending custody framework is not displayed as possession or coverage."),
      s("downstream", "Passport, reserve and future program controls", "The illustrative record links to a demo Passport and Registry detail. Reserve data awaits approved inventory; tokenization and redemption remain inactive."),
      s("applications", "Industrial context and enquiry", "Industrial applications are discussed as material context, not a suitability or availability guarantee. Buyers and originators can route requirements through an enterprise enquiry."),
    ],
    ctas: [cta("View Copper Registry record", "/registry/assets/RC-DEMO-CU-001"), cta("Open Copper gallery", "/assets/copper-powder/gallery", "secondary")],
    image: "copper",
  },
  {
    route: "/assets/copper-powder/gallery",
    pdfAssignment: 23,
    kind: "asset",
    status: "illustrative-demo",
    index: true,
    title: "Copper Powder Gallery | Illustrative Media and Evidence States",
    description:
      "Review clearly separated illustrative Copper Powder imagery, planned evidence categories and publication metadata.",
    eyebrow: "Copper Powder · Media taxonomy",
    heroTitle: "Visual storytelling separated from product evidence.",
    heroSummary:
      "Generated macro, handling and measurement scenes explain the intended program context. They are not photographs of ReserveChain assets, packaging, facilities or laboratory work.",
    sections: [
      s("storytelling", "Illustrative program imagery", "Art-directed visuals communicate material form and controlled handling without embedded labels, measurements or certificate claims. Each image retains an explicit illustrative caption."),
      s("future-evidence", "Planned evidence categories", "A production gallery may distinguish asset overview, container identity, sealed condition, sampling, measurement, laboratory output and custody receipt. Empty categories remain unavailable rather than using stock imagery."),
      s("metadata", "Media provenance and status", "Every item can carry source type, capture date, related asset ID, reviewer, publication state and limitations. Generated media can never receive an evidence status."),
      s("safety", "Safe representation", "Scenes avoid unsafe powder handling and invented branded equipment. Technical interpretation must come from approved documents and records, not visual estimation."),
    ],
    ctas: [cta("Return to Copper evidence hub", "/assets/copper-powder"), cta("Review verification framework", "/platform/verification", "secondary")],
    image: "copper",
  },
  {
    route: "/assets/nickel-wire",
    pdfAssignment: 24,
    kind: "asset",
    status: "illustrative-demo",
    index: true,
    title: "Ultrafine Nickel Wire 0.025 mm | Illustrative Evidence Hub",
    description:
      "Inspect the prelaunch Nickel Wire 0.025 mm schema, coil identity, pending evidence, Registry link and demo passport architecture.",
    eyebrow: "Initial program · ILLUSTRATIVE / DEMO DATA",
    heroTitle: "Ultrafine Nickel Wire 0.025 mm, modeled down to the coil.",
    heroSummary:
      "This evidence hub demonstrates diameter-aware records, documents and controlled statuses. The formal specification, material evidence, custody and availability are not yet published.",
    sections: [
      s("technical", "Wire-specific technical structure", "Program, lot, batch and coil identity connect to diameter, length, weight, purity and packaging status. The interface does not turn the 0.025 mm program descriptor into an approved measurement result."),
      s("measurement", "Measurement and laboratory context", "A future evidence set may connect instrument method, sample or coil reference, uncertainty, provider output and review decision. Current visuals are illustrative and contain no measurement claim."),
      s("provenance-custody", "Provenance and planned control", "Origin, ownership, movement, custody and insurance states remain separately reviewable. Missing records stay pending and no location or provider is invented."),
      s("downstream", "Passport, reserve and inactive modules", "The canonical demo record can feed Registry, Passport and reconciliation previews. Tokenization and redemption remain disabled and subject to final approvals."),
      s("applications", "Industrial context", "Potential industrial contexts can inform future buyer requirements, but suitability depends on approved specification and application review. No product availability or fulfillment is implied."),
    ],
    ctas: [cta("View Nickel Registry record", "/registry/assets/RC-DEMO-NI-001"), cta("Open Nickel gallery", "/assets/nickel-wire/gallery", "secondary")],
    image: "nickel",
  },
  {
    route: "/assets/nickel-wire/gallery",
    pdfAssignment: 25,
    kind: "asset",
    status: "illustrative-demo",
    index: true,
    title: "Nickel Wire 0.025 mm Gallery | Illustrative Scale and Measurement",
    description:
      "Review illustrative Nickel Wire visuals with physically credible scale context, planned evidence categories and transparent metadata.",
    eyebrow: "Nickel Wire · Media taxonomy",
    heroTitle: "Scale-conscious imagery without invented measurements.",
    heroSummary:
      "The gallery uses macro and instrument-context visuals to convey ultrafine wire carefully. It does not depict an approved sample, coil, packaging label or laboratory result.",
    sections: [
      s("scale", "Credible visual scale", "Crops and depth of field avoid presenting ultrafine wire as a cable. The program descriptor remains textually distinct from any visual or instrument reading."),
      s("categories", "Planned record categories", "A production evidence gallery may include coil identity, packaging, condition, diameter measurement, length methodology, sampling and custody receipt, each linked to a canonical record."),
      s("metadata", "Source-aware media", "Generated visuals remain tagged illustrative. Approved evidence media would require source, related ID, capture context, permission, reviewer and publication state."),
      s("interpretation", "No visual specification claims", "Images support orientation only. Purity, diameter confirmation, length, weight and condition can be stated only from approved source evidence."),
    ],
    ctas: [cta("Return to Nickel evidence hub", "/assets/nickel-wire"), cta("Review passport architecture", "/platform/digital-asset-passports", "secondary")],
    image: "nickel",
  },
  {
    route: "/assets/future-categories",
    pdfAssignment: 26,
    kind: "asset",
    status: "planned",
    index: true,
    title: "Future Asset Categories | ReserveChain Prelaunch Strategy",
    description:
      "Explore future-category concepts for precious metals, gemstones, energy, real estate, art and collectibles, and other assets.",
    eyebrow: "FUTURE CATEGORY / PRE-LAUNCH",
    heroTitle: "A reusable evidence architecture, adapted before each new category.",
    heroSummary:
      "These categories illustrate strategic extensibility only. They are not onboarded programs, reserves, products or future availability commitments.",
    sections: [
      s("categories", "Six concept categories", "Precious metals, gemstones, energy assets, real estate, art and collectibles, and other future assets each require distinct identity, evidence, custody and rights models."),
      s("admission", "Category admission criteria", "A future category would require a defined physical or legal object, reliable identifiers, evidence sources, valuation logic, custody or control feasibility and jurisdiction analysis."),
      s("adaptation", "Schema before interface", "The shared record system can be extended, but category-specific fields and exception rules must be approved before a public program is created. Generic token language is not a substitute."),
      s("status", "No implied pipeline", "Concept cards do not indicate owned assets, counterparties, dates or launch priority. Any transition from concept to program would appear first in controlled development status."),
    ],
    ctas: [cta("Review the RWA strategy", "/strategy/future-of-rwa"), cta("Explore initial programs", "/assets/initial-programs", "secondary")],
    image: "future",
  },
  {
    route: "/participation",
    pdfAssignment: 27,
    kind: "participation",
    status: "prelaunch",
    index: true,
    title: "Early Participation Program | ReserveChain Prelaunch",
    description:
      "Understand the prelaunch registration-of-interest process, current limitations, future safeguards and required approvals.",
    eyebrow: "Participation · Prelaunch information",
    heroTitle: "Register interest without reserving an asset, price, token or allocation.",
    heroSummary:
      "ReserveChain is gathering non-binding indications of interest while corporate, legal, asset, custody and technology structures remain in development.",
    sections: [
      s("purpose", "Purpose of registration", "Registration helps categorize interest by participant type, jurisdiction and program area. It is not an application, investment, purchase, commitment or entitlement."),
      s("dependencies", "What must happen first", "Any future availability would depend on final Swiss structure, definitive documentation, approved asset evidence, custody arrangements, jurisdiction rules, KYC/KYB, sanctions controls and approval."),
      s("information", "Information before action", "Future participants would receive applicable documents, risk information, eligibility rules and terms before any permitted action. Current pages are explanatory and contain no execution controls."),
      s("risks", "Uncertainty remains material", "Program structure, timing, rights, restrictions, technology and availability may change or may not proceed. The risk disclosure explains development and possible future-program risks."),
    ],
    ctas: [cta("Review program overview", "/participation/overview"), cta("Join the waitlist", "/waitlist", "secondary")],
    image: "home",
  },
  {
    route: "/participation/overview",
    pdfAssignment: 28,
    kind: "participation",
    status: "prelaunch",
    index: true,
    title: "Participation Program Overview | ReserveChain",
    description:
      "Review ReserveChain’s proposed participation stages, safeguards, documents, dependencies and non-binding waitlist semantics.",
    eyebrow: "Participation · Status-led overview",
    heroTitle: "A future process remains conditional until every control is approved.",
    heroSummary:
      "The overview connects possible future participation stages to legal, evidence, custody, eligibility and technical dependencies while keeping all transaction functions inactive.",
    sections: [
      s("stage", "Current stage", "The website supports information review and registration of interest only. It does not accept funds, reserve prices, allocate tokens or create participation rights."),
      s("safeguards", "Planned safeguards", "Potential future controls include jurisdiction eligibility, KYC/KYB, AML, sanctions review, source-of-funds or wealth review, document acknowledgement and transfer restrictions."),
      s("documents", "Required documentation", "Definitive offering, legal, risk, asset and program documents would need approval and version control before any future process could open. Draft materials remain non-authoritative."),
      s("decision", "No automatic progression", "Waitlist submission does not create priority or qualification. Any future invitation would require a separate review under then-current rules and documentation."),
    ],
    ctas: [cta("Check eligibility architecture", "/participation/eligibility"), cta("Read risk disclosure", "/legal/risk-disclosure", "secondary")],
    image: "enterprise",
  },
  {
    route: "/participation/acquisition-process",
    pdfAssignment: 29,
    kind: "participation",
    status: "inactive",
    index: true,
    title: "How Future Token Acquisition May Work | ReserveChain",
    description:
      "View a disabled illustration of possible future eligibility, documentation, review, settlement and record-delivery stages.",
    eyebrow: "Participation · Proposed / inactive",
    heroTitle: "A possible future workflow, not an active acquisition process.",
    heroSummary:
      "No token can be acquired through this website. The staged architecture shows where eligibility, documents, approval and settlement controls may apply if a future program is authorized.",
    sections: [
      s("prepare", "1 · Review approved information", "A future user would first receive current program, legal, risk and asset information appropriate to their jurisdiction. No document is assumed final today."),
      s("eligibility", "2 · Complete eligibility review", "Identity, entity, sanctions, jurisdiction and enhanced-diligence requirements would be configured for the final structure. A waitlist record would not satisfy them."),
      s("decision", "3 · Receive a controlled decision", "Approval, rejection, request for information and expiry would be explicit states. No automated marketing message would constitute acceptance or allocation."),
      s("future-action", "4 · Future execution stages", "Only after all approvals might documented payment, settlement and record-delivery steps become available. Methods, timing, quantities and technical delivery remain undefined and inactive."),
    ],
    ctas: [cta("Review eligibility controls", "/participation/eligibility"), cta("Register interest", "/waitlist", "secondary")],
    image: "tokenization",
  },
  {
    route: "/participation/discount-methodology",
    pdfAssignment: 30,
    kind: "participation",
    status: "planned",
    index: true,
    title: "Proposed 20% Discount Methodology | ReserveChain",
    description:
      "Understand the unapproved, non-binding 20% methodology concept and the controls required before any future use.",
    eyebrow: "Participation · Proposed methodology",
    heroTitle: "A named concept under review, with no current price or entitlement.",
    heroSummary:
      "The referenced 20% methodology is not final or active. No token price, benchmark, allocation, worked example or economic benefit is offered through this page.",
    sections: [
      s("status", "Methodology status", "The concept remains subject to final corporate structure, legal characterization, approved documentation and formal authorization. It may change materially or may not be adopted."),
      s("inputs", "Inputs would require definition", "Any methodology would need an approved reference basis, observation time, calculation rule, rounding treatment, currency treatment, exceptions and responsible reviewer."),
      s("governance", "Version and approval controls", "A future published method would identify version, effective date, scope, owner, approver and superseded versions. Marketing copy could not override the controlled record."),
      s("no-reservation", "No reservation or reliance", "Waitlist registration does not preserve a percentage, price, method, allocation or eligibility. Users should not make decisions based on an illustrative concept."),
    ],
    ctas: [cta("Read the participation overview", "/participation/overview"), cta("Review risks", "/legal/risk-disclosure", "secondary")],
    image: "enterprise",
  },
  {
    route: "/participation/eligibility",
    pdfAssignment: 31,
    kind: "participation",
    status: "planned",
    index: true,
    title: "Eligibility, KYC and KYB Architecture | ReserveChain",
    description:
      "Review planned identity, entity, AML, sanctions, jurisdiction and enhanced-diligence controls for any future participation.",
    eyebrow: "Participation · Planned controls",
    heroTitle: "Eligibility would be determined under final rules, not by a waitlist.",
    heroSummary:
      "The architecture supports configurable KYC, KYB, AML, sanctions and risk review. No person or entity is currently approved for future participation through this website.",
    sections: [
      s("individuals", "Individual review structure", "A future process may require identity, address, age, tax residence, jurisdiction, sanctions and risk information. Exact requirements depend on the final legal framework."),
      s("entities", "Entity review structure", "KYB may cover formation, registered office, business activity, ownership and control, authorized signatories and beneficial owners. Documents would be requested only through approved secure channels."),
      s("enhanced", "Risk-based diligence", "Source-of-funds, source-of-wealth, enhanced diligence or additional evidence may apply depending on risk and jurisdiction. Review states remain distinct from acceptance."),
      s("decisions", "Controlled outcomes", "Possible states include information required, in review, approved, declined, expired or suspended. Decisions may be revisited when facts, rules or risk change."),
    ],
    ctas: [cta("Review jurisdiction posture", "/participation/restricted-jurisdictions"), cta("Join the waitlist", "/waitlist", "secondary")],
    image: "verification",
  },
  {
    route: "/participation/restricted-jurisdictions",
    pdfAssignment: 32,
    kind: "participation",
    status: "prelaunch",
    index: true,
    title: "Restricted Jurisdictions | ReserveChain Prelaunch",
    description:
      "Understand ReserveChain’s current EU/EEA posture, sanctions controls and planned versioned jurisdiction-eligibility framework.",
    eyebrow: "Participation · Jurisdiction notice",
    heroTitle: "Website access, waitlist registration and future eligibility are different questions.",
    heroSummary:
      "ReserveChain does not currently intend to offer tokens to residents or persons located in the EU/EEA. Any future availability elsewhere remains subject to final rules, screening and approval.",
    sections: [
      s("distinctions", "Three separate states", "Accessing information does not establish eligibility. Registering interest does not create an entitlement, and any future eligibility would be decided separately under then-current rules."),
      s("configuration", "Versioned jurisdiction rules", "Country, residency, location, person type, sanctions and program restrictions are designed as configurable records with legal owner, effective state and review history."),
      s("sanctions", "Sanctions and prohibited persons", "Future controls would screen applicable sanctions and other legal restrictions. Circumvention, inaccurate self-certification or acting for another person may result in rejection or suspension."),
      s("changes", "Rules may change", "Jurisdiction posture can change with corporate structure, documentation, law, regulation or risk. A current website statement is not a future eligibility assurance."),
    ],
    ctas: [cta("Read legal disclosures", "/legal"), cta("Review eligibility architecture", "/participation/eligibility", "secondary")],
    image: "enterprise",
  },
  {
    route: "/waitlist",
    pdfAssignment: 33,
    kind: "participation",
    status: "prelaunch",
    index: true,
    title: "Join the ReserveChain Waitlist | Register Interest",
    description:
      "Submit a non-binding registration of interest for ReserveChain asset programs, enterprise services or institutional updates.",
    eyebrow: "Waitlist · Registration of interest",
    heroTitle: "Tell us what you want to understand — without reserving anything.",
    heroSummary:
      "The waitlist records contact, jurisdiction, participant type and interest area after disclosure acknowledgement. It is not an investment, purchase, asset reservation, price reservation or token allocation.",
    sections: [
      s("details", "Information we request", "The form collects name, email, country, participant type, interest area, organization context and intended use. Company fields appear only where relevant."),
      s("consent", "Consent and acknowledgement", "Submission requires privacy consent and acknowledgement of the full prelaunch disclosure. Optional communications preferences remain separate from required processing notices."),
      s("validation", "Safe submission handling", "Client guidance is paired with server validation, bounded input and rate controls. Production persistence requires an approved database, retention policy and access controls."),
      s("receipt", "Neutral confirmation", "A successful submission says: “Your registration of interest has been received.” It does not communicate qualification, priority, reservation or acceptance."),
    ],
    ctas: [cta("Review participation overview", "/participation/overview"), cta("Read privacy information", "/legal/privacy", "secondary")],
    image: "home",
  },
  {
    route: "/industrial-buyers",
    pdfAssignment: 34,
    kind: "market",
    status: "planned",
    index: true,
    title: "Industrial Buyers | Evidence-Led Procurement Architecture",
    description:
      "Explore a planned requirements, evidence, compliance and logistics workflow for institutional industrial-material enquiries.",
    eyebrow: "Industrial buyers · Planned workflow",
    heroTitle: "Procurement starts with specification and evidence requirements.",
    heroSummary:
      "ReserveChain is designing an inquiry-led pathway for qualified industrial buyers. No catalogue pricing, order, escrow, settlement, inventory availability or delivery promise is active.",
    sections: [
      s("requirements", "Define the requirement", "A future intake would capture material form, technical acceptance criteria, evidence expectations, quantity context, delivery jurisdiction and intended application without implying supply."),
      s("evidence", "Review the evidence pack", "Approved specifications, test outputs, provenance, packaging and control records could be assembled against a canonical asset identity. Pending fields stay visible before commercial discussion."),
      s("controls", "Compliance and counterparty review", "Entity, sanctions, end-use, export, jurisdiction and risk controls may apply. Exact requirements depend on the material, route and final operating structure."),
      s("logistics", "Planned fulfillment architecture", "Reservation, settlement, custody release, transport, insurance, customs and receipt would require approved providers and terms. The current site routes enquiries only."),
    ],
    ctas: [cta("Start an enterprise enquiry", "/contact"), cta("Explore industrial programs", "/assets/industrial-metals", "secondary")],
    image: "buyer",
  },
  {
    route: "/asset-owners",
    pdfAssignment: 35,
    kind: "enterprise",
    status: "planned",
    index: true,
    title: "Asset Owners & Originators | ReserveChain",
    description:
      "Explore the planned evidence-readiness and onboarding architecture for owners and originators of physical assets.",
    eyebrow: "Enterprise · Originator readiness",
    heroTitle: "Prepare the asset record before proposing a digital program.",
    heroSummary:
      "The proposed onboarding journey assesses identity, ownership, technical evidence, controls and operating feasibility. Submission does not guarantee onboarding, tokenization or access to capital.",
    sections: [
      s("fit", "Initial fit assessment", "The review begins with asset category, legal and physical identity, jurisdiction, ownership context, intended use and available documentation. Unsupported claims are not promoted into public records."),
      s("readiness", "Evidence-readiness workspace", "Originators can map identifiers, specifications, provenance, inspections, valuations, insurance and control evidence against required states. Gaps become tracked dependencies."),
      s("operating", "Custody and operating design", "The parties would assess segregation, movements, reporting, provider roles and exception handling before reserve or passport outputs are considered."),
      s("downstream", "Conditional downstream architecture", "Registry publication, passports, reserve eligibility and any future token program depend on independent review and approval. No outcome is promised by an enquiry."),
    ],
    ctas: [cta("Discuss an asset program", "/contact"), cta("Review verification framework", "/platform/verification", "secondary")],
    image: "originator",
  },
  {
    route: "/enterprise",
    pdfAssignment: 36,
    kind: "enterprise",
    status: "in-development",
    index: true,
    title: "Enterprise RWA Infrastructure Services | ReserveChain",
    description:
      "Explore ReserveChain’s proposed modular services for asset data, evidence workflows, passports, controls and reporting.",
    eyebrow: "Enterprise · Infrastructure services",
    heroTitle: "Build around the institution’s asset, evidence and control model.",
    heroSummary:
      "ReserveChain is developing modular enterprise architecture for asset programs and controlled records. The dashboard is illustrative and does not represent a deployed client environment.",
    sections: [
      s("discovery", "Requirements and control discovery", "Engagement would map assets, users, jurisdictions, evidence, workflows, integrations and reporting needs before a solution boundary is proposed."),
      s("modules", "Modular capabilities", "Potential modules include intake, Registry, passports, document controls, approvals, audit events, reserve reconciliation, portals and APIs. Each carries a separate maturity and dependency state."),
      s("delivery", "Deployment pathways", "Future options may include configured ReserveChain services or scoped licensed components. Hosting, support, data residency and responsibility allocation remain subject to agreement."),
      s("assurance", "Readiness before claims", "A demonstration can establish fit and gaps but not production readiness. Security review, integration testing, operating procedures and approvals precede any go-live decision."),
    ],
    ctas: [cta("Discuss enterprise requirements", "/contact"), cta("Explore licensing architecture", "/enterprise/licensing", "secondary")],
    image: "enterprise",
  },
  {
    route: "/enterprise/tokenization",
    pdfAssignment: 37,
    kind: "enterprise",
    status: "planned",
    index: true,
    title: "Enterprise Tokenization Services | Proposed Architecture",
    description:
      "Review a proposed enterprise engagement for asset-data readiness, legal dependencies, controls and future token-program architecture.",
    eyebrow: "Enterprise · Proposed service",
    heroTitle: "A token layer cannot repair an incomplete asset record.",
    heroSummary:
      "The proposed service begins with physical identity, rights, evidence and operating controls. ReserveChain does not currently issue tokens or promise fundraising, liquidity, settlement or launch outcomes.",
    sections: [
      s("assessment", "Asset and rights assessment", "A scoped review would map the physical or legal asset, ownership evidence, transfer constraints, valuation context and control feasibility before program design."),
      s("architecture", "Data and control architecture", "Canonical records, passports, approval paths, eligibility, transfer policy, reconciliation and reporting are designed as connected modules rather than standalone smart-contract features."),
      s("options", "Engagement options", "Possible pathways include design advisory, configuration, integration or licensed components. Availability, responsibilities, pricing and deliverables require a definitive enterprise agreement."),
      s("gates", "Approval gates", "Legal characterization, service providers, security testing, operating procedures and governance must reach approved states before any production program can be considered."),
    ],
    ctas: [cta("Start an enterprise conversation", "/contact"), cta("Review platform tokenization", "/platform/tokenization", "secondary")],
    image: "tokenization",
  },
  {
    route: "/enterprise/licensing",
    pdfAssignment: 38,
    kind: "enterprise",
    status: "planned",
    index: true,
    title: "Technology Licensing & White-Label Architecture | ReserveChain",
    description:
      "Explore planned configurable Registry, passport, workflow, reconciliation, portal and reporting modules for enterprises.",
    eyebrow: "Enterprise · Licensing in development",
    heroTitle: "A modular architecture that can be scoped to institutional boundaries.",
    heroSummary:
      "ReserveChain is evaluating licensing and white-label delivery models. No deployment, customer, uptime, certification or implementation outcome is currently claimed.",
    sections: [
      s("modules", "Scoped modules", "Potential modules cover canonical asset records, documents, approval workflow, Digital Asset Passports, reserve reconciliation, portals, audit history and controlled APIs."),
      s("models", "Proposed delivery models", "A configured platform path and a licensed-component path are being explored. Data control, hosting, branding, upgrades and support would be defined per approved engagement."),
      s("process", "Discovery to readiness", "The planned process moves through requirements, architecture, data mapping, control review, implementation, testing and readiness decision. A prototype is not treated as production deployment."),
      s("dependencies", "Enterprise dependencies", "Identity, security, integrations, legal permissions, data residency, operating ownership and service levels require client-specific resolution before launch."),
    ],
    ctas: [cta("Discuss a licensing use case", "/contact"), cta("View enterprise overview", "/enterprise", "secondary")],
    image: "licensing",
  },
  {
    route: "/strategy/future-of-rwa",
    pdfAssignment: 39,
    kind: "strategy",
    status: "in-development",
    index: true,
    title: "The Future of RWA Infrastructure | ReserveChain Strategy",
    description:
      "Read ReserveChain’s evidence-first thesis for physical assets, controlled data, scalable registries and responsibly staged digital infrastructure.",
    eyebrow: "Strategy · Evidence-led RWA",
    heroTitle: "The durable layer is not the token. It is the trusted asset record.",
    heroSummary:
      "ReserveChain’s strategy begins with industrial materials and builds reusable controls for identity, evidence, custody context, passports and reconciliation before possible digital participation.",
    sections: [
      s("thesis", "Physical assets remain central", "Digital infrastructure can improve accessibility and traceability only when the underlying asset, rights and evidence are clear. Interface confidence must not outrun source confidence."),
      s("starting-point", "A deliberate industrial starting point", "Copper Powder and Nickel Wire expose different batch, container, coil and technical schemas. They provide a demanding foundation for a general record architecture."),
      s("scale", "Scale through controlled schemas", "Future categories require their own identifiers, evidence, control and legal models. Reuse comes from shared governance and data primitives, not one generic asset template."),
      s("roadmap", "A dependency-led roadmap", "Corporate, legal, provider, evidence, security and operating milestones govern progression. Tokenization, participation and redemption remain downstream possibilities rather than assumed outcomes."),
    ],
    ctas: [cta("See how the platform works", "/platform/how-it-works"), cta("Explore future categories", "/assets/future-categories", "secondary")],
    image: "future",
  },
  {
    route: "/resources",
    pdfAssignment: 40,
    kind: "resource",
    status: "in-development",
    index: true,
    title: "ReserveChain Resources | Status-Aware Document Library",
    description:
      "Find approved ReserveChain platform, program, legal and enterprise resources with clear version and publication states.",
    eyebrow: "Resources · Controlled library",
    heroTitle: "A resource is public only when its version and status support publication.",
    heroSummary:
      "The library separates available, in-preparation, restricted and unavailable materials. It does not fabricate reports, events, research or downloadable files.",
    sections: [
      s("platform", "Platform and architecture", "Browse explanatory materials for infrastructure, technology, verification, custody, passports, reconciliation and planned lifecycle controls."),
      s("programs", "Asset-program resources", "Copper and Nickel materials are linked to canonical program and document records. Pending specifications and evidence remain labeled rather than filled from screenshots."),
      s("corporate", "Corporate and enterprise information", "Development status, governance architecture, enterprise pathways and approved announcements are organized by audience and publication state."),
      s("legal", "Legal and participation material", "Legal notices, risk disclosure, privacy, terms, restrictions and participation documents use separate approval controls and legal-review ownership."),
    ],
    ctas: [cta("Browse documentation", "/resources/documentation"), cta("Read legal disclosures", "/legal", "secondary")],
    image: "enterprise",
  },
  {
    route: "/resources/documentation",
    pdfAssignment: 41,
    kind: "resource",
    status: "in-development",
    index: true,
    title: "Documentation Library | ReserveChain",
    description:
      "Browse the planned versioned library for platform, asset, evidence, custody, reserves, enterprise, participation and legal documentation.",
    eyebrow: "Resources · Versioned documentation",
    heroTitle: "Documents retain source, version, owner, approval and publication context.",
    heroSummary:
      "The documentation model is built to show what is available, what is pending and what is restricted without presenting a placeholder as an approved file.",
    sections: [
      s("taxonomy", "Document taxonomy", "Planned categories include platform, assets, certificates, verification, custody, reserves, compliance, enterprise, participation, policy and legal content."),
      s("version", "Version control", "Each record can capture title, type, version, effective date, owner, approver, related asset, language and supersession relationship. Public download depends on publication status."),
      s("access", "Access and availability", "Public, participant, reviewer and administrative access are separate scopes. Unavailable documents show a reasoned state such as in preparation, pending approval or not published."),
      s("translations", "Translation review", "Language variants are independent content records. Legal translations cannot inherit approval from English and remain unpublished until reviewed by an authorized legal owner."),
    ],
    ctas: [cta("Check Whitepaper status", "/resources/whitepaper"), cta("Browse resource hub", "/resources", "secondary")],
    image: "passport",
  },
  {
    route: "/resources/whitepaper",
    pdfAssignment: 42,
    kind: "resource",
    status: "not-yet-published",
    index: true,
    title: "ReserveChain Whitepaper | In Preparation",
    description:
      "Review the planned ReserveChain whitepaper scope and publication status; no approved download is currently available.",
    eyebrow: "Whitepaper · In preparation",
    heroTitle: "The whitepaper is not yet published.",
    heroSummary:
      "A controlled publication workflow will connect the final document to its version, approval date and legal status. Reference-image content is not treated as approved whitepaper text.",
    sections: [
      s("scope", "Planned scope", "The working outline covers the physical-asset thesis, program model, evidence architecture, Registry, passports, custody framework, reconciliation, technology, governance and risks."),
      s("dependencies", "Publication dependencies", "Corporate and legal structure, approved asset information, provider arrangements and technical decisions must be reflected accurately before release."),
      s("versioning", "Controlled release", "A future download will identify version, date, publication state and superseded editions. Draft files and extracted reference material remain inaccessible."),
      s("notification", "Status notification", "Users may register for general updates without receiving priority, allocation or assurance that a whitepaper or program will launch."),
    ],
    ctas: [cta("Register for updates", "/waitlist"), cta("Browse documentation", "/resources/documentation", "secondary")],
    image: "enterprise",
  },
  {
    route: "/resources/investor-presentation",
    pdfAssignment: 43,
    kind: "resource",
    status: "not-yet-published",
    index: true,
    title: "Investor Presentation | ReserveChain Publication Status",
    description:
      "Check the approval and publication status of ReserveChain’s planned institutional presentation; no approved deck is currently available.",
    eyebrow: "Resource · Awaiting approved publication",
    heroTitle: "One controlled presentation, published only when its claims are supportable.",
    heroSummary:
      "The future presentation will be versioned and evidence-aware. Reference figures, forecasts, team profiles, partners and market claims are excluded unless formally approved.",
    sections: [
      s("audience", "Institutional review context", "The planned deck will explain the physical-asset thesis, initial programs, platform controls, development stage, dependencies and material risks in a concise review format."),
      s("claim-control", "Claims linked to sources", "Asset, provider, legal, technical and financial statements require an approved source and publication owner. Unsupported screenshot content does not enter the deck."),
      s("version", "Version and availability", "Only the current approved edition will be offered for download, with earlier editions marked superseded. The present state is not yet published."),
      s("participation", "No solicitation through the deck", "A future presentation will not override definitive documentation or eligibility controls. Registering interest remains non-binding."),
    ],
    ctas: [cta("Review development status", "/development-status"), cta("Register interest", "/waitlist", "secondary")],
    image: "enterprise",
  },
  {
    route: "/resources/faq",
    pdfAssignment: 44,
    kind: "resource",
    status: "prelaunch",
    index: true,
    title: "ReserveChain FAQ | Platform, Assets and Prelaunch Status",
    description:
      "Find status-grounded answers about ReserveChain’s platform, asset programs, evidence, participation, enterprise services and legal posture.",
    eyebrow: "Resources · Frequently asked questions",
    heroTitle: "Direct answers, bounded by what is approved today.",
    heroSummary:
      "FAQ answers draw from central status and legal content. They describe proposed workflows carefully and do not turn future architecture into current availability.",
    sections: [
      s("platform", "Platform and evidence", "Questions explain canonical records, independent verification architecture, custody plans, passports and reserve reconciliation while distinguishing demos from operational services."),
      s("assets", "Initial asset programs", "Copper Powder and Nickel Wire questions focus on schema, documentation and pending evidence rather than invented specifications, reserve amounts or pricing."),
      s("participation", "Participation and eligibility", "Answers clarify that no tokens are offered or sold, waitlist registration creates no entitlement and future eligibility would require separate review."),
      s("enterprise", "Enterprise and support", "Organizations can understand the proposed engagement path, data requirements, module maturity and how to route an enquiry securely."),
    ],
    ctas: [cta("Browse documentation", "/resources/documentation"), cta("Contact support", "/support", "secondary")],
    image: "passport",
  },
  {
    route: "/legal/risk-disclosure",
    pdfAssignment: 45,
    kind: "legal",
    status: "prelaunch",
    index: true,
    title: "Risk Disclosure | ReserveChain",
    description:
      "Review material development, asset, evidence, provider, technology, legal, jurisdiction, participation and redemption risks.",
    eyebrow: "Legal · Risk disclosure",
    heroTitle: "Development-stage infrastructure and physical assets carry material uncertainty.",
    heroSummary:
      "This disclosure distinguishes present development risks from risks that might apply to a future approved program. It is not exhaustive or a substitute for professional advice.",
    sections: [
      s("development", "Development and corporate risk", "ReserveChain is in pre-incorporation and prelaunch development. Structures, services, programs, counterparties and timelines may change, be delayed or not proceed."),
      s("asset", "Physical asset and evidence risk", "Identity, quality, condition, provenance, ownership, valuation, custody, insurance and liquidity may be uncertain, incomplete, disputed or change over time."),
      s("technology", "Technology and operational risk", "Software defects, cyber incidents, integration failures, key or identity compromise, data errors, provider failures and reconciliation exceptions may impair a future service."),
      s("legal", "Legal and jurisdiction risk", "Classification, restrictions, tax, sanctions, eligibility and required documentation can differ by person and place and may change. No MiCA-compliance claim is made."),
      s("future", "Possible future participation risk", "If a program is ever approved, transfer, liquidity, loss, settlement, custody and redemption risks may apply. No current token, return, ownership right or exit is promised."),
    ],
    ctas: [cta("Read legal hub", "/legal"), cta("Review development status", "/development-status", "secondary")],
    image: "verification",
  },
  {
    route: "/legal/anti-fraud",
    pdfAssignment: 46,
    kind: "legal",
    status: "prelaunch",
    index: true,
    title: "Anti-Fraud Notice | Verify ReserveChain Communications",
    description:
      "Recognize impersonation, phishing, payment, allocation, document and support scams that misuse the ReserveChain name.",
    eyebrow: "Legal · Security notice",
    heroTitle: "No one can sell or reserve a ReserveChain token through this website.",
    heroSummary:
      "ReserveChain is not offering or selling tokens. Treat urgent payment requests, guaranteed access, private allocations and unverified documents as warning signs.",
    sections: [
      s("warning-signs", "Common warning signs", "Be cautious of urgency, secrecy, guaranteed returns, exclusive allocation, crypto-address payments, remote-access requests, unofficial downloads and requests to bypass eligibility controls."),
      s("verify", "Verify the channel", "Begin from this website’s current Contact and Legal pages, inspect the domain carefully and confirm a request before sharing information or opening files. Do not rely on forwarded contact details."),
      s("documents", "Validate documents and records", "A logo, certificate image, Passport screenshot or contract address is not proof. Use controlled publication status and approved record links when available."),
      s("report", "Preserve and report", "Do not engage further or send funds. Preserve headers, URLs, wallet addresses and screenshots, then route a report through the approved support channel and relevant authorities where appropriate."),
    ],
    ctas: [cta("Contact support", "/support"), cta("Read Security architecture", "/platform/security", "secondary")],
    image: "verification",
  },
  {
    route: "/legal",
    pdfAssignment: 47,
    kind: "legal",
    status: "prelaunch",
    index: true,
    title: "Legal & Disclosures | ReserveChain",
    description:
      "Access ReserveChain’s prelaunch operator status, risk, anti-fraud, privacy, terms, restrictions and legal-document controls.",
    eyebrow: "Legal · Central disclosure hub",
    heroTitle: "Legal status should be visible before participation language.",
    heroSummary:
      "ReserveChain is in Swiss pre-incorporation and prelaunch development. This hub organizes current notices and identifies documents that remain in preparation or subject to final approval.",
    sections: [
      s("status", "Current operator and project status", "The final Swiss corporate and contractual structure is not yet complete. Approved operator identity and service details must be inserted before production launch."),
      s("no-offer", "No token offer or sale", "No tokens are offered, sold, issued, allocated, tradable or redeemable through this website. Registration of interest creates no reservation or entitlement."),
      s("documents", "Controlled legal documents", "Terms, privacy, risk, restrictions and future definitive documents have independent versions, owners, review states and effective dates."),
      s("jurisdiction", "Jurisdiction and eligibility", "ReserveChain does not currently intend to offer tokens to residents or persons located in the EU/EEA. Any future availability remains subject to final rules and screening."),
      s("third-parties", "Third-party and asset information", "Future provider or asset information may originate from controlled external sources. Publication must identify limitations and does not eliminate independent review."),
    ],
    ctas: [cta("Read risk disclosure", "/legal/risk-disclosure"), cta("Review Terms", "/legal/terms", "secondary")],
    image: "enterprise",
  },
  {
    route: "/legal/privacy",
    pdfAssignment: 48,
    kind: "legal",
    status: "planned",
    index: true,
    title: "Privacy Notice | ReserveChain",
    description:
      "Review the prelaunch privacy architecture for enquiries, waitlist data, purposes, retention, processors, transfers, rights and security.",
    eyebrow: "Legal · Privacy notice in development",
    heroTitle: "Collect only what the prelaunch interaction requires.",
    heroSummary:
      "This working notice describes the intended data-handling structure. The actual controller identity, processors, transfers and jurisdiction-specific terms require final legal approval.",
    sections: [
      s("data", "Data categories", "Prelaunch forms may collect identity and contact details, country, organization, participant type, interest, intended use, consent records and technical anti-abuse information."),
      s("purpose", "Purpose and lawful basis", "Data is intended for enquiry handling, registration-of-interest administration, requested updates, security and legal compliance. Production lawful bases must be confirmed by counsel."),
      s("sharing", "Processors and transfers", "Hosting, communications, security and future compliance providers may process limited data under approved agreements. No provider or transfer mechanism is named before selection."),
      s("retention", "Retention and rights", "Records should be retained only for approved purposes and periods. Access, correction, deletion, objection and other rights depend on applicable law and verified identity."),
      s("translations", "Language control", "English is the working legal source. Spanish and Italian legal text remains English fallback until a separately reviewed translation is approved for publication."),
    ],
    ctas: [cta("Read legal hub", "/legal"), cta("Contact privacy support", "/contact", "secondary")],
    image: "enterprise",
  },
  {
    route: "/legal/terms",
    pdfAssignment: 49,
    kind: "legal",
    status: "planned",
    index: true,
    title: "Website Terms of Use | ReserveChain",
    description:
      "Review the working terms for ReserveChain website access, information limits, acceptable use, intellectual property and portal previews.",
    eyebrow: "Legal · Terms in development",
    heroTitle: "Website information is not an offering or an approved asset record.",
    heroSummary:
      "These working terms describe the intended boundaries of the prelaunch website. Final operator, governing law, liability and effective terms require legal approval.",
    sections: [
      s("use", "Informational use", "The site explains a project in development and contains illustrative interfaces and data. It does not provide investment, legal, tax, technical or suitability advice."),
      s("no-offer", "No offer, reservation or entitlement", "No page, waitlist response, portal preview or document status creates a token offer, sale, allocation, asset reservation, price reservation or future right."),
      s("records", "Asset and third-party information", "Published data may be incomplete, pending, illustrative or supplied by future third parties. Users must read visible status, source and limitation labels."),
      s("acceptable", "Acceptable use and IP", "Users may not interfere with the service, misrepresent records, scrape protected areas, bypass controls or misuse ReserveChain branding. Rights and permitted use require final wording."),
      s("changes", "Availability and changes", "Pages, features and information may change, be withdrawn or remain unavailable. Portal and transaction functions are inactive unless expressly activated under approved terms."),
    ],
    ctas: [cta("Read privacy notice", "/legal/privacy"), cta("View Anti-Fraud Notice", "/legal/anti-fraud", "secondary")],
    image: "enterprise",
  },
  {
    route: "/support",
    pdfAssignment: 50,
    kind: "support",
    status: "prelaunch",
    index: true,
    title: "ReserveChain Support | Guidance and Enquiry Routing",
    description:
      "Find help for platform information, asset programs, documents, enterprise enquiries, security reports and portal previews.",
    eyebrow: "Support · Prelaunch assistance",
    heroTitle: "Find the right guidance without sharing sensitive information.",
    heroSummary:
      "Support currently provides documentation and enquiry routing. Account, transaction, custody and redemption support functions are not active.",
    sections: [
      s("topics", "Support topics", "Guidance covers platform architecture, initial programs, evidence status, resources, waitlist records, enterprise enquiries, portal previews and legal notices."),
      s("self-service", "Start with controlled information", "FAQ, development status, documentation and legal pages provide the current approved explanation. Screenshots or third-party messages should not override them."),
      s("security", "Security and fraud reports", "Suspected impersonation, phishing or payment requests should follow the Anti-Fraud workflow. Preserve evidence and avoid sending funds or sensitive credentials."),
      s("requests", "Route a request", "Use the Contact form with the minimum necessary context. Receipt does not promise a response time, operational service or future program access."),
    ],
    ctas: [cta("Browse FAQ", "/resources/faq"), cta("Submit an enquiry", "/contact", "secondary")],
    image: "enterprise",
  },
  {
    route: "/portal",
    pdfAssignment: 51,
    kind: "portal",
    status: "inactive",
    index: false,
    title: "Participant Portal Preview | ReserveChain",
    description:
      "Preview the read-only architecture for profile, eligibility, documents, passports, notices, reserve information and planned future modules.",
    eyebrow: "Portal preview · PLANNED / INACTIVE",
    heroTitle: "Institutional account architecture without fake holdings or credentials.",
    heroSummary:
      "This preview demonstrates navigation and controlled states only. Sign-in, eligibility, financial, transaction and redemption functions are disabled.",
    sections: [
      s("profile", "Profile and security", "The future shell anticipates organization context, authorized users, session security, MFA readiness and communication preferences without exposing demo credentials."),
      s("eligibility", "Eligibility and documents", "A participant could review KYC/KYB state, information requests, approved notices and versioned documents. Waitlist status would remain separate."),
      s("assets", "Programs, passports and reserves", "Available-program, Passport and reserve panels read from canonical approved records. Demo cards are clearly illustrative and do not represent holdings."),
      s("future", "Inactive future modules", "Holdings, transactions and redemption access remain disabled behind feature flags. Activation would require legal, compliance, asset and technical approvals."),
    ],
    ctas: [cta("Review participation status", "/participation/overview"), cta("Preview redemption architecture", "/portal/redemption", "secondary")],
    image: "passport",
  },
  {
    route: "/registry",
    kind: "registry",
    status: "illustrative-demo",
    index: true,
    title: "Public Asset Registry Demo | ReserveChain",
    description:
      "Search illustrative Copper Powder and Nickel Wire records by program, record type and controlled evidence or publication state.",
    eyebrow: "Public Registry · ILLUSTRATIVE / DEMO DATA",
    heroTitle: "Trace each public field back to one canonical record.",
    heroSummary:
      "The Registry demonstrates searchable, filterable records for one Copper container and one Nickel coil. Neither record represents owned, available, verified, held or tokenized material.",
    sections: [
      s("search", "Search and filters", "Filter by asset class, program, record type, verification, custody, passport, tokenization, publication and current/future distinction. Status filters do not infer missing evidence."),
      s("records", "Material-specific records", "Copper exposes lot, batch and container structure; Nickel adds coil and diameter-aware fields. Both preserve pending technical values visibly."),
      s("publication", "Controlled public projection", "Only fields permitted by a record’s publication state appear publicly. Internal notes, restricted documents and unapproved values remain outside the projection."),
      s("relationships", "Connected evidence surfaces", "Record detail links to documents, timeline, verification and custody histories, reserve state and a local illustrative Passport drawn from the same source."),
    ],
    ctas: [cta("Open Copper demo record", "/registry/assets/RC-DEMO-CU-001"), cta("Open Nickel demo record", "/registry/assets/RC-DEMO-NI-001", "secondary")],
    image: "passport",
  },
  {
    route: "/registry/assets/[assetId]",
    kind: "registry",
    status: "illustrative-demo",
    index: true,
    title: "Illustrative Asset Registry Record | ReserveChain",
    description:
      "Inspect a canonical illustrative asset record with technical fields, evidence links, status histories, Passport and publication timeline.",
    eyebrow: "Registry record · ILLUSTRATIVE / DEMO DATA",
    heroTitle: "One asset identity, with every evidence state kept distinct.",
    heroSummary:
      "The route resolves a canonical Copper container or Nickel coil record. Dynamic identifiers shown in the demo do not correspond to live assets or blockchain entries.",
    sections: [
      s("identity", "Asset and program identity", "The record connects program, lot, batch and container or coil references to a material-specific schema. Illustrative identifiers remain labeled at page and field level."),
      s("evidence", "Evidence and document links", "Verification, provenance, custody, valuation, insurance and certificate records appear with source and status context. No pending record is represented as an approved outcome."),
      s("reserve-passport", "Reserve and Passport relationship", "Reserve state and the local Passport link are projections of the same record. Both preserve inactive tokenization and redemption states."),
      s("timeline", "Publication and audit timeline", "Events show creation, review, approval and publication transitions in sequence. Demo history illustrates governance without claiming production immutability."),
    ],
    ctas: [cta("Open linked Passport", "/passports/RC-DAP-DEMO-CU-001"), cta("Return to Registry", "/registry", "secondary")],
    image: "passport",
  },
  {
    route: "/passports/[passportId]",
    kind: "passport",
    status: "illustrative-demo",
    index: true,
    title: "Illustrative Digital Asset Passport Record | ReserveChain",
    description:
      "Review an illustrative Passport with physical identity, technical fields, provenance, evidence, status history, QR and document links.",
    eyebrow: "Digital Asset Passport · ILLUSTRATIVE / DEMO DATA",
    heroTitle: "A public asset identity that carries its limitations with it.",
    heroSummary:
      "The Passport resolves a local demo record and keeps technical, provenance, verification, custody, valuation, insurance, reserve and tokenization states separate.",
    sections: [
      s("identity", "Identity and technical structure", "Program and physical-form fields connect to a material-specific lot, batch and container or coil hierarchy. Unknown specifications remain pending."),
      s("evidence", "Provenance and evidence", "Documents and history show relationships and statuses, not blanket assurance. Restricted or unavailable items display a controlled state rather than a broken claim."),
      s("references", "QR and technical reference", "The QR resolves only to this local Passport URL. Any blockchain reference remains an inactive placeholder until approved technical and legal configuration exists."),
      s("changes", "Download and change history", "A downloadable demo captures the current public projection, and the timeline explains controlled changes. Neither function certifies the underlying asset."),
    ],
    ctas: [cta("View Registry record", "/registry/assets/RC-DEMO-CU-001"), cta("Learn about Passports", "/platform/digital-asset-passports", "secondary")],
    image: "passport",
  },
  {
    route: "/admin",
    kind: "internal",
    status: "illustrative-demo",
    index: false,
    title: "Admin & CMS Demonstration | ReserveChain",
    description:
      "Internal noindex demonstration of canonical records, approvals, publication, feature flags and append-only audit history.",
    eyebrow: "Internal demonstration · Noindex",
    heroTitle: "Create once, review explicitly, publish through controlled state.",
    heroSummary:
      "The demo follows an illustrative Copper batch from Draft through review and publication so public Registry, Passport and program views share the same record.",
    sections: [
      s("content", "Canonical administration", "The concept covers pages, navigation, languages, programs, lots, batches, containers, coils, evidence records, documents, legal notices and SEO."),
      s("workflow", "Review and publication", "Separate roles create, submit, review, approve and publish. Invalid transitions and unsupported positive evidence labels are rejected."),
      s("audit", "Append-only audit display", "Structured events capture actor role, action, previous state, resulting state and a hash link. Normal controls cannot edit or delete historical rows."),
      s("flags", "Feature and mode controls", "Portal, redemption, tokenization, reserve and admin visibility remain environment-aware feature flags with safe inactive defaults."),
    ],
    ctas: [cta("Open public Registry", "/registry"), cta("View governance model", "/governance", "secondary")],
    image: "enterprise",
  },
  {
    route: "/maintenance",
    kind: "system",
    status: "inactive",
    index: false,
    title: "ReserveChain Platform Status | Maintenance",
    description:
      "A noindex service-state page for planned maintenance or controlled prelaunch unavailability.",
    eyebrow: "Platform status",
    heroTitle: "This experience is temporarily unavailable.",
    heroSummary:
      "The maintenance state preserves legal status, approved contact routing and a safe retry path without exposing technical diagnostics or incomplete content.",
    sections: [
      s("scope", "Controlled unavailability", "The page distinguishes planned maintenance, prelaunch mode and unexpected service interruption using an environment-provided message."),
      s("data", "No data implication", "Unavailability does not change asset, evidence, participation or program status. Cached interface values are not substituted."),
      s("security", "Safe diagnostics", "Public messaging omits stack traces, provider details, secrets and internal identifiers while retaining an incident reference where approved."),
    ],
    ctas: [cta("Review legal status", "/legal"), cta("Contact support", "/support", "secondary")],
    image: "enterprise",
  },
] as const;

export const PAGE_CONTENT_BY_ROUTE = Object.fromEntries(
  PAGE_DEFINITIONS.map((page) => [page.route, page]),
) as unknown as Readonly<Record<PageRoute, PageDefinition>>;

export const PUBLIC_PAGE_DEFINITIONS = PAGE_DEFINITIONS.filter(
  (page) => page.kind !== "internal" && page.kind !== "system",
);

const dynamicRouteMatches = (template: string, route: string): boolean => {
  if (!template.includes("[")) return template === route;
  const escaped = template
    .split("/")
    .map((segment) =>
      segment.startsWith("[") && segment.endsWith("]")
        ? "[^/]+"
        : segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    )
    .join("/");
  return new RegExp(`^${escaped}$`).test(route);
};

export const getPageDefinition = (route: string): PageDefinition | undefined =>
  PAGE_DEFINITIONS.find((page) => dynamicRouteMatches(page.route, route));

const PAGE_IMAGE_OVERRIDES: Partial<Readonly<Record<PageRoute, PageImageKey>>> = {
  "/about": "institutional",
  "/development-status": "dashboard",
  "/governance": "document",
  "/news": "institutional",
  "/contact": "institutional",
  "/platform/infrastructure": "dashboard",
  "/portal/redemption": "dashboard",
  "/participation/overview": "institutional",
  "/participation/discount-methodology": "home",
  "/participation/restricted-jurisdictions": "institutional",
  "/enterprise": "dashboard",
  "/resources": "document",
  "/resources/documentation": "document",
  "/resources/whitepaper": "document",
  "/resources/investor-presentation": "document",
  "/resources/faq": "institutional",
  "/legal/risk-disclosure": "institutional",
  "/legal/anti-fraud": "institutional",
  "/legal": "institutional",
  "/legal/privacy": "institutional",
  "/legal/terms": "institutional",
  "/support": "institutional",
  "/admin": "dashboard",
  "/maintenance": "institutional",
};

export const getPageImage = (
  page: Pick<PageDefinition, "image" | "route">,
): PageImage => {
  const imageKey = PAGE_IMAGE_OVERRIDES[page.route] ?? page.image;
  return PAGE_IMAGE_LIBRARY[imageKey];
};

/**
 * Intended for QA scripts and tests. It throws on content drift rather than
 * allowing a missing assignment or duplicated metadata to reach production.
 */
export const validatePageArchitecture = (): true => {
  if (PDF_ASSIGNMENT_ROUTES.length !== 51) {
    throw new Error(`Expected exactly 51 PDF assignment routes; found ${PDF_ASSIGNMENT_ROUTES.length}.`);
  }

  const assignments = PAGE_DEFINITIONS.filter((page) => page.pdfAssignment !== undefined);
  if (assignments.length !== 51) {
    throw new Error(`Expected exactly 51 assignment definitions; found ${assignments.length}.`);
  }

  const assignedRoutes = new Set(assignments.map((page) => page.route));
  for (const route of PDF_ASSIGNMENT_ROUTES) {
    if (!assignedRoutes.has(route)) throw new Error(`Missing PDF assignment content for ${route}.`);
  }

  const assignmentNumbers = assignments.map((page) => page.pdfAssignment);
  for (let number = 1; number <= 51; number += 1) {
    if (!assignmentNumbers.includes(number)) throw new Error(`Missing PDF assignment number ${number}.`);
  }

  const unique = (values: readonly string[], label: string): void => {
    if (new Set(values).size !== values.length) throw new Error(`${label} values must be unique.`);
  };

  unique(PAGE_DEFINITIONS.map((page) => page.route), "Route");
  unique(PUBLIC_PAGE_DEFINITIONS.map((page) => page.title), "Public page title");
  unique(PUBLIC_PAGE_DEFINITIONS.map((page) => page.description), "Public meta description");

  for (const page of PAGE_DEFINITIONS) {
    if (page.sections.length < 3 || page.sections.length > 5) {
      throw new Error(`${page.route} must contain 3–5 substantive sections.`);
    }
    if (page.ctas.length === 0) throw new Error(`${page.route} requires at least one compliant CTA.`);
    if (!(page.image in PAGE_IMAGE_LIBRARY)) throw new Error(`${page.route} has no image mapping.`);
  }

  const navigableRoutes = new Set(PAGE_DEFINITIONS.map((page) => page.route));
  const navigationLinks = [
    ...flattenNavigation(PRIMARY_NAVIGATION),
    ...flattenNavigation(FOOTER_NAVIGATION),
  ];
  for (const item of navigationLinks) {
    if (!navigableRoutes.has(item.href as PageRoute)) {
      throw new Error(`Navigation link ${item.label} points to undefined route ${item.href}.`);
    }
  }

  return true;
};

validatePageArchitecture();
