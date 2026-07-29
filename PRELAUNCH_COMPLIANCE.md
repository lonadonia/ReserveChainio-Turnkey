# Prelaunch compliance and claims discipline

## Scope

This document records the controls applied to the ReserveChain working draft. It is
an implementation guide, not legal advice and not a substitute for review by
qualified Swiss and jurisdiction-specific counsel.

ReserveChain is represented as being in Swiss pre-incorporation and prelaunch
development. The website must not imply an active offer, issued token, completed
asset onboarding, or confirmed operating provider.

## Mandatory disclosure

The canonical English disclosure is:

> ReserveChain is currently in development. No tokens are being offered or sold
> through this website. Registration of interest does not constitute an investment,
> token purchase, asset reservation, price reservation, token allocation or
> entitlement to participate in any future offering. Any future availability will be
> subject to the final Swiss corporate and legal structure, definitive offering
> documentation, asset verification, custody arrangements, jurisdictional
> eligibility, KYC/KYB, sanctions screening and final approval.

Its single source is `MANDATORY_PRELAUNCH_DISCLOSURE` in
`lib/config/legal.ts`. The versioned legal record is
`legal-prelaunch-disclosure-en-v1`, version label `prelaunch-en-v1`.

The disclosure is rendered prominently on or through:

- homepage;
- Copper Powder and Nickel Wire program pages;
- participation pages;
- waitlist;
- participant portal preview;
- redemption portal preview;
- relevant Registry/Passport participation contexts; and
- footer legal area.

It must remain readable and must not be reduced to a tooltip or an unreadable footer
line.

## Current legal posture

- No tokens are offered, sold, issued, allocated, reserved, or available through the
  website.
- Registration of interest is non-binding.
- No asset or token price is reserved.
- No investment is accepted.
- No ownership, return, liquidity, or participation entitlement is created.
- Tokenization, transfers, live reserve data, and redemption execution are disabled.
- ReserveChain does not currently intend to offer tokens to residents or persons
  located in the EU/EEA.
- The site does not claim MiCA compliance.
- Any future availability is conditional on final structure, documents, evidence,
  providers, eligibility, KYC/KYB, AML, sanctions screening, transfer controls, and
  final approval.

The current EU/EEA statement is an expressed intention, not a complete restricted
jurisdiction policy. Final country and person rules require counsel and a maintained
policy source.

## Evidence-before-claims control

Editorial publication alone never authorizes an asset claim. The central gate
requires a record to be:

- content-published;
- publication-published;
- evidence-approved for publication;
- linked to an approval; and
- non-illustrative.

The specific field must also cite valid approved source records.

Current public asset records deliberately fail the evidence and non-illustrative
conditions. They are interface demonstrations only.

## Required status labels

Use:

- Proposed
- Planned
- In development
- Prelaunch
- Subject to final approval
- Illustrative
- Pending verification
- Verification in progress
- Approved for publication
- Not published
- Not yet active
- Awaiting approved inventory
- Documentation pending
- Pending approved specification

Use `ILLUSTRATIVE / DEMO DATA` persistently for all demo records, dashboards,
Passports, Registry entries, and reserve structures.

Use `FUTURE CATEGORY / PRE-LAUNCH` for precious metals, gemstones, energy assets,
real estate, art and collectibles, and other future categories.

## Restricted affirmative terms

Do not present the following as current facts without approved, record-specific
evidence:

- Verified
- Certified
- In Custody
- Insured
- Tokenized
- Available
- Redeemable
- Owned
- Backed
- Audited
- Accredited
- Reserved
- Reconciled

The words may appear in explanatory or negative contexts, such as “not verified” or
“verified inventory is awaiting approved data,” provided the complete phrase is
clear.

## Prohibited unsupported content

Do not invent or infer:

- token names, tickers, supply, price, asset-to-token ratio, allocation, vesting,
  network, contract address, transaction, or return;
- reserve totals, coverage ratios, inventory quantity, redemption quantity, or
  holdings;
- laboratory, custodian, insurer, auditor, adviser, partner, client, facility, or
  logistics provider;
- certificate number, signature, address, test result, or provider mark;
- purity, particle size, weight, length, diameter result, packaging, tolerance, or
  handling requirement;
