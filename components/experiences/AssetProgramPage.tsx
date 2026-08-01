/* eslint-disable @next/next/no-img-element -- Generated evidence-context media is pre-encoded AVIF with explicit dimensions. */
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Box,
  ClipboardCheck,
  FileSearch,
  Shield,
  Truck,
} from "lucide-react";

import { AuditTimeline } from "@/components/ui/AuditTimeline";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { PageMediaStory } from "@/components/ui/PageMediaStory";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { PageHero } from "@/components/ui/PageHero";
import { ReserveSnapshot } from "@/components/ui/ReserveSnapshot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  CANONICAL_IDS,
  getCanonicalAssetBundle,
  getProgramBySlug,
} from "@/lib/data/canonical";
import type { EvidenceBackedField } from "@/lib/domain/types";
import type { PageDefinition, PageImage } from "@/lib/content/pages";
import { displayPendingValue, titleCaseStatus } from "@/lib/utils";

type AssetProgramPageProps = {
  page: PageDefinition;
  image: PageImage;
  slug: "copper-powder" | "nickel-wire";
};

function isEvidenceField(value: unknown): value is EvidenceBackedField<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "label" in value &&
    "state" in value &&
    "sourceDocumentIds" in value
  );
}

const workflow = [
  {
    icon: Box,
    title: "Physical identity",
    body: "Program, lot and batch identity are established before technical or evidence fields are projected publicly.",
  },
  {
    icon: FileSearch,
    title: "Source collection",
    body: "Approved documents, sampling context and measurement records would link to the same physical identifier.",
  },
  {
    icon: ClipboardCheck,
    title: "Independent review",
    body: "A reviewer records scope, method, conclusion and publication state without changing the original evidence.",
  },
  {
    icon: Shield,
    title: "Controlled publication",
    body: "Only approved public fields appear in Registry and Passport views, with pending states preserved.",
  },
] as const;

