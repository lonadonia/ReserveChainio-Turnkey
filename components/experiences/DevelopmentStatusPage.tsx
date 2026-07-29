import { PageHero } from "@/components/ui/PageHero";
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
    <>
      <PageHero page={page} image={image} />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Status discipline"
            title="Foundation work is not the same as operational readiness."
            description="Completed labels are limited to the explicit working-draft scope. Asset, provider, legal and launch dependencies remain incomplete until approved source records exist."
          />
          <div className="grid grid-2">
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
    </>
  );
}
