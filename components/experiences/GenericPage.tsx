import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  CircleOff,
  Database,
  FileClock,
  FileKey2,
  Fingerprint,
  GitBranch,
  Layers3,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import { CtaBlock } from "@/components/ui/CtaBlock";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { Lifecycle } from "@/components/ui/Lifecycle";
import { PageHero } from "@/components/ui/PageHero";
import { PageMediaStory } from "@/components/ui/PageMediaStory";
import { PageOverviewPanel } from "@/components/ui/PageOverviewPanel";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { ReserveSnapshot } from "@/components/ui/ReserveSnapshot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PageDefinition, PageImage } from "@/lib/content/pages";
import {
  assetPrograms,
  documents,
  passports,
  reserveSnapshots,
} from "@/lib/data/canonical";

import { ReferenceFamilyModule } from "./ReferenceFamilyModule";

const routeModules: Readonly<
  Record<
    string,
    readonly {
      title: string;
      body: string;
      icon: typeof Database;
      status?: string;
    }[]
  >
> = {
  "/platform/infrastructure": [
    {
      title: "Canonical asset layer",
      body: "Material-specific identities, evidence links and governed fields provide one source for every public projection.",
      icon: Database,
      status: "in_progress",
    },
    {
      title: "Review & approval layer",
      body: "Role-separated state transitions govern preparation, review, approval and publication.",
      icon: GitBranch,
      status: "in_development",
    },
    {
      title: "Public evidence layer",
      body: "Registry, Passports and reserve modules reveal only the approved public scope and its limitations.",
      icon: Layers3,
      status: "in_progress",
    },
    {
      title: "Integration layer",
      body: "Planned APIs connect qualified laboratories, custody systems, identity controls and future ledgers.",
      icon: Boxes,
      status: "planned",
    },
  ],
  "/platform/technology": [
    {
      title: "Typed domain model",
      body: "Copper containers and Nickel coils retain their own schemas inside a shared governed-record vocabulary.",
      icon: Fingerprint,
      status: "completed",
    },
    {
      title: "Evidence-aware APIs",
      body: "Mobile and enterprise consumers can receive values, source relationships and publication states together.",
      icon: Database,
      status: "in_progress",
    },
    {
      title: "Append-only events",
      body: "Material changes produce sequenced audit records; production hash-chain hardening remains a dependency.",
      icon: GitBranch,
      status: "in_progress",
    },
    {
      title: "Future ledger adapters",
      body: "No network or contract address is configured. Ledger references remain disabled placeholders.",
      icon: Layers3,
      status: "inactive",
    },
  ],
  "/platform/security": [
    {
      title: "Role separation",
      body: "Administrative preparation, independent review, publication and participant access have distinct permissions.",
      icon: LockKeyhole,
      status: "in_progress",
    },
    {
      title: "MFA-ready identity",
      body: "Production identity, MFA, session expiry and account recovery require an approved provider integration.",
      icon: Fingerprint,
      status: "planned",
    },
    {
      title: "Input & file controls",
      body: "Typed validation is implemented; production uploads still require storage isolation and malware scanning.",
      icon: FileKey2,
      status: "in_progress",
    },
    {
      title: "Transport & browser policy",
      body: "Security headers and CSP are prepared, with HSTS finalized at the deployment edge.",
      icon: ShieldCheck,
      status: "in_progress",
    },
  ],
  "/platform/verification": [
    {
      title: "Define scope",
      body: "The asset identifier, technical fields, method and evidence required for a decision are set before review.",
      icon: Fingerprint,
      status: "planned",
    },
    {
      title: "Collect sources",
      body: "Sampling, instrument, laboratory and supporting-document relationships remain attributable and versioned.",
      icon: FileKey2,
      status: "awaiting_information",
    },
    {
      title: "Independent decision",
      body: "A future qualified reviewer records scope and conclusion; no provider is currently represented.",
      icon: ScanSearch,
      status: "planned",
    },
    {
      title: "Approve publication",
      body: "Only source-backed fields approved for public scope can be shown affirmatively.",
      icon: CheckCircle2,
      status: "planned",
    },
  ],
  "/platform/custody": [
    {
      title: "Segregated identity",
      body: "Container or coil references persist through proposed receipt, storage, movement and release records.",
      icon: Fingerprint,
      status: "planned",
    },
    {
      title: "Controlled access",
      body: "Roles, authorized instructions and dual-control events are included in the future operating model.",
      icon: LockKeyhole,
      status: "planned",
    },
    {
      title: "Inventory evidence",
      body: "Custody records would be reconciled with approved physical inventory and exception workflows.",
      icon: Database,
      status: "awaiting_approval",
    },
    {
      title: "No provider claim",
      body: "No custodian, vault, location or insurance arrangement is named in this prelaunch draft.",
      icon: CircleOff,
      status: "inactive",
    },
  ],
  "/platform/tokenization": [
    {
      title: "Approved asset scope",
      body: "Eligibility begins with approved physical identity, evidence, ownership and custody inputs.",
      icon: Fingerprint,
      status: "awaiting_information",
    },
    {
      title: "Legal characterization",
      body: "Final Swiss structure, jurisdictional analysis and definitive documentation are hard dependencies.",
      icon: FileKey2,
      status: "awaiting_approval",
    },
    {
      title: "Transfer controls",
      body: "KYC, KYB, AML, sanctions, eligibility and policy-aware transfers are planned concepts.",
      icon: ShieldCheck,
      status: "planned",
    },
    {
      title: "Issuance disabled",
      body: "No token supply, price, ratio, network, address, allocation or sale exists on this website.",
      icon: CircleOff,
      status: "inactive",
    },
  ],
  "/platform/redemption": [
    {
      title: "Eligibility",
      body: "A future request would first establish participant, jurisdiction and program eligibility.",
      icon: Fingerprint,
      status: "inactive",
    },
    {
      title: "Settlement",
      body: "Token or position settlement mechanics are not configured and cannot be initiated.",
      icon: LockKeyhole,
      status: "inactive",
    },
    {
      title: "Custody release",
      body: "Release would depend on approved instructions, asset identity and custody controls.",
      icon: ShieldCheck,
      status: "planned",
    },
    {
      title: "Physical logistics",
      body: "Packaging, transport, export, insurance and acceptance remain future program-specific dependencies.",
      icon: Boxes,
      status: "planned",
    },
  ],
};

