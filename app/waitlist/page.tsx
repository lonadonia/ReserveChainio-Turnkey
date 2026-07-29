import type { Metadata } from "next";
import { Building2, ClipboardCheck, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";

import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

  return (
    <>
      <PageHero page={page} image={getPageImage(page)} />

      <section className="section">
        <div className="container-narrow">
          <DisclosurePanel />
        </div>
      </section>

      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Non-binding registration"
            title="Tell us which infrastructure matters to your organisation."
            description="Registration helps ReserveChain understand institutional, industrial and advisory interest while the Swiss corporate, legal, asset and operating structures remain in development."
          />

          <div className="dashboard-grid">
            <div className="card">
              <WaitlistForm />
            </div>

            <aside className="grid" aria-label="Registration context">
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
                  documentation, jurisdictional eligibility, KYC/KYB,
                  sanctions screening and approval.
                </p>
              </article>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
