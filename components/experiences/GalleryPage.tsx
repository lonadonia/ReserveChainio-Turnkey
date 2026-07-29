/* eslint-disable @next/next/no-img-element -- Gallery entries use pre-cropped local AVIF variants with lazy loading. */
import Link from "next/link";

import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PageDefinition, PageImage } from "@/lib/content/pages";

type GalleryPageProps = {
  page: PageDefinition;
  image: PageImage;
  material: "copper" | "nickel";
};

export function GalleryPage({ page, image, material }: GalleryPageProps) {
  const isCopper = material === "copper";
  const gallery = isCopper
    ? [
        {
          title: "Material macro",
          image:
            "/images/generated/copper/copper-powder-macro-illustrative-card.avif",
          note: "Material form and texture context",
        },
        {
          title: "Laboratory inspection",
          image:
            "/images/generated/platform/laboratory-inspection-materials-analysis-illustrative-card.avif",
          note: "Planned evidence workflow context",
        },
        {
          title: "Chain of evidence",
          image:
            "/images/generated/platform/asset-verification-chain-of-evidence-illustrative-card.avif",
          note: "Sampling and document-control concept",
        },
        {
          title: "Controlled storage",
          image:
            "/images/generated/platform/secure-custody-segregated-storage-illustrative-card.avif",
          note: "Proposed custody architecture context",
        },
      ]
    : [
        {
          title: "Ultrafine wire scale",
          image:
            "/images/generated/nickel/nickel-wire-lab-measurement-illustrative-card.avif",
          note: "Scale-aware measurement context",
        },
        {
          title: "Laboratory inspection",
          image:
            "/images/generated/platform/laboratory-inspection-materials-analysis-illustrative-card.avif",
          note: "Planned evidence workflow context",
        },
        {
          title: "Chain of evidence",
          image:
            "/images/generated/platform/asset-verification-chain-of-evidence-illustrative-card.avif",
          note: "Instrument and record-control concept",
        },
        {
          title: "Controlled storage",
          image:
            "/images/generated/platform/secure-custody-segregated-storage-illustrative-card.avif",
          note: "Proposed custody architecture context",
        },
      ];

  return (
    <>
      <PageHero page={page} image={image} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner detail="Every image on this page is generated and illustrative. None depicts a ReserveChain-owned asset, facility, laboratory, instrument result, packaging record or custody arrangement." />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={`${isCopper ? "Copper Powder" : "Nickel Wire"} media taxonomy`}
            title="Visual orientation kept separate from evidence."
            description="A production evidence gallery would require source, capture context, related asset ID, permissions, reviewer and publication state for every item."
          />
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure className="gallery-card" key={item.title}>
                <img
                  src={item.image}
                  alt={`Illustrative ${item.title.toLowerCase()} scene`}
                  width="960"
                  height="1200"
                  loading="lazy"
                />
                <figcaption className="gallery-card__overlay">
                  <StatusBadge status="illustrative" />
                  <h3>{item.title}</h3>
                  <p>{item.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Evidence categories"
            title="Empty categories remain visibly unavailable."
            description="Asset overview, identity, sealed condition, measurement, laboratory output and custody receipt would each have their own approval state."
          />
          <div className="grid grid-3">
            {["Asset identity media", "Measurement evidence", "Custody receipt"].map(
              (title) => (
                <article className="card" key={title}>
                  <StatusBadge status="not_published" />
                  <h3>{title}</h3>
                  <p>No approved media has been published.</p>
                </article>
              ),
            )}
          </div>
          <div className="hero__actions">
            <Link
              className="button button-primary"
              href={isCopper ? "/assets/copper-powder" : "/assets/nickel-wire"}
            >
              Return to evidence hub
            </Link>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <DisclosurePanel compact />
          </div>
        </div>
      </section>
    </>
  );
}
