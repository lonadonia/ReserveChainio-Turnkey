import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { PageDefinition, PageImage } from "@/lib/content/pages";

import { Breadcrumbs } from "./Breadcrumbs";
import { StatusBadge } from "./StatusBadge";

type PageHeroProps = {
  page: PageDefinition;
  image: PageImage;
};

export function PageHero({ page, image }: PageHeroProps) {
  return (
    <section
      className={`page-hero page-hero--${image.layout ?? "full-bleed"}`}
      data-image={page.image}
    >
      <figure className="page-hero__media">
        <picture>
        <source media="(max-width: 640px)" srcSet={image.mobileSrc} />
        <img src={image.src} alt="" width="1920" height="1080" />
        </picture>
        <figcaption>{image.caption}</figcaption>
      </figure>
      <div className="container page-hero__content">
        <Breadcrumbs route={page.route} current={page.title} />
        <span className="eyebrow">{page.eyebrow}</span>
        <h1>{page.heroTitle}</h1>
        <p className="lead">{page.heroSummary}</p>
        <div className="hero__meta">
          <StatusBadge status={page.status} />
          {page.kind === "asset" || page.status === "illustrative-demo" ? (
            <StatusBadge status="illustrative" label="Illustrative / Demo Data" />
          ) : null}
        </div>
        {page.ctas.length > 0 ? (
          <div className="hero__actions">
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
        ) : null}
      </div>
    </section>
  );
}