const faqs = [
  {
    question: "Is ReserveChain offering or selling tokens now?",
    answer:
      "No. ReserveChain is in development and no token is being offered, sold, issued, allocated or made available through this website.",
  },
  {
    question: "Does a waitlist registration reserve an allocation or price?",
    answer:
      "No. It is only a non-binding registration of interest and creates no investment, asset, token, price, allocation or participation entitlement.",
  },
  {
    question: "Are the Copper and Nickel records live assets?",
    answer:
      "No. The current records are visibly marked illustrative/demo data. Technical values, ownership, verification, custody, insurance and reserve status remain pending or unpublished.",
  },
  {
    question: "What is a Digital Asset Passport?",
    answer:
      "It is a proposed structured identity that connects an asset ID to technical fields, evidence relationships, documents and controlled change history. The sample is not a certificate or live blockchain transaction.",
  },
  {
    question: "Is Proof of Reserves active?",
    answer:
      "No. The website shows a structurally complete demo with empty metrics awaiting approved inventory and supporting evidence.",
  },
  {
    question: "Is physical redemption available?",
    answer:
      "No. Redemption remains a disabled future workflow dependent on final program, compliance, settlement, custody and logistics arrangements.",
  },
  {
    question: "Is ReserveChain MiCA-compliant?",
    answer:
      "The website makes no such claim. ReserveChain does not currently intend to offer tokens to residents or persons located in the EU/EEA, and any future availability would be jurisdiction-controlled.",
  },
  {
    question: "How can an enterprise begin a discussion?",
    answer:
      "Use the contact form to describe the asset, workflow or infrastructure requirement. An enquiry does not imply acceptance, onboarding or future availability.",
  },
] as const;

function AssetDirectory() {
  return (
    <section className="section surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Program directory"
          title="Initial programs, one canonical source."
          description="Both evidence hubs read from the same records used by the Registry, Passports and reserve preview."
        />
        <DemoDataBanner />
        <div className="grid grid-2" style={{ marginTop: "1rem" }}>
          {assetPrograms.map((program) => (
            <ProgramCard program={program} key={program.id} />
          ))}
        </div>
        <div className="hero__actions">
          <Link className="button button-secondary" href="/assets/future-categories">
            View future categories
          </Link>
          <Link className="button button-secondary" href="/registry">
            Open Asset Registry
          </Link>
        </div>
      </div>
    </section>
  );
}

