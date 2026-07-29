# ReserveChain application architecture

## Architecture objective

The application is designed as an evidence-aware institutional preview, not as a
token storefront. Its primary architectural invariant is:

> Publication is not evidence.

A record may be publicly visible while still being illustrative, pending
verification, or not operational. Every consuming page must evaluate content,
publication, evidence, and domain-specific operational states independently.

## System overview

```text
Authoritative brief and reviewed references
                    |
                    v
Central content, legal, navigation, SEO, status, and feature configuration
                    |
                    v
Typed canonical asset graph -----> Zod domain validation
        |           |                     |
        |           |                     v
        |           +------------> guarded write APIs
        |
        +--> Homepage and program evidence hubs
        +--> Asset Registry and record detail
        +--> Digital Asset Passports and JSON export
        +--> Proof of Reserves empty-state demo
        +--> Portal previews
        +--> CMS workflow and audit history
```

The current draft is a single Next.js application. It intentionally keeps adapter
boundaries clear so identity, databases, storage, KYC/KYB, custody, verification,
ledger, and monitoring systems can be integrated without changing the public domain
vocabulary.

## Runtime and rendering

- Next.js 16.2.11 App Router
- React 19.2.8
- TypeScript strict mode
- server components by default
- client components only for interactive navigation, forms, filters, and the admin
  workflow
- Node.js runtime for persistence and workflow APIs
- standalone build output for portable hosting

The route system combines dedicated pages for priority experiences with a centrally
configured catch-all renderer for lower-risk institutional content:

- `app/page.tsx` renders the homepage.
- `app/[...slug]/page.tsx` resolves public page definitions without creating 51
  unrelated files.
- dedicated Registry, record, Passport, waitlist, contact, admin, and maintenance
  routes provide specialized behavior.
- `lib/content/pages.ts` remains the route, title, description, content, image, CTA,
  indexability, and presentation source.

This approach preserves unique page content while avoiding duplicated page
infrastructure.

## Layer responsibilities

### Presentation

`app/` owns routing, metadata boundaries, server pages, errors, loading states,
robots, sitemap, and API route handlers.

`components/` owns:

- global layout and navigation;
- reusable status, evidence, disclosure, timeline, document, lifecycle, and reserve
  primitives;
- Registry filtering and mobile record presentation;
- validated contact and waitlist forms;
- priority page experiences; and
- the interactive noindex CMS workflow.

### Content configuration

`lib/content/navigation.ts` defines the desktop mega menu and mobile navigation from
one information architecture.

`lib/content/pages.ts` defines all required routes and additive platform routes. Each
record carries page-specific purpose, hero content, sections, status, image,
metadata, CTA configuration, and indexability.

`lib/seo.ts` builds canonical metadata and restrained Organization/WebSite structured
data. It intentionally omits offers, prices, financial-product schema, ratings,
availability, and aggregate statistics.

`lib/i18n/index.ts` provides a complete English interface dictionary and Spanish and
Italian override/fallback architecture. Legal translations are separately
publication-gated.

### Governance configuration

`lib/config/statuses.ts` is the central status catalog. It maps domain states to
human-readable labels, descriptions, tones, and claim permissions.

`lib/config/legal.ts` owns the mandatory disclosure and contextual short notices.
The exact disclosure is not duplicated across pages.

`lib/config/features.ts` defines preview-safe feature flags. Token offering,
transactions, live reserve data, redemption execution, and production file uploads
are disabled and locked.

### Domain and data

`lib/domain/types.ts` defines the governed asset graph. `lib/domain/schemas.ts`
provides runtime Zod validation and enforces important invariants, including the
source-document requirement for approved evidence fields.

`lib/data/canonical.ts` seeds one Copper batch/container and one Nickel batch/coil.
Both are public demo records with an `illustrative` evidence state. Technical values,
provider identities, reserve metrics, token parameters, and downstream operations
remain null or pending.

Selectors such as `getProgramBySlug`, `getRegistryRecords`,
`getPassportById`, and `getCanonicalAssetBundle` give all page types the same source
relationships.

## Canonical asset graph

```text
AssetCategory
  |
  +-- AssetProgram
        |
        +-- AssetLot
              |
              +-- Batch
                    |
                    +-- Container (Copper)
                    |     or
                    +-- Coil (Nickel)
                    |
                    +-- VerificationRecord
                    +-- CustodyRecord
                    +-- OwnershipRecord
                    +-- ValuationRecord
                    +-- InsuranceRecord
                    +-- Document
                    +-- ReserveSnapshot
                    +-- TokenProgram
                    |
                    +-- AssetRegistryRecord
                          |
                          +-- DigitalAssetPassport
```

IDs connect records; display pages never independently restate an asset fact. The
canonical bundle is the current read adapter. A production repository can replace
the seed arrays while preserving these contracts.

## Public claim gate

The central claim helper permits approved evidence only when all of the following
hold:

1. content state is `published`;
2. publication state is `published`;
3. evidence state is `approved_for_publication`;
4. an approval record is linked; and
5. the record is not illustrative.

