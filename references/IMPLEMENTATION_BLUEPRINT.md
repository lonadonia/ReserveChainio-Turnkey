# ReserveChain implementation blueprint

## Decision basis

This blueprint follows the complete 25-page developer brief and the native-resolution
review of all 51 reference images. The PDF controls scope and status. The images
contribute information architecture, density, visual rhythm, and component ideas only.

The production draft will communicate one controlled chain of trust:

`PHYSICAL ASSET → VERIFY → VALUE → CUSTODY → DIGITAL ASSET PASSPORT → TOKENIZE → RECONCILE → PARTICIPATE → REDEEM`

Every step after the physical asset may be pending, planned, inactive, or unpublished.
No visual treatment may imply that a step is complete without an approved canonical
record.

## Final route architecture

### Core and company

- `/`
- `/about`
- `/development-status`
- `/governance`
- `/news`
- `/contact`

### Platform

- `/platform/how-it-works`
- `/platform/infrastructure`
- `/platform/technology`
- `/platform/security`
- `/platform/verification`
- `/platform/custody`
- `/platform/proof-of-reserves`
- `/platform/digital-asset-passports`
- `/platform/tokenization`
- `/platform/redemption`

### Assets and public evidence

- `/assets`
- `/assets/programs`
- `/assets/initial-programs`
- `/assets/industrial-metals`
- `/assets/copper-powder`
- `/assets/copper-powder/gallery`
- `/assets/nickel-wire`
- `/assets/nickel-wire/gallery`
- `/assets/future-categories`
- `/registry`
- `/registry/assets/[assetId]`
- `/passports/[passportId]`

### Participation

- `/participation`
- `/participation/overview`
- `/participation/acquisition-process`
- `/participation/discount-methodology`
- `/participation/eligibility`
- `/participation/restricted-jurisdictions`
- `/waitlist`

### Markets and enterprise

- `/industrial-buyers`
- `/asset-owners`
- `/enterprise`
- `/enterprise/tokenization`
- `/enterprise/licensing`
- `/strategy/future-of-rwa`

### Resources and legal

- `/resources`
- `/resources/documentation`
- `/resources/whitepaper`
- `/resources/investor-presentation`
- `/resources/faq`
- `/legal/risk-disclosure`
- `/legal/anti-fraud`
- `/legal`
- `/legal/privacy`
- `/legal/terms`
- `/support`

### Portals and internal demo

- `/portal`
- `/portal/redemption`
- `/admin` (noindex, feature-flagged demonstration)
- `/maintenance`

The 51 PDF assignments map to one route each. The Registry, Passport detail, admin
demo, and maintenance routes are deliberate platform additions rather than screenshot
duplicates.

## Reference consolidation decisions

- Homepage: use image 20's broad section order, image 38's lifecycle clarity, and
  image 42's status discipline.
- About: merge the identity narrative from images 04/29 with the evidence-first
  positioning and development-status panel from image 23.
- Governance: retain the framework, committee-purpose, and controlled-document
  patterns from images 17/18; remove invented people, committees, and approved policy
  claims.
- News: merge images 06/37 into one CMS-driven library with a truthful no-approved-
  announcements state.
- Whitepaper: images 02/41 are the same binary concept; keep the clear "in
  preparation" status and planned chapter outline only.
- Industrial Buyers: merge images 25/50/43 into one inquiry-led procurement journey;
  remove marketplace, pricing, ordering, and live-settlement claims.
- Tokenization: images 26/30 are exact duplicates; one proposed-control architecture
  becomes the canonical component used by platform and enterprise pages.
- Licensing: combine image 34's architecture-led hero with image 21's engagement-model
  comparison; every module receives a maturity state.
- Copper: combine image 44's document/structured-data split with image 51's gallery
  taxonomy. Do not reuse its certificate, packaging, purity, passport, or reserve facts.
- Nickel: combine image 19's evidence-hub hierarchy with image 40's gallery taxonomy.
  Do not reuse its certificate, labels, weights, custody location, or purity.
- Proof of Reserves: use image 36's methodology/dashboard information architecture,
  with null metrics, pending data, exception states, and persistent demo labels.
- How it works / Assets: one shared responsive lifecycle component serves images
  35/38/49 without duplicating copy.

