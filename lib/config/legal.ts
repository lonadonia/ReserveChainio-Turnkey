import type { LegalNotice } from "../domain/types";

export const MANDATORY_PRELAUNCH_DISCLOSURE =
  "ReserveChain is currently in development. No tokens are being offered or sold through this website. Registration of interest does not constitute an investment, token purchase, asset reservation, price reservation, token allocation or entitlement to participate in any future offering. Any future availability will be subject to the final Swiss corporate and legal structure, definitive offering documentation, asset verification, custody arrangements, jurisdictional eligibility, KYC/KYB, sanctions screening and final approval." as const;

export const MANDATORY_PRELAUNCH_NOTICE_ID =
  "legal-prelaunch-disclosure-en-v1" as const;
export const MANDATORY_PRELAUNCH_NOTICE_VERSION = "prelaunch-en-v1" as const;

export const MANDATORY_DISCLOSURE_PLACEMENTS = [
  "homepage",
  "waitlist",
  "participation",
  "participation-program",
  "asset-program",
  "participant-portal",
  "redemption-portal",
  "footer-legal",
] as const;

export const SHORT_DISCLOSURES = {
  prelaunchStatus:
    "Prelaunch platform — capabilities and operating arrangements remain in development and subject to final approval.",
  illustrativeData:
    "Illustrative demo data only. This interface is not evidence of asset ownership, verification, custody, insurance, valuation, reserves, tokenization or availability.",
  assetProgram:
    "Program structure shown for review. Technical values, evidence and operating arrangements remain pending unless an approved source is explicitly cited.",
  registry:
    "Published demo records illustrate the registry structure; publication does not establish the underlying asset facts.",
  passport:
    "Illustrative Digital Asset Passport. The QR target is a website record, not a live blockchain transaction.",
  proofOfReserves:
    "Proof of Reserves demo. Live inventory, reserve coverage and attestation data are not yet active.",
  participantPortal:
    "Read-only preview. Holdings, transactions and participation functions are planned and disabled.",
  redemptionPortal:
    "Read-only preview. Redemption, settlement, custody release and logistics functions are planned and disabled.",
  generatedImagery:
    "Illustrative visual — not evidence of ReserveChain ownership, verification, custody, insurance or certification.",
  futureCategory: "Future category / pre-launch. No active asset program.",
  restrictedJurisdiction:
    "Availability is subject to jurisdictional eligibility and applicable controls. ReserveChain does not currently intend to offer tokens to residents or persons located in the EU/EEA.",
  formConfirmation: "Your registration of interest has been received.",
} as const;

export const PRELAUNCH_LEGAL_NOTICE: LegalNotice = {
  id: MANDATORY_PRELAUNCH_NOTICE_ID,
  version: 1,
  contentState: "published",
  createdAt: "2026-07-29T00:00:00.000Z",
  updatedAt: "2026-07-29T00:00:00.000Z",
  key: "mandatory-prelaunch-disclosure",
  title: "Prelaunch disclosure",
  body: MANDATORY_PRELAUNCH_DISCLOSURE,
  locale: "en",
  versionLabel: MANDATORY_PRELAUNCH_NOTICE_VERSION,
  effectiveFrom: null,
  approvedByUserId: null,
  requiresAcknowledgement: true,
  placementKeys: MANDATORY_DISCLOSURE_PLACEMENTS,
};

export const LEGAL_CONFIG = {
  mandatoryNotice: PRELAUNCH_LEGAL_NOTICE,
  short: SHORT_DISCLOSURES,
  legalTranslationsRequireReview: true,
  defaultLocale: "en",
} as const;
