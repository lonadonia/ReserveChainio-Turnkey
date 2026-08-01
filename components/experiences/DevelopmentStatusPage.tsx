import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CtaBlock } from "@/components/ui/CtaBlock";
import { PageHero } from "@/components/ui/PageHero";
import { PageMediaStory } from "@/components/ui/PageMediaStory";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PageDefinition, PageImage } from "@/lib/content/pages";

const workstreams = [
  {
    group: "Corporate",
    items: [
      ["Swiss corporate structure", "in_progress", "Formation and final operating structure remain in progress."],
      ["Governance framework", "planned", "Roles and policy approvals remain to be formally established."],
      ["Legal documentation", "awaiting_approval", "Definitive documents are not yet approved or published."],
    ],
  },
  {
    group: "Technology",
    items: [
      ["Public working draft", "completed", "Responsive public application and shared content architecture."],
      ["Canonical demo data layer", "completed", "Material-specific schemas, statuses and shared projections."],
      ["Admin/CMS vertical slice", "in_progress", "Controlled review and append-only audit demonstration."],
      ["Production security controls", "planned", "Identity provider, MFA, WAF and production monitoring remain dependencies."],
    ],
  },
  {
    group: "Asset onboarding",
    items: [
      ["Copper Powder record", "awaiting_information", "Technical and supporting source records are pending."],
      ["Nickel Wire record", "awaiting_information", "Technical and supporting source records are pending."],
      ["Independent verification", "planned", "No laboratory or verifier is confirmed."],
      ["Custody arrangements", "awaiting_approval", "No provider or location is represented."],
      ["Insurance", "inactive", "No insurance arrangement is represented."],
    ],
  },
  {
    group: "Future operations",
    items: [
      ["Tokenization", "inactive", "No token is offered, issued, allocated or active."],
      ["Proof of Reserves", "planned", "Demo architecture awaits approved inventory and attestation inputs."],
      ["Physical redemption", "inactive", "Future workflow remains disabled behind feature controls."],
      ["Mobile applications", "planned", "Shared API-ready data models exist; native apps are not implemented."],
      ["Launch readiness", "awaiting_approval", "Depends on corporate, legal, asset, evidence and operating approvals."],
    ],
  },
] as const;

export function DevelopmentStatusPage({
  page,
  image,
}: {
  page: PageDefinition;
  image: PageImage;
}) {
  return (
    <div className="development-status-page">
      <PageHero page={page} image={image} />

      <section className="section-compact development-summary surface-band">
        <div className="container development-summary__grid">
          {[
            ["04", "Controlled workstreams", "Corporate, technology, asset onboarding and future operations"],
            ["02", "Implemented foundations", "Public experience and canonical demo data layer"],
            ["05", "Approval dependencies", "Legal, evidence, custody, insurance and launch readiness"],
            ["00", "Active offerings", "No token, allocation, reserve or redemption is active"],
          ].map(([value, label, note]) => (
            <article key={label}>
              <strong>{value}</strong>
              <div>
                <span>{label}</span>
                <p>{note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Status discipline"
            title="Foundation work is not the same as operational readiness."
            description="Completed labels are limited to the explicit working-draft scope. Asset, provider, legal and launch dependencies remain incomplete until approved source records exist."
          />
          <div className="grid development-workstream-grid">
            {workstreams.map((workstream) => (
              <section className="dashboard-panel" key={workstream.group}>
                <h3>{workstream.group}</h3>
                <div className="status-stack">
                  {workstream.items.map(([label, status, note]) => (
                    <article className="status-item" key={label}>
                      <div className="status-row">
                        <strong>{label}</strong>
                        <StatusBadge status={status} />
                      </div>
                      <p>{note}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <PageMediaStory page={page} />

      <section className="section-compact surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Readiness sequence"
            title="Progress moves through explicit evidence and approval gates."
            description="A completed interface or schema does not advance the corporate, asset, provider or operating state automatically."
          />
          <ol className="development-roadmap">
            {[
              ["Foundation", "completed", "Public shell and central data structures"],
              ["Evidence intake", "awaiting_information", "Approved program and source records"],
              ["Independent review", "planned", "Qualified reviewers and decisions"],
              ["Operating arrangements", "awaiting_approval", "Custody, insurance and legal controls"],
              ["Readiness decision", "inactive", "Final approval before any future operation"],
            ].map(([title, status, note], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <StatusBadge status={status} />
                  <h3>{title}</h3>
                  <p>{note}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className="card__link" href="/contact">
            Ask about a specific workstream <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-compact">
        <div className="container">
          <CtaBlock
            eyebrow="Status review"
            title="Follow the evidence, not a visual completion signal."
            description="Use the architecture and resource pages to inspect what is represented, what remains planned and what still requires approved inputs."
            primary={{ label: "How it works", href: "/platform/how-it-works" }}
            secondary={{ label: "Browse resources", href: "/resources" }}
          />
        </div>
      </section>
    </div>
  );
}