Domain consumers must still validate the cited source records. The mere existence of
a value, public URL, or green visual style is not an approval.

## API surface

| Route | Method | Purpose | Current safeguards |
|---|---|---|---|
| `/api/health` | GET | Non-sensitive prelaunch health signal | no-store |
| `/api/waitlist` | POST | Registration of interest | feature gate, same-origin check, 64 KiB JSON limit, Zod, honeypot, 5/10-minute in-memory rate limit, neutral response |
| `/api/contact` | POST | Contact enquiry | feature gate, same-origin check, 64 KiB JSON limit, Zod, honeypot, 6/10-minute in-memory rate limit |
| `/api/admin/workflow` | GET/POST | Interactive CMS vertical slice | noindex/no-store headers, feature gate, same-origin mutation check, Zod, transition validation, 40/15-minute in-memory rate limit, hash-chain verification |
| `/api/passports/[passportId]/download` | GET | Illustrative Passport JSON | canonical lookup, explicit non-evidence notice, private/no-store response |

Request fingerprints hash the available address and user-agent data with a private
salt. The current rate limiter is process-local and is not suitable for distributed
production enforcement.

## Demo persistence

`lib/server/demo-persistence.ts` implements an append-only JSONL adapter:

- permissions are requested as `0700` for the directory and `0600` for files;
- data is kept outside `public/`;
- runtime code appends rather than rewrites;
- a test-only replacement helper is not exposed through an API; and
- operations share a process-local queue for the admin workflow.

Local files are durable only for the local machine. Hosted preview adapters use
ephemeral `/tmp/reservechain-preview`; Cloudflare Workers scope that storage to a
request and Vercel does not guarantee it across invocations or deployments.
Production must use a durable, encrypted store with transactions, backups, retention,
access logs, subject-rights workflows, and disaster recovery.

## Admin vertical slice

The CMS demonstration models:

1. creation of an illustrative Copper record in Draft;
2. attachment of an illustrative document placeholder;
3. submission for review;
4. reviewer approval for demo publication;
5. public illustrative publication; and
6. an isolated restart cycle.

Each event includes sequence, record version, actor role, changed fields, prior event
ID, prior hash, and SHA-256 event hash. Reads verify the full chain and stop on
integrity failure.

This demonstrates tamper evidence, not cryptographic immutability. It does not provide
production authentication, non-repudiation, durable concurrency control, external
timestamping, or write-once storage.

## Security architecture

Implemented preview controls include:

- content security policy;
- frame denial;
- MIME sniffing protection;
- strict referrer and permissions policies;
- HSTS-ready response header;
- no public credentials or secrets;
- typed input validation and payload bounds;
- same-origin mutation checks;
- honeypots and in-memory throttling;
- safe, non-specific client error messages;
- noindex rules for admin, APIs, and maintenance; and
- disabled safety-critical feature flags.

Production requirements include:

- managed identity with secure sessions, MFA, recovery, lockout, and expiry;
- server-enforced RBAC and separation of duties;
- CSRF strategy appropriate to the selected session model;
- distributed rate limiting and abuse controls;
- encrypted database and object storage;
- signed upload flow, allowlists, quarantine, and malware scanning;
- secrets management and key rotation;
- structured logs, metrics, tracing, alerting, and incident response;
- edge-level TLS/HSTS validation;
- dependency, SAST, DAST, and penetration testing; and
- independent audit of the approval and evidence controls.

## SEO and indexing

Every public page definition has a unique title and description. Canonical URLs use
`NEXT_PUBLIC_SITE_URL`. The application supplies:

- `sitemap.xml`, including the two illustrative registry and Passport records;
- `robots.txt`, excluding admin, API, and maintenance paths;
- Open Graph and Twitter metadata;
- restrained Organization and WebSite JSON-LD; and
- explicit noindex metadata for internal or portal-oriented routes.

Before a real domain launch, indexing policy must be reviewed against legal and
content approval status.

## Accessibility and responsive architecture

The design system includes semantic landmarks, skip navigation, visible focus,
labelled forms, error summaries, keyboard-capable navigation, touch-sized controls,
mobile record cards, vertical mobile lifecycles, readable disclosures, and
`prefers-reduced-motion` handling.

Target review widths are 1440, 1280, 1024, 768, 430, 390, and 360 pixels. Automated
checks pass, but final manual browser, keyboard, screen-reader, and hosted contrast
review remains a release gate.

## Integration seams

The following adapters are intentionally not invented in the preview:

- asset master/database repository;
- identity, session, and MFA provider;
- KYC/KYB, AML, sanctions, and jurisdictional policy engines;
- laboratory and verification-provider integrations;
- custody and inventory systems;
- valuation and insurance records;
- object storage, malware scanning, and document signing;
- Proof of Reserves attestation and historical snapshots;
- ledger/smart-contract adapters;
- participant ledger and transaction system;
- redemption settlement and logistics;
- email/CRM delivery; and
- monitoring, analytics, and audit export.

Each requires approved providers, legal scope, credentials, data mapping, error
semantics, reconciliation, and operational ownership before activation.
