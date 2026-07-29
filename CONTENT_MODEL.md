# ReserveChain content and domain model

## Model purpose

The model prevents a common RWA failure: allowing polished presentation to outrun
approved evidence. It separates editorial visibility, evidence quality, operational
readiness, and public-claim authority.

All public asset surfaces use the same canonical graph. A technical value should
never be manually copied into the homepage, program page, Registry, Passport, reserve
module, portal, or API response.

## Base record contracts

### `ManagedRecord`

Every managed record has:

- stable `id`;
- integer `version`;
- `contentState`;
- `createdAt`; and
- `updatedAt`.

### `GovernedRecord`

Evidence-bearing records add:

- `evidenceState`;
- `publicationState`;
- `isIllustrative`; and
- nullable `approvalId`.

These axes are intentionally independent. For example, a public demo record is:

```text
contentState       = published
publicationState   = published
evidenceState      = illustrative
isIllustrative     = true
```

That combination permits an interface demonstration but never an affirmative asset
claim.

## Status taxonomies

### Editorial content

`draft`, `under_review`, `approved`, `published`, `unpublished`, `archived`

### Evidence

`illustrative`, `pending_verification`, `verification_in_progress`,
`approved_for_publication`, `not_published`, `suspended`, `archived`

### Publication

`not_published`, `scheduled`, `published`, `unpublished`, `suspended`, `archived`

### Approval

`draft`, `submitted_for_review`, `changes_requested`, `approved`, `rejected`,
`withdrawn`

### Development

`completed`, `in_progress`, `planned`, `awaiting_information`,
`awaiting_approval`, `inactive`

### Operational

`proposed`, `planned`, `in_development`, `not_yet_active`,
`awaiting_information`, `awaiting_approval`, `inactive`, `suspended`, `archived`

Separate taxonomies also exist for technical fields, verification, custody,
ownership, valuation, insurance, reserves, reserve metrics, tokenization, and
redemption. Their UI labels and claim permissions are centralized in
`lib/config/statuses.ts`.

## Evidence-backed fields

Technical and reserve values are discriminated unions.

A pending field must contain:

- human-readable label;
- `value: null`;
- `unit: null`;
- a pending state;
- zero or more source-document relationships; and
- a note explaining why it is pending.

An approved field must contain:

- a value;
- an optional unit;
- state `approved_for_publication`;
- at least one source document; and
- an optional explanatory note.

The Zod schemas reject source-free approved fields. This prevents a UI from treating
an unreferenced literal as publication-ready evidence.

## Asset hierarchy

| Model | Purpose |
|---|---|
| `AssetCategory` | Current or future program grouping |
| `AssetProgram` | Program identity, route, maturity, technical schema, linked public outputs |
| `AssetLot` | Provenance and ownership grouping across batches |
| `Batch` | Material-specific operational/evidence unit |
| `Container` | Copper physical identity and packaging/weight fields |
| `Coil` | Nickel physical identity and diameter/length/weight fields |
| `AssetRegistryRecord` | Public projection of the controlled asset identity |
| `DigitalAssetPassport` | Structured asset identity, evidence sections, QR target, and history |

The two program variants use a discriminated `materialKind` so consumers cannot
accidentally apply a Copper container schema to a Nickel coil.

## Material-specific technical schemas

### Copper Powder

| Field | Current preview state |
|---|---|
| Material form | Pending approved specification |
| Purity | Pending approved specification |
| Particle-size distribution | Pending approved specification |
| Gross weight | Pending approved specification |
| Net weight | Pending approved specification |
| Packaging | Pending approved specification |
| Handling requirements | Documentation pending |
| Laboratory status | Documentation pending |
| Certificate status | Not yet published |

### Nickel Wire

| Field | Current preview state |
|---|---|
| Material form | Pending approved specification |
| Diameter | Pending approved specification |
| Length | Pending approved specification |
| Weight | Pending approved specification |
| Purity | Pending approved specification |
| Packaging | Pending approved specification |
| Handling requirements | Documentation pending |
| Laboratory status | Documentation pending |
| Certificate status | Not yet published |

The brief names the program “Ultrafine Nickel Wire 0.025 mm.” The seeded canonical
record still describes formal specification approval as pending. No measurement,
purity, weight, length, packaging, or tolerance is invented.

## Evidence and operating records

| Model | Key controlled information |
|---|---|
| `Laboratory` | appointment, jurisdiction, accreditation evidence, published-contact decision |
| `Certificate` | type, nullable number, laboratory relationship, issue/expiry, verification |
| `VerificationRecord` | scope, method, sampling, laboratory, result, source documents |
| `CustodyRecord` | state, nullable provider/facility/location, segregation, receipt/release |
| `OwnershipRecord` | owner display, legal basis, effective period, sources |
| `ValuationRecord` | methodology, date, amount/currency, valuer, sources |
| `InsuranceRecord` | provider, policy, coverage, dates, sources |
| `ReserveSnapshot` | inventory relationship, six nullable metrics, exceptions, attestation |
| `TokenProgram` | inactive architecture, nullable network/address/supply/price/ratio, controls |
| `RedemptionRequest` | future request, eligibility, compliance, settlement, release, logistics |

