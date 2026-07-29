import Link from "next/link";
import { ArrowRight } from "lucide-react";

type CtaBlockProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaBlock({
  eyebrow = "Continue",
  title,
  description,
  primary = { label: "Explore assets", href: "/assets" },
  secondary = { label: "Contact ReserveChain", href: "/contact" },
}: CtaBlockProps) {
  return (
    <section className="cta-block">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="cta-block__actions">
        <Link className="button button-primary" href={primary.href}>
          {primary.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link className="button button-secondary" href={secondary.href}>
          {secondary.label}
        </Link>
      </div>
    </section>
  );
}
