import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { PageDefinition, PageImage } from "@/lib/content/pages";

import { Breadcrumbs } from "./Breadcrumbs";
import { StatusBadge } from "./StatusBadge";

type PageHeroProps = {
  page: PageDefinition;
  image: PageImage;
};

function splitHeroTitle(title: string): readonly [string, string | null] {
  const words = title.trim().split(/\s+/);
  if (words.length < 6) return [title, null];

  const accentLength = words.length > 10 ? 4 : 3;
  return [
    words.slice(0, -accentLength).join(" "),
    words.slice(-accentLength).join(" "),
  ];
}

export function PageHero({ page, image }: PageHeroProps) {
  const [title, accent] = splitHeroTitle(page.heroTitle);
  const railItems = page.sections.slice(0, 5);
  const mobileWebp = image.mobileSrc.replace(/\.avif$/i, ".webp");
  const desktopWebp = image.src.replace(/\.avif$/i, ".webp");

  return (
    <>
      <section
        className={`page-hero page-hero--${image.layout ?? "full-bleed"}`}
        data-image={page.image}
        data-kind={page.kind}
        data-status={page.status}
      >
        <figure className="page-hero__media">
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
        <div className="container page-hero__content">
          <Breadcrumbs route={page.route} current={page.title} />
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>
            {title}
            {accent ? (
              <>
                {" "}
                <span className="page-hero__accent">{accent}</span>
              </>
            ) : null}
          </h1>
          <p className="lead">{page.heroSummary}</p>
          <div className="hero__meta">
            <StatusBadge status={page.status} />
            {page.kind === "asset" || page.status === "illustrative-demo" ? (
              <StatusBadge
                status="illustrative"
                label="Illustrative / Demo Data"
              />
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

      {railItems.length > 0 ? (
        <section
          className="page-hero-rail"
          aria-label={`${page.title} overview`}
        >
          <div
            className="container page-hero-rail__grid"
            data-count={railItems.length}
          >
            {railItems.map((section, index) => (
              <article className="page-hero-rail__item" key={section.id}>
                <span className="page-hero-rail__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>
                    <Link href={`#${section.id}`}>{section.title}</Link>
                  </h2>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