- ownership, custody, insurance, valuation, verification, or reserve completion;
- regulatory approval, MiCA compliance, ISO/SOC certification, or globally compliant
  status;
- team members, testimonials, news, events, launches, market statistics, financial
  projections, or operating metrics; or
- liquidity, trading, marketplace access, guaranteed redemption, or guaranteed
  returns.

The 0.025 mm Nickel program name may be used because it is in the authoritative brief.
It is not an approved measurement result for the illustrative coil.

## Participation and the 20% methodology

Participation content describes a possible future process only. It must never:

- invite an immediate token purchase;
- confirm eligibility;
- promise access or priority;
- reserve a discount, price, asset, or allocation;
- calculate an actual token quantity;
- accept payment; or
- imply that future terms are final.

The “20% Discount Methodology” route is an explanatory, conditional structure. Any
future methodology, reference price, timing, eligibility, limits, and documentation
remain subject to approval. No current price or worked investment example is
displayed.

## Waitlist controls

The waitlist requires:

- identity/contact fields;
- country;
- participant/entity type;
- interest area;
- consent;
- explicit acknowledgement of the prelaunch disclosure; and
- server-side Zod validation.

The stored record includes the acknowledged legal-notice version. The only compliant
success message is:

> Your registration of interest has been received.

Do not replace it with “allocation confirmed,” “price reserved,” “tokens reserved,”
“investment accepted,” or equivalent language.

The demo JSONL store is not approved production personal-data infrastructure.

## Portal controls

Participant and redemption portals are:

- read-only previews;
- visibly planned/inactive;
- free of production credentials;
- free of fake holdings and transactions;
- unable to initiate purchase, transfer, burn, settlement, custody release,
  logistics, or redemption; and
- controlled by safety-critical feature flags.

No demo password is published.

## Asset, Registry, Passport, and reserve controls

- All demo records show the persistent illustrative label.
- Technical fields are null and have pending state/reason text.
- Documents are placeholders with explicit availability states.
- Passport QR codes resolve to a website preview, not a blockchain.
- Blockchain network, address, and transaction values are null.
- Proof of Reserves metrics are null, not zero.
- No coverage ratio or attestation is shown.
- Registry publication is not described as ownership or title.
- Generated imagery is captioned as illustrative and cannot establish evidence.

## Imagery controls

Generated scenes must not be presented as an actual:

- ReserveChain asset holding;
- laboratory or test;
- custodian or facility;
- certificate;
- inventory count;
- insurance arrangement;
- reserve attestation;
- token or transaction; or
- redemption shipment.

Images contain no fake labels, provider names, reserve numbers, company names,
addresses, contract details, watermarks, or certificate text. See
`IMAGE_GENERATION_LOG.md`.

## Translation controls

English is the controlling working copy. Spanish and Italian interface architecture
is prepared, but substantive legal translations require:

1. a controlled translation;
2. legal review in the target language and relevant jurisdictions;
3. a versioned approval record;
4. an effective date;
5. parity review against English; and
6. explicit publication.

Legal fallback text must not be labelled as an approved translation.

## Automated controls

`npm run check:claims`:

- scans application TypeScript/TSX for high-risk offering and reserve patterns;
- confirms the mandatory disclosure is defined exactly once;
- checks required disclosure consumers;
- verifies that contract address, supply, ratio, and price remain null in seed data.

Tests also cover evidence-field source requirements, demo states, disclosure
versioning, feature flags, and ordered admin transitions.

Automated scanning is a guardrail, not legal review. New copy, routes, assets, form
messages, and integrations require human claims review.

## Publication checklist

Before publishing any affirmative asset fact:

1. Identify the exact record and field.
2. Confirm the source document is authentic, permitted, current, and redacted.
3. Confirm the relevant provider or responsible party.
4. Complete domain review.
5. Complete legal and compliance review where required.
6. Record the approved version and scope.
7. Confirm the record is non-illustrative.
8. Publish the specific field rather than a broader inferred claim.
9. Check every downstream consumer for consistency.
10. Preserve the audit event and rollback path.

Before enabling any offering, transfer, reserve, or redemption feature, complete a
separate production-readiness and legal authorization process. A content approval is
not operational authorization.
