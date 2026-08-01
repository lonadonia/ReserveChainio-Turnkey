import type { Metadata } from "next";
import { Building2, FileSearch, LifeBuoy } from "lucide-react";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/forms/ContactForm";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { PageHero } from "@/components/ui/PageHero";
import { PageMediaStory } from "@/components/ui/PageMediaStory";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getPageDefinition,
  getPageImage,
} from "@/lib/content/pages";
import { buildMetadata } from "@/lib/seo";

const page = getPageDefinition("/contact");

export const metadata: Metadata = buildMetadata("/contact", {
  page,
});

export default function ContactPage() {
  if (!page) {
    notFound();
  }

  return (
    <div className="contact-page">
      <PageHero page={page} image={getPageImage(page)} />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Structured enquiry"
            title="Start with context, scope and the evidence question."
            description="Use this channel for enterprise services, asset onboarding, industrial-buyer requirements, technology licensing, support, media or legal enquiries. Do not send confidential evidence or identity documents."
          />

          <div className="dashboard-grid contact-page__layout">
            <div className="card">
              <ContactForm />
            </div>

            <aside className="grid contact-page__pathways" aria-label="Enquiry pathways">
              <article className="card">
                <div className="card__icon">
                  <Building2 aria-hidden="true" />
                </div>
                <h3>Enterprise and licensing</h3>
                <p>
                  Describe the organisation, intended infrastructure scope and
                  the operating environment you need to evaluate.
                </p>
              </article>
              <article className="card">
                <div className="card__icon">
                  <FileSearch aria-hidden="true" />
                </div>
                <h3>Asset onboarding</h3>
                <p>
                  Outline the asset category and evidence workflow. Do not
                  attach certificates, ownership files or sensitive records to
                  this preview.
                </p>
              </article>
              <article className="card">
                <div className="card__icon">
                  <LifeBuoy aria-hidden="true" />
                </div>
                <h3>Support and legal</h3>
                <p>
                  Select the relevant topic so the enquiry can be triaged
                  without implying service acceptance or an operating
                  commitment.
                </p>
              </article>
            </aside>
          </div>
        </div>
      </section>

      <PageMediaStory page={page} />

      <section className="section-compact surface-band">
        <div className="container-narrow">
          <DisclosurePanel />
        </div>
      </section>
    </div>
  );
}
