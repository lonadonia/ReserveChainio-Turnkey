import type { Metadata } from "next";
import Link from "next/link";
import { Wrench } from "lucide-react";

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("/maintenance");

export default function MaintenancePage() {
  return (
    <section className="section error-state">
      <div className="container-narrow error-state__inner">
        <Wrench aria-hidden="true" />
        <span className="eyebrow">Controlled service state</span>
        <h1>The platform is temporarily in maintenance mode.</h1>
        <p className="lead">
          Maintenance does not change asset, evidence, program, participation
          or legal status. No cached operational value is being substituted.
        </p>
        <div className="hero__actions">
          <Link className="button button-primary" href="/">
            Retry public site
          </Link>
          <Link className="button button-secondary" href="/legal">
            Review legal status
          </Link>
        </div>
      </div>
    </section>
  );
}
