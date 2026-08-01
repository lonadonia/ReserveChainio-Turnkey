/* eslint-disable @next/next/no-img-element -- Media cards use local optimized AVIF assets. */
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CircleAlert,
  Database,
  FileKey2,
  Fingerprint,
  GitBranch,
  Landmark,
  Layers3,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PageDefinition } from "@/lib/content/pages";

type CompactItem = Readonly<{
  title: string;
  body: string;
  icon: LucideIcon;
  status?: string;
}>;

function CompactGrid({ items }: { items: readonly CompactItem[] }) {
  return (
    <div className="reference-icon-grid" data-count={items.length}>
      {items.map(({ title, body, icon: Icon, status }, index) => (
        <article className="reference-icon-card" key={title}>
          <div className="reference-icon-card__topline">
            <span className="reference-icon-card__icon">
              <Icon aria-hidden="true" />
            </span>
            <span className="reference-icon-card__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          {status ? <StatusBadge status={status} /> : null}
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}

function AboutModule() {
  const values: readonly CompactItem[] = [
    {
      title: "Evidence before claims",
      body: "Physical identity and approved source records precede public conclusions.",
      icon: ScanSearch,
    },
    {
      title: "Traceable records",
      body: "Identifiers, sources and review states remain connected across every projection.",
      icon: Fingerprint,
    },
    {
      title: "Independent review",
      body: "Preparation, review and publication are designed as distinct responsibilities.",
      icon: BadgeCheck,
    },
    {
      title: "Controlled access",
      body: "Sensitive records and future workflows remain bounded by role and approval.",
      icon: LockKeyhole,
    },
    {
      title: "Institutional discipline",
      body: "Architecture is documented with visible dependencies and limitations.",
      icon: Landmark,
    },
    {
      title: "Measured expansion",
      body: "New categories require their own evidence, rights and operating model.",
      icon: GitBranch,
    },
  ];

  return (
    <section className="section reference-module surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Operating principles"
          title="Built for traceability, clarity and controlled expansion."
          description="The reference system becomes a calmer institutional framework: every visual promise is replaced by a source, state or clearly labelled dependency."
        />
        <CompactGrid items={values} />
      </div>
    </section>
  );
}

function GovernanceModule() {
  const principles: readonly CompactItem[] = [
    {
      title: "Integrity",
      body: "Records preserve source, owner, state and review responsibility.",
      icon: ShieldCheck,
      status: "inactive",
    },
    {
      title: "Accountability",
      body: "Proposed roles separate preparation, review, approval and publication.",
      icon: Building2,
      status: "inactive",
    },
    {
      title: "Fair process",
      body: "Exceptions and missing inputs remain visible rather than silently inferred.",
      icon: BadgeCheck,
      status: "inactive",
    },
    {
      title: "Transparency",
      body: "Public projections expose only approved scope and current limitations.",
      icon: ScanSearch,
      status: "inactive",
    },
    {
      title: "Risk control",
      body: "Legal, asset, provider and operational dependencies have separate gates.",
      icon: CircleAlert,
      status: "inactive",
    },
    {
      title: "Change history",
      body: "Material publication events are designed to remain attributable and ordered.",
      icon: GitBranch,
      status: "inactive",
    },
  ];
  const controlledDocumentSlots = [
    "Unconfigured controlled document slot 01",
    "Unconfigured controlled document slot 02",
    "Unconfigured controlled document slot 03",
    "Unconfigured controlled document slot 04",
  ] as const;

  return (
    <section className="section reference-module surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Governance framework"
          title="Responsibilities organized before policies are presented as active."
          description="No board member, committee, policy or approval is invented. The interface shows the proposed control architecture and its present state."
        />
        <CompactGrid items={principles} />
        <div className="controlled-document-row">
          {controlledDocumentSlots.map((title) => (
            <article key={title}>
              <FileKey2 aria-hidden="true" />
              <div>
                <strong>{title}</strong>
                <span>No controlled document configured or published</span>
              </div>
              <StatusBadge status="not_published" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const participationSteps: readonly CompactItem[] = [
  {
    title: "Register interest",
    body: "Record a non-binding expression of interest and relevant context.",
    icon: Fingerprint,
    status: "in_progress",
  },
  {
    title: "Check jurisdiction",
    body: "Future eligibility would depend on approved geographic and legal rules.",
    icon: Landmark,
    status: "planned",
  },
  {
    title: "Review eligibility",
    body: "KYC/KYB, sanctions and suitability controls remain future dependencies.",
    icon: ShieldCheck,
    status: "planned",
  },
  {
    title: "Publish documentation",
    body: "Definitive terms and disclosures must exist before any future decision.",
    icon: FileKey2,
    status: "awaiting_approval",
  },
  {
    title: "Await final approval",
    body: "No price, allocation, token or participation right is created today.",
    icon: LockKeyhole,
    status: "inactive",
  },
];

function ParticipationModule() {
  return (
    <section className="section reference-module surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Controlled pathway"
          title="Interest can be recorded; participation is not active."
          description="The process mirrors the reference sequence while keeping every future legal, eligibility and approval gate explicit."
        />
        <CompactGrid items={participationSteps} />
      </div>
    </section>
  );
}

const enterpriseSteps: readonly CompactItem[] = [
  {
    title: "Scope the requirement",
    body: "Define the institution, asset class, users and intended operating boundary.",
    icon: Building2,
  },
  {
    title: "Map identity",
    body: "Establish program, lot, batch and item-level record requirements.",
    icon: Fingerprint,
  },
  {
    title: "Define evidence",
    body: "Identify documents, methods, reviewers and publication permissions.",
    icon: ScanSearch,
  },
  {
    title: "Design controls",
    body: "Separate access, state transitions, exceptions and approvals.",
    icon: ShieldCheck,
  },
  {
    title: "Review interfaces",
    body: "Align internal workflows, public projections and integration boundaries.",
    icon: Layers3,
  },
  {
    title: "Report readiness",
    body: "Document completed work and unresolved dependencies without implying launch.",
    icon: GitBranch,
  },
];

const enterpriseMedia = [
  {
    title: "Asset onboarding",
    image: "/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative-card.avif",
  },
  {
    title: "Industrial review",
    image: "/images/generated/enterprise/industrial-buyer-material-review-illustrative-card.avif",
  },
  {
    title: "Modular infrastructure",
    image: "/images/generated/enterprise/technology-licensing-white-label-illustrative-card.avif",
  },
] as const;

function EnterpriseModule() {
  return (
    <section className="section reference-module surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Engagement architecture"
          title="A staged path from requirement to documented readiness."
          description="The interface borrows the reference journey structure without promising onboarding, deployment, issuance or a commercial outcome."
        />
        <CompactGrid items={enterpriseSteps} />
        <div className="reference-media-row">
          {enterpriseMedia.map((item) => (
            <figure key={item.title}>
              <img src={item.image} alt={`Illustrative ${item.title.toLowerCase()} context`} width="1000" height="1250" loading="lazy" />
              <figcaption>
                <strong>{item.title}</strong>
                <span>Illustrative context · scope remains subject to review.</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function LegalModule({ route }: { route: string }) {
  const antiFraud = route === "/legal/anti-fraud";
  const items: readonly CompactItem[] = antiFraud
    ? [
        {
          title: "Verify the domain",
          body: "Use only published ReserveChain channels and inspect links before responding.",
          icon: ScanSearch,
        },
        {
          title: "Reject payment requests",
          body: "This prelaunch website does not request token, asset or allocation payments.",
          icon: CircleAlert,
        },
        {
          title: "Protect credentials",
          body: "Do not disclose passwords, recovery codes or identity documents to unsolicited contacts.",
          icon: LockKeyhole,
        },
        {
          title: "Report impersonation",
          body: "Preserve the suspicious message and route it through the approved contact path.",
          icon: ShieldCheck,
        },
      ]
    : [
        {
          title: "Current status",
          body: "ReserveChain remains a prelaunch working draft and no token is offered.",
          icon: CircleAlert,
        },
        {
          title: "Information limits",
          body: "Illustrative interfaces are not evidence, advice, terms or operating confirmation.",
          icon: FileKey2,
        },
        {
          title: "Eligibility boundaries",
          body: "Future access would depend on approved jurisdiction and compliance controls.",
          icon: Landmark,
        },
        {
          title: "Approval gates",
          body: "Asset, provider, corporate and legal records must be approved before affirmative claims.",
          icon: BadgeCheck,
        },
      ];

  return (
    <section className="section reference-module reference-module--warning surface-band">
      <div className="container">
        <SectionHeading
          eyebrow={antiFraud ? "Fraud prevention" : "Legal guardrails"}
          title={antiFraud ? "Pause, verify and use approved channels." : "Read every interface in its current legal context."}
          description={antiFraud ? "No person or message should override the explicit no-offer and prelaunch state shown on this website." : "The visual hierarchy makes restrictions prominent without replacing the complete terms, privacy or risk text."}
        />
        <CompactGrid items={items} />
        <div className="reference-module__action">
          <Link className="button button-secondary" href="/contact">
            Use the approved contact route <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SupportModule() {
  const items: readonly CompactItem[] = [
    { title: "Platform", body: "Architecture, status and interface questions.", icon: Layers3 },
    { title: "Asset programs", body: "Program identity and evidence-structure questions.", icon: Fingerprint },
    { title: "Documents", body: "Publication state and controlled-resource questions.", icon: FileKey2 },
    { title: "Enterprise", body: "Institutional workflow and licensing enquiries.", icon: Building2 },
    { title: "Security", body: "Suspected fraud or security-related concerns.", icon: ShieldCheck },
    { title: "Data records", body: "Registry, Passport and status interpretation.", icon: Database },
  ];
  return (
    <section className="section reference-module surface-band">
      <div className="container">
        <SectionHeading eyebrow="Support directory" title="Route the question with the right context." description="Choose a topic before contacting ReserveChain so the working-draft enquiry can be triaged without implying service acceptance." />
        <CompactGrid items={items} />
      </div>
    </section>
  );
}

export function ReferenceFamilyModule({ page }: { page: PageDefinition }) {
  if (page.route === "/about") return <AboutModule />;
  if (page.route === "/governance") return <GovernanceModule />;
  if (page.kind === "participation") return <ParticipationModule />;
  if (page.kind === "enterprise" || page.kind === "market" || page.kind === "strategy") {
    return <EnterpriseModule />;
  }
  if (page.kind === "legal") return <LegalModule route={page.route} />;
  if (page.kind === "support") return <SupportModule />;
  return null;
}