function PassportDirectory() {
  return (
    <section className="section surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Illustrative passports"
          title="Two material-specific public identities."
          description="Each sample preserves pending technical fields and inactive downstream states."
        />
        <DemoDataBanner />
        <div className="grid grid-2" style={{ marginTop: "1rem" }}>
          {passports.map((passport) => (
            <article className="card" key={passport.passportId}>
              <StatusBadge status={passport.evidenceState} />
              <h3 className="mono">{passport.passportId}</h3>
              <p>
                {passport.materialKind === "copper_powder"
                  ? "Copper Powder batch/container Passport"
                  : "Nickel Wire batch/coil Passport"}
              </p>
              <div className="status-stack">
                {passport.sections.slice(0, 4).map((section) => (
                  <div className="status-row" key={section.key}>
                    <span>{section.label}</span>
                    <StatusBadge status={section.evidenceState} />
                  </div>
                ))}
              </div>
              <Link
                className="card__link"
                href={`/passports/${passport.passportId}`}
              >
                Open Passport <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResourcesModule() {
  return (
    <section className="section surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Publication-controlled library"
          title="Documents disclose their availability."
          description="A prepared slot is not presented as a downloadable or approved document."
        />
        <div className="grid grid-2">
          {documents.map((document) => (
            <DocumentCard document={document} key={document.id} />
          ))}
          <article className="document-card">
            <div className="document-card__icon">
              <FileClock aria-hidden="true" />
            </div>
            <div>
              <StatusBadge status="not_yet_published" />
              <h3>ReserveChain Whitepaper</h3>
              <p>
                In preparation. No definitive architecture, offering or economic
                document is published.
              </p>
            </div>
          </article>
          <article className="document-card">
            <div className="document-card__icon">
              <FileClock aria-hidden="true" />
            </div>
            <div>
              <StatusBadge status="not_yet_published" />
              <h3>Investor presentation</h3>
              <p>
                Publication pending review. No download is exposed in this
                working draft.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function FaqModule() {
  const quickFacts = [
    ["No active offering", "No token is being offered, sold or allocated through this website."],
    ["Illustrative records", "Current Registry, Passport and reserve interfaces use clearly labelled demo data."],
    ["Evidence-gated claims", "Pending values and provider dependencies remain visible instead of being inferred."],
    ["Status-aware answers", "Published guidance follows the current prelaunch and development state."],
  ] as const;

  return (
    <section className="section surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="Plain answers for a prelaunch platform."
          description="Every answer reflects the current status and avoids implying an active offering, reserve, provider or operating arrangement."
        />
        <div className="faq-reference-layout">
          <nav className="faq-topic-rail" aria-label="FAQ topic shortcuts">
            <span className="eyebrow">Topics</span>
            {[0, 2, 4, 6].map((index) => (
              <a href={`#faq-${index + 1}`} key={faqs[index].question}>
                <span>0{index / 2 + 1}</span>
                {faqs[index].question}
              </a>
            ))}
            <Link className="card__link" href="/contact">
              Ask a different question <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </nav>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details className="faq-item" id={`faq-${index + 1}`} key={faq.question}>
                <summary>
                  <span className="faq-item__number">{String(index + 1).padStart(2, "0")}</span>
                  {faq.question}
                  <ChevronDown aria-hidden="true" />
                </summary>
                <div className="faq-item__answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <aside className="faq-facts" aria-label="ReserveChain quick facts">
            <span className="eyebrow">Quick facts</span>
            {quickFacts.map(([title, body]) => (
              <article key={title}>
                <ShieldCheck aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

function NewsModule() {
  const channels = [
    ["Corporate updates", "Formation, governance and approved operating-status notices."],
    ["Program notices", "Approved Copper, Nickel or future program publication events."],
    ["Platform releases", "Material working-draft changes and controlled documentation updates."],
  ] as const;

  return (
    <section className="section surface-band">
      <div className="container">
        <SectionHeading
          eyebrow="Approved publication only"
          title="An announcement exists only after review and release."
          description="The reference archive and category structure are retained, while fabricated launches, partners, events and dates are replaced by truthful empty states."
        />
        <div className="news-reference-layout">
          <div className="no-data news-reference-layout__empty">
            <div className="no-data__inner">
              <CircleOff aria-hidden="true" />
              <span className="eyebrow">No approved announcements</span>
              <h2>No publication is currently available.</h2>
              <p>Future notices require an owner, source, review decision and approved publication state.</p>
            </div>
          </div>
          <div className="news-channel-grid">
            {channels.map(([title, body]) => (
              <article className="card" key={title}>
                <StatusBadge status="not_published" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GenericModules({ page }: { page: PageDefinition }) {
  if (page.route === "/platform/how-it-works") {
    return (
      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Controlled lifecycle"
            title="Every downstream action depends on upstream evidence."
            description="Tokenization, participation and redemption remain inactive; this diagram describes intended sequencing, not current availability."
          />
          <Lifecycle />
        </div>
      </section>
    );
  }

  if (page.route === "/platform/proof-of-reserves") {
    return (
      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Reconciliation demo"
            title="Structurally ready; operationally empty."
            description="The sample awaits approved inventory, eligibility rules, token configuration, historical snapshots and attestation documentation."
          />
          {reserveSnapshots[0] ? (
            <ReserveSnapshot snapshot={reserveSnapshots[0]} />
          ) : null}
        </div>
      </section>
    );
  }

  if (page.route === "/platform/digital-asset-passports") {
    return <PassportDirectory />;
  }

  if (
    page.route === "/assets" ||
    page.route === "/assets/programs" ||
    page.route === "/assets/initial-programs" ||
    page.route === "/assets/industrial-metals"
  ) {
    return <AssetDirectory />;
  }

  if (
    page.route === "/resources" ||
    page.route === "/resources/documentation" ||
    page.route === "/resources/whitepaper" ||
    page.route === "/resources/investor-presentation"
  ) {
    return <ResourcesModule />;
  }

  if (page.route === "/resources/faq") {
    return <FaqModule />;
  }

  if (page.route === "/news") {
    return <NewsModule />;
  }

  const modules = routeModules[page.route];
  if (modules) {
    return (
      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="Architecture overview"
            title="Controls organized by dependency and state."
            description="The working draft distinguishes implemented structure from planned operations and missing approvals."
          />
          <div className="grid grid-4">
            {modules.map(({ title, body, icon: Icon, status }) => (
              <article className="card" key={title}>
                <span className="card__icon">
                  <Icon aria-hidden="true" />
                </span>
                {status ? <StatusBadge status={status} /> : null}
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return null;
}

function needsMandatoryDisclosure(page: PageDefinition): boolean {
  return (
    page.kind === "participation" ||
    page.kind === "portal" ||
    page.route === "/industrial-buyers" ||
    page.route === "/asset-owners"
  );
}

export function GenericPage({
  page,
  image,
}: {
  page: PageDefinition;
  image: PageImage;
}) {
  return (
    <div
      className={`generic-page generic-page--${page.kind}`}
      data-route={page.route}
    >
      <PageHero page={page} image={image} />
      {page.status === "illustrative-demo" ? (
        <section className="section-compact">
          <div className="container">
            <DemoDataBanner />
          </div>
        </section>
      ) : null}

      <PageOverviewPanel image={image} page={page} />

      <GenericModules page={page} />

      <PageMediaStory page={page} />

      <ReferenceFamilyModule page={page} />

      {(page.kind === "enterprise" ||
        page.kind === "market" ||
        page.kind === "strategy") && (
        <section className="section-compact generic-engagement">
          <div className="container">
            <article className="engagement-strip">
              <span className="card__icon">
                <AlertTriangle aria-hidden="true" />
              </span>
              <div>
                <span className="eyebrow">Institutional engagement</span>
                <h3>Engagement begins with dependencies</h3>
                <p>
                  A requirements discussion does not confirm onboarding,
                  technical suitability, asset acceptance, program availability
                  or future participation.
                </p>
              </div>
              <div className="engagement-strip__action">
                <Link className="card__link" href="/contact">
                  Route an enterprise enquiry{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="section-compact generic-page__cta">
        <div className="container">
          <CtaBlock
            eyebrow="Next step"
            title="Continue through a status-aware path."
            description="Review the underlying architecture, inspect the illustrative records or contact ReserveChain with a specific institutional requirement."
            primary={
              page.ctas[0]
                ? { label: page.ctas[0].label, href: page.ctas[0].href }
                : undefined
            }
            secondary={
              page.ctas[1]
                ? { label: page.ctas[1].label, href: page.ctas[1].href }
                : undefined
            }
          />
          {needsMandatoryDisclosure(page) ? (
            <div style={{ marginTop: "1rem" }}>
              <DisclosurePanel compact />
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
