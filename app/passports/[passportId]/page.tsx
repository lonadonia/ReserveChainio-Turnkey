/* eslint-disable @next/next/no-img-element -- The inline QR data URI is generated at an exact size and should not enter the image optimizer. */
import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, QrCode } from "lucide-react";
import { notFound } from "next/navigation";
import QRCode from "qrcode";

import { AuditTimeline } from "@/components/ui/AuditTimeline";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { PageHero } from "@/components/ui/PageHero";
import { ReserveSnapshot } from "@/components/ui/ReserveSnapshot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SHORT_DISCLOSURES } from "@/lib/config/legal";
import { getPageDefinition, getPageImage } from "@/lib/content/pages";
import {
  canonicalData,
  getCanonicalAssetBundle,
  getPassportById,
  passports,
} from "@/lib/data/canonical";
import { buildMetadata, canonicalUrl } from "@/lib/seo";

type PassportPageProps = {
  params: Promise<{ passportId: string }>;
};

export function generateStaticParams() {
  return passports.map((passport) => ({ passportId: passport.passportId }));
}

export async function generateMetadata({
  params,
}: PassportPageProps): Promise<Metadata> {
  const { passportId } = await params;
  const passport = getPassportById(passportId);
  return buildMetadata(`/passports/${passportId}`, {
    title: passport
      ? `${passport.passportId} | Illustrative Digital Asset Passport`
      : "Digital Asset Passport | ReserveChain",
    description: passport
      ? `Inspect the illustrative Digital Asset Passport for ${passport.assetId}, including pending evidence, documents and controlled history.`
      : undefined,
  });
}

export default async function PassportPage({ params }: PassportPageProps) {
  const { passportId } = await params;
  const passport = getPassportById(passportId);
  const definition = getPageDefinition(`/passports/${passportId}`);

  if (!passport || !definition) notFound();

  const bundle = getCanonicalAssetBundle(passport.assetId);
  if (!bundle) notFound();

  const qrUrl = canonicalUrl(passport.qrTargetPath);
  const qrData = await QRCode.toDataURL(qrUrl, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 360,
    color: { dark: "#071019", light: "#f2efe8" },
  });
  const auditEvents = canonicalData.auditEvents.filter((event) =>
    passport.changeHistoryEventIds.includes(event.id),
  );

  return (
    <>
      <PageHero image={getPageImage(definition)} page={definition} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner detail={SHORT_DISCLOSURES.passport} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Passport identity"
            title={passport.passportId}
            description="This local public projection connects physical identifiers, pending evidence and change history. It is not a certificate, title record or live blockchain transaction."
          />
          <div className="passport-layout">
            <article className="dashboard">
              <header className="dashboard__header">
                <div>
                  <span className="eyebrow">Unique Asset ID</span>
                  <h2 className="dashboard__title mono">{passport.assetId}</h2>
                </div>
                <StatusBadge status={passport.evidenceState} />
              </header>
              <div className="dashboard__body">
                <dl className="record-list">
                  <div>
                    <dt>Program</dt>
                    <dd>{bundle.program?.name}</dd>
                  </div>
                  <div>
                    <dt>Physical form</dt>
                    <dd>Pending approved specification</dd>
                  </div>
                  <div>
                    <dt>Lot ID</dt>
                    <dd className="mono">{passport.lotId}</dd>
                  </div>
                  <div>
                    <dt>Batch ID</dt>
                    <dd className="mono">{passport.batchId}</dd>
                  </div>
                  <div>
                    <dt>{passport.containerId ? "Container ID" : "Coil ID"}</dt>
                    <dd className="mono">
                      {passport.containerId ?? passport.coilId}
                    </dd>
                  </div>
                  <div>
                    <dt>Blockchain reference</dt>
                    <dd>
                      <StatusBadge status={passport.blockchainReference.state} />
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
            <aside className="passport-qr">
              <span className="card__icon">
                <QrCode aria-hidden="true" />
              </span>
              <h2>Website record QR</h2>
              <img
                src={qrData}
                alt={`QR code linking to this local illustrative Passport URL: ${qrUrl}`}
                width="360"
                height="360"
              />
              <p>
                Links to this website Passport only. It does not resolve to a
                blockchain transaction or ownership record.
              </p>
              <a className="card__link" href={qrUrl}>
                Open QR target <ExternalLink size={15} aria-hidden="true" />
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Evidence matrix"
            title="Every section carries its own status."
            description="No page-level label overrides a missing verification, custody, valuation, insurance or reserve record."
          />
          <div className="grid grid-3">
            {passport.sections.map((section) => (
              <article className="card" key={section.key}>
                <StatusBadge status={section.evidenceState} />
                <h3>{section.label}</h3>
                <p>{section.summary}</p>
                <span className="mono evidence-source">
                  {section.sourceRecordIds.join(", ")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Linked documents"
            title="Unavailable evidence remains unavailable."
            description="The public Passport never replaces a missing source with a generated certificate or invented laboratory record."
          />
          <div className="grid grid-2">
            {bundle.documents.map((document) => (
              <DocumentCard document={document} key={document.id} />
            ))}
          </div>
        </div>
      </section>

      {bundle.reserveSnapshot ? (
        <section className="section surface-band">
          <div className="container">
            <ReserveSnapshot compact snapshot={bundle.reserveSnapshot} />
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Change history"
            title="A controlled public projection."
            description="The demo timeline shows sequenced record events. Production cryptographic immutability remains a documented dependency."
          />
          <AuditTimeline events={auditEvents} />
          <div className="hero__actions">
            <Link
              className="button button-primary"
              href={`/api/passports/${passport.passportId}/download`}
            >
              <Download size={16} aria-hidden="true" />
              Download illustrative Passport
            </Link>
            <Link
              className="button button-secondary"
              href={`/registry/assets/${passport.assetId}`}
            >
              Open Registry record
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