The seed data leaves provider names, locations, policy details, values, contract
details, and reserve totals null.

## Reserve model

Each `ReserveSnapshot` contains:

- physical inventory;
- verified inventory;
- eligible reserve;
- tokenized reserve;
- reserved-for-redemption inventory;
- released/redeemed inventory;
- reconciliation status;
- exceptions;
- supporting documents; and
- an optional attestation.

In the preview, every metric has `value: null` and state
`awaiting_approved_inventory`. Null is distinct from zero. No coverage ratio is
computed.

## Documents

`Document` supports technical specifications, laboratory reports, certificates,
custody, ownership, valuation, insurance, reserve snapshots, attestations,
whitepapers, legal notices, presentations, Passports, and general supporting
documents.

It tracks:

- availability;
- public/restricted/internal classification;
- language;
- file metadata;
- storage key and public URL;
- checksum;
- issue and expiry dates; and
- uploader.

The current Copper and Nickel entries are illustrative `pending_upload`
placeholders. No fake file is exposed.

## Digital Asset Passport

The Passport model connects:

- asset, program, lot, batch, and container/coil IDs;
- physical-form field;
- ten evidence sections;
- document and evidence record IDs;
- an inactive blockchain-reference placeholder;
- a website QR target;
- downloadable-state control; and
- change-history and asset-timeline events.

See `DIGITAL_ASSET_PASSPORT.md`.

## Content, legal, localization, and SEO

`ContentRecord` provides route, type, translations, SEO title/description, canonical
path, indexability, legal notices, and ownership.

`LocalizedContent` tracks review state and whether legal review occurred. English is
the complete source. Spanish and Italian interface overrides fall back to English,
but legal text is not treated as translated or approved by fallback.

`LegalNotice` is versioned and records locale, effective date, approver,
acknowledgement requirement, and placements. Waitlist submissions store the
acknowledged disclosure version.

## Approval and audit

`ApprovalRecord` records:

- record type and ID;
- decision state;
- submitter and reviewer;
- timestamps;
- decision note;
- approved record version; and
- scope: content, evidence, demo publication, or legal.

`AuditEvent` records:

- monotonic sequence;
- event time;
- actor and role;
- action;
- record type, ID, and version;
- human-readable summary;
- changed fields;
- prior event identity and hash;
- event hash;
- append-only flag; and
- typed metadata.

The canonical seed includes structured demo events. The interactive admin flow writes
and verifies a SHA-256 hash chain.

## Roles and feature controls

Role vocabulary:

`public`, `participant`, `support`, `content_editor`, `asset_operator`, `reviewer`,
`compliance`, `administrator`, `auditor`

Permission vocabulary covers content, assets, documents, legal review, submissions,
feature management, audit access, and user management. The preview defines the
contract only; it does not implement production identity enforcement.

Safety-critical feature flags for token offers, token transactions, live reserve
data, redemption execution, and production uploads are disabled and locked.

## Forms

`WaitlistEntry` records:

- identity and contact information;
- country;
- participant and entity type;
- company where relevant;
- interest areas and intended use;
- consent;
- mandatory prelaunch acknowledgement;
- exact legal-notice version;
- locale;
- workflow status; and
- source.

`ContactEnquiry` records identity, company, country, topic, message, consent, locale,
status, assignment, and source.

Both input schemas enforce lengths, email format, country code, controlled values,
consent, and honeypot-safe shape before persistence.

## Extending the model safely

To add an asset program:

1. Add or select an approved category.
2. Define a material-specific technical schema.
3. Create stable program, lot, batch, and physical-unit IDs.
4. Keep unknown values null with a pending state.
5. Link evidence records and documents.
6. Create a Registry projection and Passport relationship.
7. Add reserve and token-program records in inactive/pending state.
8. Validate the complete graph with Zod.
9. Obtain record-specific review and approval.
10. Publish only the approved scope and retain audit events.

Do not make a field affirmative merely because content has been editorially
published.

## Production data dependencies

The seed arrays are not a database. Production requires:

- relational or document schema implementation with referential integrity;
- transactional versioning and optimistic concurrency;
- immutable or externally anchored audit storage;
- approved master-data ownership;
- encrypted document storage and lifecycle policy;
- provider integration records and evidence ingestion;
- field-level access rules and redaction;
- durable queues and notifications;
- backup, restore, retention, and deletion procedures; and
- controlled migration and reconciliation tooling.