export function AssetProgramPage({
  page,
  image,
  slug,
}: AssetProgramPageProps) {
  const program = getProgramBySlug(slug);
  const assetId =
    slug === "copper-powder"
      ? CANONICAL_IDS.asset.copper
      : CANONICAL_IDS.asset.nickel;
  const bundle = getCanonicalAssetBundle(assetId);

  if (!program || !bundle || !bundle.batch) {
    notFound();
  }

  const technicalEntries = Object.entries(bundle.batch.technicalSchema).filter(
    ([key]) => key !== "schemaType",
  );
  const primaryPhysical = bundle.container ?? bundle.coil;
  const materialLabel =
    program.materialKind === "copper_powder"
      ? "Copper Powder"
      : "Nickel Wire 0.025 mm";
  const galleryRoute = `${program.route}/gallery`;
  const visual =
    program.materialKind === "copper_powder"
      ? "/images/generated/copper/copper-powder-macro-illustrative-wide.avif"
      : "/images/generated/nickel/nickel-wire-lab-measurement-illustrative-wide.avif";

  return (
    <div className="asset-program-page">
      <PageHero page={page} image={image} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner />
          <div style={{ marginTop: "1rem" }}>
            <DisclosurePanel compact />
          </div>
        </div>
      </section>

      <nav className="in-page-nav" aria-label={`${materialLabel} page sections`}>
        <div className="container">
          {[
            ["Overview", "#overview"],
            ["Technical", "#technical"],
            ["Evidence", "#evidence"],
            ["Custody", "#custody"],
            ["Passport", "#passport"],
            ["Reserve", "#reserve"],
            ["History", "#history"],
          ].map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="section asset-program-composite">
        <div className="container">
          <section className="asset-program-submodule" id="overview">
            <SectionHeading
              eyebrow="Program overview"
              title={`${materialLabel} as a controlled record architecture.`}
              description={program.summary}
            />
            <div className="asset-program-record-grid grid grid-4">
              {[
                ["Program status", program.developmentState],
                ["Evidence", program.evidenceState],
                ["Publication", program.publicationState],
                ["Operation", program.operationalState],
              ].map(([label, status]) => (
                <article className="metric" key={label}>
                  <span className="metric__label">{label}</span>
                  <strong className="metric__value metric__value--pending">
                    {titleCaseStatus(status)}
                  </strong>
                  <StatusBadge status={status} />
                </article>
              ))}
            </div>
            <div
              className="asset-program-record-grid dashboard-grid"
              style={{ marginTop: "1rem" }}
            >
              <article className="dashboard-panel">
                <h3>Canonical identity</h3>
                <dl className="record-list">
                  <div>
                    <dt>Asset ID</dt>
                    <dd className="mono">{bundle.registryRecord.assetId}</dd>
                  </div>
                  <div>
                    <dt>Program ID</dt>
                    <dd className="mono">{program.id}</dd>
                  </div>
                  <div>
                    <dt>Lot ID</dt>
                    <dd className="mono">{bundle.lot?.lotId}</dd>
                  </div>
                  <div>
                    <dt>Batch ID</dt>
                    <dd className="mono">{bundle.batch.batchId}</dd>
                  </div>
                  <div>
                    <dt>
                      {program.materialKind === "copper_powder"
                        ? "Container ID"
                        : "Coil ID"}
                    </dt>
                    <dd className="mono">
                      {bundle.registryRecord.containerId ??
                        bundle.registryRecord.coilId}
                    </dd>
                  </div>
                </dl>
              </article>
              <figure className="illustrative-media">
                <img
                  src={visual}
                  alt={`Illustrative ${materialLabel} material and measurement environment`}
                  width="1920"
                  height="1080"
                  loading="lazy"
                />
                <figcaption>
                  Illustrative visual — not evidence of a ReserveChain asset,
                  specification, laboratory result or custody location.
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="asset-program-submodule" id="technical">
            <SectionHeading
              eyebrow="Technical specification structure"
              title="Unknown values remain explicitly pending."
              description={
                program.materialKind === "copper_powder"
                  ? "Copper fields distinguish particle-size, purity, weight, material form, packaging and handling records at the batch/container level."
                  : "Nickel fields preserve coil identity and distinguish diameter, length, weight, purity, packaging and handling records."
              }
            />
            <div
              className="data-table-wrap"
              role="region"
              aria-label={`${materialLabel} technical specification structure`}
              tabIndex={0}
            >
              <table className="data-table">
                <caption className="sr-only">
                  {materialLabel} technical fields, public values and evidence
                  states
                </caption>
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Published value</th>
                    <th>State</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {technicalEntries.map(([key, value]) => {
                    if (isEvidenceField(value)) {
                      return (
                        <tr key={key}>
                          <td>{value.label}</td>
                          <td>{displayPendingValue(value.value)}</td>
                          <td>
                            <StatusBadge status={value.state} />
                          </td>
                          <td>
                            {value.sourceDocumentIds.length > 0
                              ? "Linked approved source"
                              : "No approved source"}
                          </td>
                        </tr>
                      );
                    }
                    return (
                      <tr key={key}>
                        <td>{titleCaseStatus(key)}</td>
                        <td>Not yet published</td>
                        <td>
                          <StatusBadge status={String(value)} />
                        </td>
                        <td>No approved source</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="asset-program-record-grid mobile-data-list">
              {technicalEntries.map(([key, value]) => (
                <article className="card" key={`mobile-${key}`}>
                  <span className="eyebrow">
                    {isEvidenceField(value) ? value.label : titleCaseStatus(key)}
                  </span>
                  <h3>
                    {isEvidenceField(value)
                      ? displayPendingValue(value.value)
                      : "Not yet published"}
                  </h3>
                  <StatusBadge
                    status={
                      isEvidenceField(value) ? value.state : String(value)
                    }
                  />
                </article>
              ))}
            </div>
            {primaryPhysical ? (
              <p className="lead" style={{ marginTop: "2rem" }}>
                The physical {bundle.container ? "container" : "coil"} record is
                present only as an illustrative identity shell; its packaging,
                weight and condition fields remain evidence-gated.
              </p>
            ) : null}
          </section>
        </div>
      </div>

      <div className="section surface-band asset-program-composite">
        <div className="container">
          <section className="asset-program-submodule" id="evidence">
            <SectionHeading
              eyebrow="Verification workflow"
              title="Evidence moves through explicit review gates."
              description="A document attachment does not verify a fact. Source suitability, independent review, approval scope and publication state each remain visible."
            />
            <div className="asset-program-record-grid grid grid-4">
              {workflow.map(({ icon: Icon, title, body }) => (
                <article className="card" key={title}>
                  <span className="card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <div
              className="asset-program-record-grid dashboard-grid"
              style={{ marginTop: "1rem" }}
            >
              <article className="dashboard-panel">
                <h3>Verification record</h3>
                <dl className="record-list">
                  <div>
                    <dt>Status</dt>
                    <dd>
                      <StatusBadge
                        status={
                          bundle.verification?.verificationState ??
                          "not_started"
                        }
                      />
                    </dd>
                  </div>
                  <div>
                    <dt>Laboratory</dt>
                    <dd>Not appointed / not published</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>Pending verification</dd>
                  </div>
                  <div>
                    <dt>Certificate</dt>
                    <dd>Documentation pending</dd>
                  </div>
                </dl>
              </article>
              <article className="dashboard-panel">
                <h3>Documents</h3>
                {bundle.documents.map((document) => (
                  <DocumentCard document={document} key={document.id} />
                ))}
              </article>
            </div>
          </section>

          <section className="asset-program-submodule" id="custody">
            <SectionHeading
              eyebrow="Provenance, valuation & custody"
              title="Each control has its own source and state."
              description="Origin, ownership, valuation, insurance, custody and reserve eligibility cannot inherit assurance from a different record."
            />
            <div className="asset-program-record-grid grid grid-4">
              {[
                ["Provenance", bundle.lot?.provenanceStatus ?? "not_published"],
                ["Ownership", bundle.ownership?.ownershipState ?? "not_published"],
                ["Valuation", bundle.valuation?.valuationState ?? "not_published"],
                ["Insurance", bundle.insurance?.insuranceState ?? "not_published"],
                ["Custody", bundle.custody?.custodyState ?? "not_arranged"],
                ["Reserve eligibility", bundle.registryRecord.reserveState],
                ["Tokenization", bundle.registryRecord.tokenizationState],
                ["Redemption", bundle.batch.redemptionState],
              ].map(([label, status]) => (
                <article className="card" key={label}>
                  <h3>{label}</h3>
                  <p>
                    No affirmative public claim is available from the current
                    canonical record.
                  </p>
                  <StatusBadge status={status} />
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="section asset-program-composite">
        <div className="container">
          <section className="asset-program-submodule" id="passport">
            <SectionHeading
              eyebrow="Digital Asset Passport"
              title="The Passport mirrors this evidence hub."
              description="The Registry detail, Passport, program page and reserve preview all resolve the same identifiers and controlled statuses."
            />
            <DemoDataBanner />
            {bundle.passport ? (
              <div
                className="asset-program-record-grid dashboard"
                style={{ marginTop: "1rem" }}
              >
                <header className="dashboard__header">
                  <div>
                    <span className="eyebrow">Illustrative passport</span>
                    <h2 className="dashboard__title">
                      {bundle.passport.passportId}
                    </h2>
                  </div>
                  <StatusBadge status={bundle.passport.evidenceState} />
                </header>
                <div className="dashboard__body">
                  <div className="grid grid-3">
                    {bundle.passport.sections.map((section) => (
                      <article className="card" key={section.key}>
                        <h3>{section.label}</h3>
                        <p>{section.summary}</p>
                        <StatusBadge status={section.evidenceState} />
                      </article>
                    ))}
                  </div>
                  <Link
                    className="button button-primary"
                    href={`/passports/${bundle.passport.passportId}`}
                    style={{ marginTop: "1rem" }}
                  >
                    Open full Passport{" "}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </section>

          {bundle.reserveSnapshot ? (
            <section className="asset-program-submodule" id="reserve">
              <SectionHeading
                eyebrow="Proof of Reserves"
                title="No reserve value before approved inventory."
                description="This structurally complete module intentionally presents empty metrics and a pending reconciliation state."
              />
              <ReserveSnapshot snapshot={bundle.reserveSnapshot} />
            </section>
          ) : null}
        </div>
      </div>

      <div className="section surface-band asset-program-composite">
        <div className="container">
          <section className="asset-program-submodule" id="history">
            <SectionHeading
              eyebrow="Evidence timeline"
              title="Publication history is append-only in the demo model."
              description="These events demonstrate content governance for an illustrative record. They do not verify any underlying asset fact."
            />
            <AuditTimeline events={bundle.auditEvents} />
          </section>

          <section className="asset-program-submodule">
            <SectionHeading
              eyebrow="Industrial context"
              title="Application questions begin with approved specification."
              description="Potential industrial use cannot be assessed from a program name or generated visual. Buyers require application-specific technical evidence, handling information and commercial terms."
            />
            <div className="asset-program-record-grid grid grid-3">
              {[
                "Material and process fit",
                "Measurement and quality requirements",
                "Packaging, logistics and handling",
              ].map((title) => (
                <article className="card" key={title}>
                  <span className="card__icon">
                    <Truck aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>
                    Requirements can be recorded now; suitability, availability
                    and fulfillment remain unconfirmed.
                  </p>
                </article>
              ))}
            </div>
            <div className="hero__actions">
              <Link className="button button-secondary" href={galleryRoute}>
                Open illustrative gallery
              </Link>
              <Link className="button button-secondary" href="/industrial-buyers">
                Industrial buyer enquiry
              </Link>
            </div>
          </section>
        </div>
      </div>

      <PageMediaStory page={page} />

      <section className="section-compact asset-program-page__cta">
        <div className="container">
          <CtaBlock
            eyebrow="Program pathways"
            title="Register interest or discuss an enterprise requirement."
            description="Neither path reserves assets, price, tokens or eligibility. Every future path remains dependent on final approvals and approved program evidence."
            primary={{ label: "Join the waitlist", href: "/waitlist" }}
            secondary={{ label: "Enterprise enquiry", href: "/contact" }}
          />
          <div style={{ marginTop: "1rem" }}>
            <DisclosurePanel compact />
          </div>
        </div>
      </section>
    </div>
  );
}
