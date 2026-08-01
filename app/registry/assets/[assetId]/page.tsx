import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { AuditTimeline } from "@/components/ui/AuditTimeline";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { PageHero } from "@/components/ui/PageHero";
import { ReserveSnapshot } from "@/components/ui/ReserveSnapshot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getPageDefinition, getPageImage } from "@/lib/content/pages";
import {
  getCanonicalAssetBundle,
  registryRecords,
} from "@/lib/data/canonical";
import type { EvidenceBackedField } from "@/lib/domain/types";
import { buildMetadata } from "@/lib/seo";
import { displayPendingValue, titleCaseStatus } from "@/lib/utils";

type AssetRecordPageProps = {
  params: Promise<{ assetId: string }>;
};

function isEvidenceField(value: unknown): value is EvidenceBackedField<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "label" in value &&
    "state" in value
  );
}

export function generateStaticParams() {
  return registryRecords.map((record) => ({ assetId: record.assetId }));
}

export async function generateMetadata({
  params,
}: AssetRecordPageProps): Promise<Metadata> {
  const { assetId } = await params;
  const bundle = getCanonicalAssetBundle(assetId);
  return buildMetadata(`/registry/assets/${assetId}`, {
    title: bundle
      ? `${bundle.registryRecord.assetId} | Illustrative Asset Registry`
      : "Asset Registry Record | ReserveChain",
    description: bundle
      ? `Inspect the illustrative ${bundle.registryRecord.programName} canonical record, pending evidence, linked Passport and audit history.`
      : undefined,
  });
}

