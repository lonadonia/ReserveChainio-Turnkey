import type { Metadata } from "next";
import { ArrowRight, Building2, ClipboardCheck, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { PageMediaStory } from "@/components/ui/PageMediaStory";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  getPageDefinition,
  getPageImage,
} from "@/lib/content/pages";
import { buildMetadata } from "@/lib/seo";

const page = getPageDefinition("/waitlist");

export const metadata: Metadata = buildMetadata("/waitlist", {
  page,
});

export default function WaitlistPage() {
  if (!page) {
    notFound();
  }

  const image = getPageImage(page);
  const mobileWebp = image.mobileSrc.replace(/\.avif$/i, ".webp");
  const desktopWebp = image.src.replace(/\.avif$/i, ".webp");

  return (
    <>
      <section className="page-hero page-hero--safe-left waitlist-hero">
        <figure className="page-hero__media waitlist-hero__media">
          <picture>
            <source
              media="(max-width: 640px)"
              type="image/avif"
              srcSet={image.mobileSrc}
            />
            <source
              media="(max-width: 640px)"
              type="image/webp"
              srcSet={mobileWebp}
            />
            <source type="image/avif" srcSet={image.src} />
            <img
              src={desktopWebp}
              alt={image.alt}
              width="1920"
              height="1080"
              fetchPriority="high"
            />
          </picture>
          <figcaption>{image.caption}</figcaption>
        </figure>

        <div className="container dashboard-grid waitlist-hero__grid">
          <div className="waitlist-hero__content">
            <Breadcrumbs route={page.route} current={page.title} />
            <span className="eyebrow">{page.eyebrow}</span>
            <h1>{page.heroTitle}</h1>
            <p className="lead">{page.heroSummary}</p>

            <div className="hero__meta waitlist-hero__status">
              <StatusBadge status={page.status} />
            </div>

            <div className="hero__actions waitlist-hero__actions">
              {page.ctas.slice(0, 2).map((cta) => (
                <Link
                  className={`button ${
                    cta.intent === "primary"
                      ? "button-primary"
                      : cta.intent === "secondary"
                        ? "button-secondary"
                        : "button-quiet"
                  }`}
                  href={cta.href}
                  key={`${cta.href}-${cta.label}`}
                >
                  {cta.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <section
            className="card waitlist-hero__form-card"
            aria-labelledby="waitlist-form-title"
          >
            <span className="eyebrow">Non-binding registration</span>
            <h2 id="waitlist-form-title">Register your interest.</h2>
            <p>
              Submission records an expression of interest only. It does not
              reserve an asset, price, token, allocation or place in any future
              program.
            </p>
            <WaitlistForm />
          </section>
        </div>
      </section>

      <section className="section-compact waitlist-hero__disclosure-band">
        <div className="container-narrow">
          <DisclosurePanel compact />
        </div>
      </section>

      <section className="section-compact surface-band waitlist-hero__context-band">
        <div className="container">
          <SectionHeading
            eyebrow="Non-binding registration"
            title="Tell us which infrastructure matters to your organisation."
            description="Registration helps ReserveChain understand institutional, industrial and advisory interest while the Swiss corporate, legal, asset and operating structures remain in development."
          />

          <div className="grid grid-3 waitlist-hero__context-grid">
            <article className="card">
              <div className="card__icon">
                <ClipboardCheck aria-hidden="true" />
              </div>
              <h3>What is recorded</h3>
              <p>
                Contact context, participant type and areas of interest are
                stored as a registration of interest for review.
              </p>
            </article>
            <article className="card">
              <div className="card__icon">
                <ShieldCheck aria-hidden="true" />
              </div>
              <h3>What is not created</h3>
              <p>
                No investment, purchase, reservation, price, allocation,
                ownership right or participation entitlement is created.
              </p>
            </article>
            <article className="card">
              <div className="card__icon">
                <Building2 aria-hidden="true" />
              </div>
              <h3>Future review gates</h3>
              <p>
                Any future availability would require final structure and
                documentation, jurisdictional eligibility, KYC/KYB, sanctions
                screening and approval.
              </p>
            </article>
          </div>
        </div>
      </section>

      <PageMediaStory page={page} />
    </>
  );
}
