/* eslint-disable @next/next/no-img-element -- Generated media ships as explicit responsive AVIF crops with fixed dimensions. */
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Database,
  FileKey2,
  Fingerprint,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import { AuditTimeline } from "@/components/ui/AuditTimeline";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { PageMediaStory } from "@/components/ui/PageMediaStory";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { Lifecycle } from "@/components/ui/Lifecycle";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { ReserveSnapshot } from "@/components/ui/ReserveSnapshot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getPageDefinition } from "@/lib/content/pages";
import {
  CANONICAL_IDS,
  assetPrograms,
  auditEvents,
  documents,
  passports,
  registryRecords,
  reserveSnapshots,
} from "@/lib/data/canonical";

const page = getPageDefinition("/")!;

const trustPillars = [
  {
    icon: Fingerprint,
    title: "Physical identity",
    body: "Asset identity and provenance begin before any digital projection.",
  },
  {
    icon: ScanSearch,
    title: "Independent evidence",
    body: "Sources and review decisions remain attributable and separate.",
  },
  {
    icon: LockKeyhole,
    title: "Custody framework",
    body: "Planned segregation and release controls preserve identifier continuity.",
  },
  {
    icon: FileKey2,
    title: "Digital Asset Passports",
    body: "Approved fields, documents and limitations travel together.",
  },
  {
    icon: Database,
    title: "Controlled reconciliation",
    body: "Reserve views inherit source state instead of inferring certainty.",
  },
] as const;

const futureCategories = [
  {
    title: "Precious metals",
    image:
      "/images/generated/future-assets/future-precious-metals-illustrative-card.avif",
  },
  {
    title: "Gemstones",
    image:
      "/images/generated/future-assets/future-gemstones-illustrative-card.avif",
  },
  {
    title: "Energy assets",
    image:
      "/images/generated/future-assets/future-energy-assets-illustrative-card.avif",
  },
  {
    title: "Real estate",
    image:
      "/images/generated/future-assets/future-real-estate-illustrative-card.avif",
  },
  {
    title: "Art & collectibles",
    image:
      "/images/generated/future-assets/future-art-collectibles-illustrative-card.avif",
  },
  {
    title: "Other future assets",
    image:
      "/images/generated/future-assets/future-other-assets-illustrative-card.avif",
  },
] as const;

const developmentPreview = [
  ["Public working draft", "completed"],
  ["Canonical data layer", "completed"],
  ["Asset onboarding", "awaiting_information"],
  ["Independent verification", "planned"],
  ["Custody arrangements", "awaiting_approval"],
  ["Tokenization", "inactive"],
  ["Proof of Reserves", "inactive"],
  ["Physical redemption", "inactive"],
] as const;

