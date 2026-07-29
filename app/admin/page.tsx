import type { Metadata } from "next";
import {
  Boxes,
  FileStack,
  Flag,
  Languages,
  LayoutTemplate,
  ListChecks,
  ScrollText,
  ShieldCheck,
  Users,
} from "lucide-react";

import { AdminWorkflowClient } from "@/components/admin/AdminWorkflowClient";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAdminWorkflow } from "@/lib/server/admin-workflow";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CMS Architecture Preview | ReserveChain.io",
  description:
    "Noindex illustrative CMS workflow for ReserveChain asset records, controlled publication and append-only audit events.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const CMS_MODULES = [
  {
    title: "Content",
    detail: "Pages, navigation, SEO, languages and reviewed legal notices.",
    icon: LayoutTemplate,
  },
  {
    title: "Asset records",
    detail:
      "Programs, lots, batches, containers, coils and technical field schemas.",
    icon: Boxes,
  },
  {
    title: "Evidence",
    detail:
      "Laboratories, documents, certificates and verification records.",
    icon: FileStack,
  },
  {
    title: "Controls",
    detail:
      "Custody, valuations, insurance, reserve snapshots and approvals.",
    icon: ShieldCheck,
  },
  {
    title: "Passports",
    detail:
      "Status-controlled Digital Asset Passports and publication history.",
    icon: ScrollText,
  },
  {
    title: "Operations",
    detail:
      "Waitlist, enquiries and future participant support queues.",
    icon: Users,
  },
  {
    title: "Locales",
    detail:
      "English first; Spanish and Italian structures await reviewed content.",
    icon: Languages,
  },
  {
    title: "Feature flags",
    detail:
      "Website mode, module visibility and locked safety-critical functions.",
    icon: Flag,
  },
  {
    title: "Audit",
    detail:
      "Append-only activity history with role, version and hash-chain context.",
    icon: ListChecks,
  },
] as const;

export default async function AdminPage() {
  const initialWorkflow = await getAdminWorkflow();

  return (
    <>
      <section className="section surface-band">
        <div className="container-narrow">
          <span className="eyebrow">Internal architecture preview</span>
          <h1>Controlled asset publication, made inspectable.</h1>
          <p className="lead">
            A noindex CMS demonstration showing how an illustrative industrial
            asset record moves from Draft through review and publication
            without converting pending information into verified evidence.
          </p>
          <DemoDataBanner detail="This is a browser-accessible workflow simulation. It is not a secured production administration system and contains no production credentials." />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="CMS topology"
            title="One governance layer for every public surface"
            description="The proposed administration model keeps content, asset identity, evidence, approvals and public visibility separate. Safety-critical transaction and redemption capabilities remain disabled."
          />
          <div className="grid grid-3">
            {CMS_MODULES.map(({ title, detail, icon: Icon }) => (
              <article className="card" key={title}>
                <div className="card__icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Working vertical slice"
            title="Copper batch: Draft to illustrative publication"
            description="Operate the complete demo sequence below. The public asset and passport remain sourced from the shared canonical record, while this isolated event stream demonstrates approval mechanics."
          />
          <AdminWorkflowClient initialWorkflow={initialWorkflow} />
        </div>
      </section>
    </>
  );
}