export default async function AssetRecordPage({
  params,
}: AssetRecordPageProps) {
  const { assetId } = await params;
  const bundle = getCanonicalAssetBundle(assetId);
  const definition = getPageDefinition(`/registry/assets/${assetId}`);

  if (!bundle || !definition || !bundle.batch) notFound();

  const technical = Object.entries(bundle.batch.technicalSchema).filter(
    ([key]) => key !== "schemaType",
  );
  const materialImageStem =
    bundle.registryRecord.materialKind === "copper_powder"
      ? "/images/generated/copper/copper-powder-macro-illustrative"
      : "/images/generated/nickel/nickel-wire-lab-measurement-illustrative";
  const materialLabel =
    bundle.registryRecord.materialKind === "copper_powder"
      ? "Illustrative copper powder context"
      : "Illustrative nickel wire context";

  return (
    <>
      <PageHero image={getPageImage(definition)} page={definition} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Canonical identity"
            title={bundle.registryRecord.assetId}
            description={`Illustrative ${bundle.registryRecord.programName} ${titleCaseStatus(bundle.registryRecord.recordType)} record. Dynamic identifiers do not correspond to a live asset or blockchain entry.`}
          />
          <div className="dashboard-grid">
            <article className="dashboard-panel">
              <h3>Record identity</h3>
              <dl className="record-list">
                {[
                  ["Asset ID", bundle.registryRecord.assetId],
                  ["Program", bundle.registryRecord.programName],
                  ["Lot ID", bundle.registryRecord.lotId],
                  ["Batch ID", bundle.registryRecord.batchId],
                  [
                    bundle.registryRecord.containerId ? "Container ID" : "Coil ID",
                    bundle.registryRecord.containerId ??
                      bundle.registryRecord.coilId,
                  ],
                  ["Record version", String(bundle.registryRecord.version)],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd className={label?.includes("ID") ? "mono" : ""}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
            <article className="dashboard-panel">
              <h3>Controlled states</h3>
              <div className="status-stack">
                {[
                  ["Content", bundle.registryRecord.contentState],
                  ["Publication", bundle.registryRecord.publicationState],
                  ["Evidence", bundle.registryRecord.evidenceState],
                  ["Verification", bundle.registryRecord.verificationState],
                  ["Custody", bundle.registryRecord.custodyState],
                  ["Passport", bundle.registryRecord.passportState],
                  ["Reserve", bundle.registryRecord.reserveState],
                  ["Tokenization", bundle.registryRecord.tokenizationState],
                ].map(([label, status]) => (
                  <div className="status-row" key={label}>
                    <span>{label}</span>
                    <StatusBadge status={status} />
                  </div>
                ))}
              </div>
            </article>
          </div>
          <figure className="record-material-context">
            <picture>
              <source
                media="(max-width: 640px)"
                type="image/avif"
                srcSet={`${materialImageStem}-mobile.avif`}
              />
              <source
                media="(max-width: 640px)"
                type="image/webp"
                srcSet={`${materialImageStem}-mobile.webp`}
              />
              <source
                type="image/avif"
                srcSet={`${materialImageStem}-wide.avif`}
              />
              <img
                src={`${materialImageStem}-wide.webp`}
                alt={materialLabel}
                width="1920"
                height="1080"
                loading="lazy"
              />
            </picture>
            <figcaption>
              <span>Illustrative material context</span>
              <strong>{materialLabel}</strong>
              <small>
                Visual context only; not Registry evidence, a specification,
                ownership record or verification result.
              </small>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Technical field structure"
            title="Every missing value keeps its evidence state."
            description="No value is inferred from the program descriptor, generated imagery or an unavailable document."
          />
          <div
            className="data-table-wrap data-table-wrap--mobile-scroll"
            role="region"
            aria-label="Technical fields and evidence states"
            tabIndex={0}
          >
            <table className="data-table">
              <caption className="sr-only">
                Technical fields, published values, evidence states and source
                relationships
              </caption>
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Public value</th>
                  <th>Status</th>
                  <th>Source relationship</th>
                </tr>
              </thead>
              <tbody>
                {technical.map(([key, value]) => (
                  <tr key={key}>
                    <td>
                      {isEvidenceField(value)
                        ? value.label
                        : titleCaseStatus(key)}
                    </td>
                    <td>
                      {isEvidenceField(value)
                        ? displayPendingValue(value.value)
                        : "Not yet published"}
                    </td>
                    <td>
                      <StatusBadge
                        status={
                          isEvidenceField(value) ? value.state : String(value)
                        }
                      />
                    </td>
                    <td>
                      {isEvidenceField(value) &&
                      value.sourceDocumentIds.length > 0
                        ? "Approved linked source"
                        : "No approved source"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Linked evidence"
            title="Documents and histories remain independently controlled."
            description="An unavailable document slot demonstrates the relationship without pretending that evidence has been uploaded or approved."
          />
          <div className="grid grid-2">
            {bundle.documents.map((document) => (
              <DocumentCard document={document} key={document.id} />
            ))}
            <article className="card">
              <h3>Verification history</h3>
              <p>
                No approved verification result or laboratory provider is
                published.
              </p>
              <StatusBadge
                status={
                  bundle.verification?.verificationState ??
                  "pending_verification"
                }
              />
            </article>
            <article className="card">
              <h3>Custody history</h3>
              <p>
                No custody provider, facility or confirmed possession is
                represented.
              </p>
              <StatusBadge
                status={bundle.custody?.custodyState ?? "not_arranged"}
              />
            </article>
          </div>
        </div>
      </section>

      {bundle.reserveSnapshot ? (
        <section className="section surface-band">
          <div className="container">
            <ReserveSnapshot snapshot={bundle.reserveSnapshot} />
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Publication timeline"
            title="Review status is not evidence status."
            description="The record can be approved for demo publication while every underlying asset fact remains illustrative or pending."
          />
          <AuditTimeline events={bundle.auditEvents} />
          {bundle.passport ? (
            <Link
              className="button button-primary"
              href={`/passports/${bundle.passport.passportId}`}
              style={{ marginTop: "1rem" }}
            >
              Open linked Passport{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </section>

      <section className="section surface-band">
        <div className="container">
          <CtaBlock
            title="Compare the other illustrative record."
            description="The Registry demonstrates how Copper and Nickel keep different physical identifiers and technical fields inside one controlled architecture."
            primary={{ label: "Return to Registry", href: "/registry" }}
            secondary={{
              label:
                bundle.registryRecord.materialKind === "copper_powder"
                  ? "Open Nickel program"
                  : "Open Copper program",
              href:
                bundle.registryRecord.materialKind === "copper_powder"
                  ? "/assets/nickel-wire"
                  : "/assets/copper-powder",
            }}
          />
        </div>
      </section>
    </>
  );
}