## Design system direction

### Character

- Swiss institutional precision
- industrial materials science
- evidence and documentation before technology
- deep navy and near-black foundation
- warm brass/gold used as a control accent, not a decorative wash
- copper red for Copper Powder
- cool nickel/silver for Nickel Wire
- ivory editorial typography and high-contrast neutral body text

### Core tokens

- Background: `#05090d`
- Raised background: `#07121a`
- Surface: `#0b1720`
- Surface strong: `#101e28`
- Text: `#f2efe8`
- Muted text: `#a9b4bc`
- Brass: `#d5ad62`
- Brass strong: `#f0ca78`
- Copper: `#bf6b42`
- Nickel: `#b7c3cb`
- Information: `#69a7c5`
- Pending: `#d6a350`
- Positive (approval UI only): `#68a982`
- Danger: `#d86f68`
- Border: translucent cool grey with selective brass emphasis

Typography uses an editorial serif for primary display text and a professional
sans-serif for navigation, forms, evidence, tables, and portals. Type sizes remain
fluid and never shrink below readable mobile sizes.

### Visual rules

- No token coins, trading charts, speculative pricing, glowing globes, fictional
  branded vaults, or fake certificate photography.
- Industrial images always carry an "Illustrative visual — not evidence" caption when
  adjacent to evidence content.
- `ILLUSTRATIVE / DEMO DATA` is a persistent label, not a tooltip.
- Data modules include source state, publication state, and last controlled event.
- Long desktop tables transform into labelled record cards below tablet width.
- Horizontal process diagrams transform into vertical steppers on mobile.
- Motion is CSS-first, short, subtle, and disabled for reduced-motion users.

## Component system

- `SiteHeader`, accessible mega menu, and full-information mobile drawer
- `PrelaunchBanner`
- `DisclosurePanel`
- `DemoDataBanner`
- `InstitutionalHero`
- `SectionHeading`
- `StatusBadge`
- `ProgramCard`
- `AssetRecordCard`
- `EvidenceCard`
- `DocumentCard`
- `MetricCard` with null/pending states
- `Lifecycle`
- `ProcessStepper`
- `Timeline`
- `DataTable` and `MobileDataList`
- `DashboardPanel`
- `PassportPreview`
- `ReserveSnapshot`
- `ImageGallery`
- `FAQAccordion`
- `CallToAction`
- `ContactForm`
- `WaitlistForm`
- `PortalShell`
- `FeatureInactive`
- `SiteFooter`

Components read statuses and labels from central configuration. They do not invent
green states from the presence of a value.

## Canonical data and status architecture

### Content states

- `Draft`
- `Under Review`
- `Approved`
- `Published`
- `Unpublished`
- `Archived`

### Evidence states

- `Illustrative`
- `Pending Verification`
- `Verification in Progress`
- `Approved for Publication`
- `Not Published`
- `Suspended`
- `Archived`

### Development states

- `Completed`
- `In Progress`
- `Planned`
- `Awaiting Information`
- `Awaiting Approval`
- `Inactive`

The TypeScript domain layer will model:

`AssetProgram`, `AssetCategory`, `AssetLot`, `Batch`, `Container`, `Coil`,
`DigitalAssetPassport`, `Laboratory`, `Certificate`, `VerificationRecord`,
`CustodyRecord`, `OwnershipRecord`, `ValuationRecord`, `InsuranceRecord`,
`ReserveSnapshot`, `TokenProgram`, `RedemptionRequest`, `Document`, `LegalNotice`,
`ContentRecord`, `ApprovalRecord`, `AuditEvent`, `WaitlistEntry`, `ContactEnquiry`,
`UserRole`, and `FeatureFlag`.

Copper and Nickel use separate typed technical-field sets. The only literal technical
descriptor published from the brief is "Nickel Wire 0.025 mm"; its formal
specification status remains pending. Other values use "Pending approved
specification", "Documentation pending", or "Not yet published".

One seeded Copper record and one seeded Nickel record feed:

- homepage program modules
- program evidence hubs
- Registry list and detail views
- Passport views
- Proof of Reserves demo
- portal previews
- admin demonstration

## Legal control system

The exact mandatory disclosure is a single constant rendered on:

