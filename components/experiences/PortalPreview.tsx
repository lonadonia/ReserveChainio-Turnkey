import {
  BadgeCheck,
  CircleDollarSign,
  FileText,
  Fingerprint,
  LockKeyhole,
  PackageOpen,
  Settings,
  ShieldAlert,
  Truck,
  UserRound,
} from "lucide-react";

import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { DisclosurePanel } from "@/components/ui/DisclosurePanel";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PageDefinition, PageImage } from "@/lib/content/pages";

type PortalPreviewProps = {
  page: PageDefinition;
  image: PageImage;
  mode: "participant" | "redemption";
};

export function PortalPreview({ page, image, mode }: PortalPreviewProps) {
  const redemption = mode === "redemption";
  const navigation = redemption
    ? [
        ["Request overview", PackageOpen],
        ["Asset selection", Fingerprint],
        ["Compliance", BadgeCheck],
        ["Settlement", CircleDollarSign],
        ["Custody release", LockKeyhole],
        ["Logistics", Truck],
        ["Documents", FileText],
        ["Support", ShieldAlert],
      ]
    : [
        ["Overview", UserRound],
        ["Eligibility", BadgeCheck],
        ["Programs", Fingerprint],
        ["Documents", FileText],
        ["Passports", PackageOpen],
        ["Reserve information", ShieldAlert],
        ["Security", LockKeyhole],
        ["Settings", Settings],
      ];

  return (
    <>
      <PageHero page={page} image={image} />
      <section className="section-compact">
        <div className="container">
          <DemoDataBanner detail="Read-only architecture preview. No account, holding, transaction, payment, reserve entitlement or redemption position is represented." />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={redemption ? "Future redemption access" : "Participant workspace"}
            title={
              redemption
                ? "A gated release workflow, entirely disabled."
                : "Institutional account structure without fake credentials."
            }
            description={
              redemption
                ? "Eligibility, settlement, custody release and logistics would each require approved rules and evidence. No request can be submitted in prelaunch."
                : "Profile, compliance, document and evidence surfaces are modeled now. Financial and transaction functions remain off behind locked feature flags."
            }
          />
          <div className="portal-shell">
            <header className="portal-shell__topbar">
              <div>
                <span className="eyebrow">ReserveChain portal</span>
                <strong>{redemption ? "Redemption preview" : "Participant preview"}</strong>
              </div>
              <StatusBadge status="inactive" label="Planned / inactive" />
            </header>
            <div className="portal-shell__layout">
              <aside className="portal-shell__sidebar">
                <nav className="portal-shell__nav" aria-label="Portal preview sections">
                  {navigation.map(([label, Icon], index) => (
                    <span className={index === 0 ? "active" : ""} key={label as string}>
                      <Icon aria-hidden="true" />
                      {label as string}
                    </span>
                  ))}
                </nav>
              </aside>
              <div className="portal-shell__content">
                <div className="grid grid-3">
                  {(
                    redemption
                      ? [
                          ["Eligible position", "No eligible position"],
                          ["Compliance state", "Not started"],
                          ["Request state", "Feature inactive"],
                        ]
                      : [
                          ["Eligibility", "Not assessed"],
                          ["KYC / KYB", "Not started"],
                          ["Available programs", "No active programs"],
                        ]
                  ).map(([label, value]) => (
                    <article className="metric" key={label}>
                      <span className="metric__label">{label}</span>
                      <strong className="metric__value metric__value--pending">
                        {value}
                      </strong>
                      <StatusBadge status="inactive" />
                    </article>
                  ))}
                </div>
                <article className="feature-inactive" style={{ marginTop: "1rem" }}>
                  <LockKeyhole aria-hidden="true" />
                  <h3>
                    {redemption
                      ? "Redemption execution is disabled"
                      : "Holdings and transactions are disabled"}
                  </h3>
                  <p>
                    Activation requires final corporate and legal structure,
                    approved program documentation, participant eligibility,
                    verified assets, custody controls and production security.
                  </p>
                  <button className="button button-secondary" disabled type="button">
                    Planned feature
                  </button>
                </article>
              </div>
            </div>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <DisclosurePanel compact />
          </div>
        </div>
      </section>
    </>
  );
}