export function HomePage() {
  const initialPrograms = assetPrograms.filter(
    (program) => program.scope === "current",
  );
  const copperPassport = passports.find(
    (passport) => passport.passportId === CANONICAL_IDS.passport.copper,
  );
  const copperReserve = reserveSnapshots.find(
    (snapshot) => snapshot.id === CANONICAL_IDS.reserve.copper,
  );
  const copperAudit = auditEvents.filter(
    (event) => event.recordId === CANONICAL_IDS.registry.copper,
  );

  return (
    <div className="home-page">
      <section className="hero">
        <picture className="hero__media">
          <source
            media="(max-width: 640px)"
            type="image/avif"
            srcSet="/images/generated/hero-archetypes/ecosystem-multi-asset-hero-mobile.avif"
          />
          <source
            media="(max-width: 640px)"
            type="image/webp"
            srcSet="/images/generated/hero-archetypes/ecosystem-multi-asset-hero-mobile.webp"
          />
          <source
            type="image/avif"
            srcSet="/images/generated/hero-archetypes/ecosystem-multi-asset-hero-wide.avif"
          />
          <img
            src="/images/generated/hero-archetypes/ecosystem-multi-asset-hero-wide.webp"
            alt=""
            width="1920"
            height="1080"
            fetchPriority="high"
          />
        </picture>
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">
              Building evidence infrastructure for real-world assets
            </span>
            <h1>
              Physical assets first.{" "}
              <span className="hero__accent">Evidence at every step.</span>
            </h1>
            <p className="lead">
              ReserveChain is developing a Swiss-oriented infrastructure layer
              for physical industrial assets, independent evidence, provenance,
              controlled records and future digital workflows.
            </p>
            <div className="hero__actions">
              <Link className="button button-primary" href="/assets">
                Explore assets <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                className="button button-secondary"
                href="/platform/how-it-works"
              >
                How ReserveChain works
              </Link>
            </div>
            <div className="hero__meta">
              <StatusBadge status="in_development" />
              <StatusBadge status="no_token_offering" label="No token offering" />
              <span className="badge">Swiss pre-incorporation</span>
            </div>
          </div>
        </div>
        <p className="hero__caption">
          Illustrative multi-asset composition — not evidence of assets,
          reserves, custody or availability.
        </p>
      </section>

      <section className="hero-trust" aria-label="ReserveChain trust architecture">
        <div className="container hero-trust__grid">
          {trustPillars.map(({ icon: Icon, title, body }) => (
            <article className="hero-trust__item" key={title}>
              <span className="hero-trust__icon">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="container hero-trust__status">
          <span>Two illustrative initial material programs</span>
          <span>One canonical record architecture</span>
          <span>Prelaunch controls visible by design</span>
          <Link href="/development-status">
            View platform status <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-compact home-submodule">
        <div className="container">
          <DisclosurePanel compact />
        </div>
      </section>

      <section className="section surface-band home-composite">
        <div className="container">
          <SectionHeading
            eyebrow="Initial asset programs"
            title="Two material-specific evidence structures."
            description="Copper Powder and Nickel Wire begin with different technical schemas, while sharing one controlled publication and audit architecture."
          />
          <DemoDataBanner />
          <div className="grid grid-2" style={{ marginTop: "1rem" }}>
            {initialPrograms.map((program) => (
              <ProgramCard program={program} key={program.id} />
            ))}
          </div>
          <div className="home-submodule">
            <SectionHeading
              eyebrow="Physical to digital"
              title="Tokenization is downstream of evidence."
              description="The lifecycle makes dependencies visible. Proposed participation and redemption cannot become active until the upstream legal, asset, evidence and custody controls are approved."
            />
            <Lifecycle />
          </div>
        </div>
      </section>

      <section
        className="section home-evidence-composite"
        aria-label="Evidence applications"
      >
        <div className="container">
          <div className="home-composite">
            <div className="home-submodule">
              <SectionHeading
                eyebrow="Digital Asset Passport"
                title="One identity, with every limitation attached."
                description="The sample Passport links technical structure, documents and status history without implying a certificate, live blockchain record or approved reserve."
              />
              <DemoDataBanner />
              {copperPassport ? (
                <div className="dashboard" style={{ marginTop: "1rem" }}>
                  <header className="dashboard__header">
                    <div>
                      <span className="eyebrow">
                        Illustrative public projection
                      </span>
                      <h2 className="dashboard__title">
                        {copperPassport.passportId}
                      </h2>
                    </div>
                    <StatusBadge status={copperPassport.evidenceState} />
                  </header>
                  <div className="dashboard__body">
                    <div className="dashboard-grid">
                      <article className="dashboard-panel">
                        <h3>Identity hierarchy</h3>
                        <dl className="record-list">
                          <div>
                            <dt>Asset ID</dt>
                            <dd className="mono">{copperPassport.assetId}</dd>
                          </div>
                          <div>
                            <dt>Lot</dt>
                            <dd className="mono">{copperPassport.lotId}</dd>
                          </div>
                          <div>
                            <dt>Batch</dt>
                            <dd className="mono">{copperPassport.batchId}</dd>
                          </div>
                          <div>
                            <dt>Container</dt>
                            <dd className="mono">
                              {copperPassport.containerId}
                            </dd>
                          </div>
                        </dl>
                      </article>
                      <article className="dashboard-panel">
                        <h3>Evidence sections</h3>
                        <div className="status-stack">
                          {copperPassport.sections.slice(0, 6).map((section) => (
                            <div className="status-row" key={section.key}>
                              <span>{section.label}</span>
                              <StatusBadge status={section.evidenceState} />
                            </div>
                          ))}
                        </div>
                        <Link
                          className="card__link"
                          href={`/passports/${copperPassport.passportId}`}
                        >
                          Open Passport{" "}
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </article>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="home-submodule">
              <SectionHeading
                eyebrow="Public Asset Registry"
                title="Searchable identities, not unsupported inventory."
                description="Two illustrative records demonstrate the final information architecture. Both expose pending verification, custody and reserve states from the canonical source."
              />
              <DemoDataBanner />
              <div
                className="data-table-wrap"
                style={{ marginTop: "1rem" }}
                role="region"
                aria-label="Illustrative public asset registry records"
                tabIndex={0}
              >
                <table className="data-table">
                  <caption className="sr-only">
                    Illustrative public asset registry records and controlled
                    evidence states
                  </caption>
                  <thead>
                    <tr>
                      <th>Asset ID</th>
                      <th>Program</th>
                      <th>Record</th>
                      <th>Verification</th>
                      <th>Custody</th>
                      <th>Publication</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registryRecords.map((record) => (
                      <tr key={record.id}>
                        <td>
                          <Link
                            className="mono"
                            href={`/registry/assets/${record.assetId}`}
                          >
                            {record.assetId}
                          </Link>
                        </td>
                        <td>{record.programName}</td>
                        <td>{record.recordType.replaceAll("_", " ")}</td>
                        <td>
                          <StatusBadge status={record.verificationState} />
                        </td>
                        <td>
                          <StatusBadge status={record.custodyState} />
                        </td>
                        <td>
                          <StatusBadge status={record.publicationState} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mobile-data-list">
                {registryRecords.map((record) => (
                  <article className="card" key={`mobile-${record.id}`}>
                    <span className="eyebrow">
                      {record.recordType.replaceAll("_", " ")}
                    </span>
                    <h3 className="mono">{record.assetId}</h3>
                    <p>{record.programName}</p>
                    <StatusBadge status={record.verificationState} />
                    <Link
                      className="card__link"
                      href={`/registry/assets/${record.assetId}`}
                    >
                      Open record <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            {copperReserve ? (
              <div className="home-submodule">
                <SectionHeading
                  eyebrow="Proof of Reserves"
                  title="A reconciliation model that starts empty."
                  description="No invented inventory, token supply or coverage ratio is used to decorate this preview. Approved source data is a hard dependency."
                />
                <ReserveSnapshot snapshot={copperReserve} compact />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section surface-band home-composite">
        <div className="container">
          <SectionHeading
            eyebrow="Verification & custody"
            title="Separate controls, connected by asset identity."
            description="The proposed operating model distinguishes review decisions from physical control records, preventing one status from standing in for another."
          />
          <div className="grid grid-2">
            <article className="card feature-card">
              <picture className="feature-card__media">
                <img
                  src="/images/generated/platform/asset-verification-chain-of-evidence-illustrative-wide.avif"
                  alt="Illustrative chain-of-evidence scene with material sampling and controlled documentation"
                  width="1920"
                  height="1080"
                  loading="lazy"
                />
              </picture>
              <span className="card__icon">
                <ClipboardCheck aria-hidden="true" />
              </span>
              <h3>Independent verification</h3>
              <p>
                Sampling context, method, evidence and publication approval are
                modeled as discrete records.
              </p>
              <Link className="card__link" href="/platform/verification">
                Review workflow <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
            <article className="card feature-card">
              <picture className="feature-card__media">
                <img
                  src="/images/generated/platform/secure-custody-segregated-storage-illustrative-wide.avif"
                  alt="Illustrative secure industrial storage with segregated asset containers"
                  width="1920"
                  height="1080"
                  loading="lazy"
                />
              </picture>
              <span className="card__icon">
                <ShieldCheck aria-hidden="true" />
              </span>
              <h3>Planned custody framework</h3>
              <p>
                Segregation, identifier continuity, access control and release
                conditions remain pending formal arrangements.
              </p>
              <Link className="card__link" href="/platform/custody">
                Inspect custody model <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          </div>
          <div className="home-submodule">
            <SectionHeading
              eyebrow="Future categories"
              title="Extensible by evidence model, never by visual suggestion."
              description="Every future category is a prelaunch concept. Category-specific ownership, identity, valuation, custody and rights structures would be required before onboarding."
            />
            <div className="gallery-grid">
              {futureCategories.map((category) => (
                <Link
                  className="gallery-card"
                  href="/assets/future-categories"
                  key={category.title}
                >
                  <img
                    src={category.image}
                    alt={`Illustrative future category concept: ${category.title}`}
                    width="960"
                    height="1200"
                    loading="lazy"
                  />
                  <div className="gallery-card__overlay">
                    <StatusBadge
                      status="planned"
                      label="Future category / pre-launch"
                    />
                    <h3>{category.title}</h3>
                    <p>No active asset program.</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageMediaStory page={page} />

      <section className="section home-readiness-composite">
        <div className="container">
          <SectionHeading
            eyebrow="Enterprise infrastructure"
            title="Asset-data workflows designed for accountable institutions."
            description="ReserveChain’s enterprise model begins with requirements, roles, evidence dependencies and publication boundaries—not an assumption that tokenization is appropriate."
          />
          <div className="grid grid-3">
            {[
              {
                icon: Building2,
                title: "Enterprise services",
                body: "Program architecture, canonical records, review workflows and controlled public projections.",
                href: "/enterprise",
              },
              {
                icon: FileKey2,
                title: "Asset owners & originators",
                body: "Structured intake for identity, documentation, technical fields and operating dependencies.",
                href: "/asset-owners",
              },
              {
                icon: ShieldCheck,
                title: "Technology licensing",
                body: "A planned modular and white-label architecture for qualified institutional use cases.",
                href: "/enterprise/licensing",
              },
            ].map(({ icon: Icon, title, body, href }) => (
              <article className="card interactive-card" key={title}>
                <span className="card__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link className="card__link" href={href}>
                  Explore <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="home-submodule home-readiness__development">
            <SectionHeading
              eyebrow="Corporate development"
              title="Progress is reported by workstream."
              description="Completed foundation work is kept distinct from production readiness and from dependencies that require approved information or counterparties."
            />
            <div className="dashboard-grid">
              <article className="dashboard-panel">
                <h3>Status overview</h3>
                <div className="status-stack">
                  {developmentPreview.map(([label, status]) => (
                    <div className="status-row" key={label}>
                      <span>{label}</span>
                      <StatusBadge status={status} />
                    </div>
                  ))}
                </div>
                <Link className="card__link" href="/development-status">
                  Open full status dashboard{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
              <article className="dashboard-panel">
                <h3>Illustrative publication workflow</h3>
                <AuditTimeline events={copperAudit} />
              </article>
            </div>
          </div>

          <div className="home-submodule home-readiness__documents">
            <SectionHeading
              eyebrow="Controlled documentation"
              title="Unavailable material is labeled, not fabricated."
              description="The resource and evidence libraries distinguish a prepared interface from an approved document set."
            />
            <div className="grid grid-2">
              {documents.map((document) => (
                <DocumentCard document={document} key={document.id} />
              ))}
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <Link className="button button-secondary" href="/resources">
                Browse resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-compact surface-band home-composite">
        <div className="container">
          <CtaBlock
            eyebrow="Early participation"
            title="Register interest without reserving an asset, price or allocation."
            description="The waitlist records a non-binding expression of interest. Eligibility and any future availability remain subject to final legal, asset, custody and compliance approvals."
            primary={{ label: "Join the waitlist", href: "/waitlist" }}
            secondary={{ label: "Read eligibility framework", href: "/participation/eligibility" }}
          />
          <div style={{ marginTop: "1rem" }}>
            <DisclosurePanel compact />
          </div>
        </div>
      </section>
    </div>
  );
}