- homepage
- both initial program pages
- participation and waitlist surfaces
- participant and redemption portal previews
- Registry/Passport demo where participation is referenced
- footer legal area

Jurisdiction, KYC/KYB, AML, sanctions, eligibility, and transfer controls are
configuration records. The current EU/EEA posture is stated as intent and remains
subject to final documentation. No page claims MiCA compliance.

The words `Verified`, `Certified`, `In Custody`, `Insured`, `Tokenized`, `Available`,
and `Redeemable` are blocked as positive record labels unless a publication-approved
evidence object supports them.

## Image generation plan

One original, consistent image family will be generated and stored under
`public/images/generated/`, with source originals retained under
`source-assets/generated/`.

Base scenes:

1. institutional homepage hero
2. Copper Powder macro/laboratory scene
3. Nickel Wire 0.025 mm measurement scene
4. independent material verification
5. laboratory inspection
6. proposed custody-control environment
7. Digital Asset Passport interface concept
8. Proof of Reserves reconciliation interface concept
9. tokenization/control infrastructure
10. future redemption/logistics workflow
11. enterprise infrastructure
12. asset owner/originator onboarding
13. industrial buyer/procurement
14. technology licensing/white-label
15. future categories still life

Every image is text-free, watermark-free, and free of invented labels, values,
certificates, partners, facilities, or contract addresses. Crops will be produced for
16:9, 4:5, 1:1, and mobile portrait where needed, with WebP/AVIF delivery versions.

Future-category imagery is always paired in UI with
`FUTURE CATEGORY / PRE-LAUNCH`.

## Brand asset plan

The embedded 1536 × 1024 PDF image is the restoration source. Screenshot logos only
cross-check wording, composition, color, and proportions.

Outputs:

- faithful full stacked lockup
- compact lockup
- header lockup
- footer lockup
- cube-only mark
- dark-background and light-background presentations
- transparent PNG and WebP
- high-resolution source PNG
- SVG wrappers where raster detail must be preserved
- simplified, faithful cube-only SVG favicon and raster app icons

No new symbol, wording, asset icon, or alternate logo concept will be introduced.

## Priority journeys

### Institutional reviewer

Homepage → How it works → Verification → Custody framework → Proof of Reserves demo
→ Development status → Legal.

### Asset program reviewer

Assets → Copper or Nickel → technical field structure → evidence status → Registry
record → Passport → reserve state → documents → enquiry.

### Asset owner/originator

Asset Owners → onboarding criteria → due diligence → verification/custody planning →
Registry/Passport outputs → enterprise enquiry.

### Industrial buyer

Industrial Buyers → material/program context → documentation expectations →
planned procurement and logistics workflow → enterprise enquiry.

### Registration of interest

Participation → eligibility/restrictions → waitlist disclosure acknowledgement →
validated submission → neutral receipt.

### Admin vertical slice

Create illustrative Copper batch → attach illustrative document → Draft → submit for
review → approve → publish → public Registry record and Passport → shared homepage and
program data → append-only hash-linked audit history.

## Functional architecture

- Next.js App Router with server-first rendering
- TypeScript strict mode
- Zod at every write boundary
- React Hook Form for client form UX
- JSON-based canonical seed data with a server repository adapter
- safe local JSONL persistence for waitlist/enquiries
- environment-configured production persistence adapter
- hash-chained, append-only demonstration audit events
- feature-flagged portal/redemption/admin modules
- role model prepared for administrator, reviewer, publisher, compliance, support,
  and read-only users
- central navigation, page metadata, legal copy, statuses, and feature flags
- English-first translation dictionary architecture prepared for Spanish and Italian

## Security, SEO, and QA intent

- CSP, frame, MIME, referrer, permissions, and HSTS-ready headers
- no secrets or public demo credentials
- rate limits, honeypots, server validation, bounded payloads, and safe errors
- noindex for admin, draft, internal, and maintenance modes
- unique metadata for every public route
- canonical URLs, sitemap, robots, Open Graph, and organization/website schema only
- route/link checker, status/disclosure checker, type check, lint, tests, and
  production build
- responsive review at 1440, 1280, 1024, 768, 430, 390, and 360 px
- keyboard, focus, contrast, reduced-motion, form-error, no-data, and unavailable-state
  review

