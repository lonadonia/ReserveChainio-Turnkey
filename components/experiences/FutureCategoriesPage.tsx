/* eslint-disable @next/next/no-img-element -- Future-category cards use pre-cropped local AVIF variants. */
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PageDefinition, PageImage } from "@/lib/content/pages";

const categories = [
  ["Precious metals", "Identity by unit or lot, assay evidence, ownership and category-appropriate custody.", "future-precious-metals-illustrative-card.avif"],
  ["Gemstones", "Item-level identity, grading, provenance, title and controlled physical handling.", "future-gemstones-illustrative-card.avif"],
  ["Energy assets", "Rights, metering, delivery period, counterparty and reconciliation architecture.", "future-energy-assets-illustrative-card.avif"],
  ["Real estate", "Property identity, title, rights, valuation and jurisdiction-specific legal structure.", "future-real-estate-illustrative-card.avif"],
  ["Art & collectibles", "Object identity, provenance, condition, authenticity evidence and custody.", "future-art-collectibles-illustrative-card.avif"],
  ["Other future assets", "Category admission would require a defined identity, evidence and operating model.", "future-other-assets-illustrative-card.avif"],
] as const;

export function FutureCategoriesPage({
  page,
  image,
}: {
  page: PageDefinition;
  image: PageImage;
}) {
  return (
    <>
      <PageHero page={page} image={image} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner detail="Future-category imagery is illustrative strategic art direction only. No category shown is an active program, reserve, product or availability commitment." />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Future category / pre-launch"
            title="A shared control spine with category-specific evidence."
            description="ReserveChain would not force unlike physical assets into one technical schema. Each category needs its own rights, provenance, verification, custody and reconciliation design."
          />
          <div className="gallery-grid">
            {categories.map(([title, body, file]) => (
              <article className="gallery-card" key={title}>
                <img
                  src={`/images/generated/future-assets/${file}`}
                  alt={`Illustrative ${title.toLowerCase()} future-category concept`}
                  width="960"
                  height="1200"
                  loading="lazy"
                />
                <div className="gallery-card__overlay">
                  <StatusBadge status="planned" label="Future category / pre-launch" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
