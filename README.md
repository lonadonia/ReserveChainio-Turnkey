# ReserveChain.io institutional working draft

ReserveChain is a production-oriented, prelaunch website and application draft for
institutional real-world-asset infrastructure. It begins with two illustrative
industrial-material programs:

- Ultrafine Copper Powder
- Ultrafine Nickel Wire 0.025 mm

The experience is organized around a controlled chain of trust:

`PHYSICAL ASSET -> VERIFY -> VALUE -> CUSTODY -> DIGITAL ASSET PASSPORT -> TOKENIZE -> RECONCILE -> PARTICIPATE -> REDEEM`

The physical asset and its evidence remain central. Tokenization, participation,
reserve reporting, and redemption are modeled as downstream capabilities and are not
presented as active.

> ReserveChain is currently in development. No tokens are being offered or sold
> through this website. Registration of interest does not constitute an investment,
> token purchase, asset reservation, price reservation, token allocation or
> entitlement to participate in any future offering. Any future availability will be
> subject to the final Swiss corporate and legal structure, definitive offering
> documentation, asset verification, custody arrangements, jurisdictional
> eligibility, KYC/KYB, sanctions screening and final approval.

## Current status

This repository is a hosted-preview candidate, not a production asset platform. It
contains:

- all 51 page assignments from the authoritative developer brief;
- additive public Asset Registry and Digital Asset Passport detail routes;
- a read-only participant portal and disabled redemption portal preview;
- a noindex CMS/admin vertical-slice demonstration;
- one canonical illustrative Copper record and one canonical illustrative Nickel
  record;
- validated waitlist and contact forms with local demo persistence;
- status-controlled Proof of Reserves, evidence, document, and publication
  structures;
- English-first content with Spanish and Italian translation architecture; and
- responsive AVIF/WebP imagery and restored ReserveChain brand assets.

All asset records and generated visuals are clearly identified as illustrative.
Unknown technical values remain null and display as pending rather than being
invented.

## Source review

Implementation decisions were grounded in:

- the complete 25-page `ReserveChain_Website_Developer_Instructions.pdf`;
- `ReserveChain Website.zip`, extracted to
  `references/reservechain-pages/`;
- individual native-resolution review of all 51 reference images;
- 45 unique image binaries and six exact duplicate pairs:
  `1/11`, `2/41`, `4/29`, `6/37`, `25/50`, and `26/30`; and
- the consolidated
  `references/REFERENCE_INVENTORY.md` and
  `references/IMPLEMENTATION_BLUEPRINT.md`.

The PDF controls scope, sitemap, status discipline, legal constraints, and acceptance
criteria. The images were used for layout, visual rhythm, information density, and
component inspiration only. Screenshot facts were not promoted into canonical data.

## Technology

- Next.js 16.2.11, App Router, and server-first rendering
- React 19.2.8 and TypeScript strict mode
- Zod validation at write and domain boundaries
- React Hook Form for accessible client-side form behavior
- CSS design tokens and responsive component styles
- local append-only JSONL demo persistence
- SHA-256 hash-chained admin workflow events
- Vitest, ESLint, route validation, claim scanning, and production build checks

Node.js 22 or newer is required.

## Run locally

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

On macOS or Linux, replace the `copy` command with:

```bash
cp .env.example .env.local
```

The safe defaults keep the site in prelaunch mode and all transactional features
inactive.

## Useful commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run test
npm run check:routes
npm run check:live-routes
npm run check:claims
npm run check:a11y
npm run build
npm run build:worker
npm run bundle:sites
npm run check:worker
npm run qa
npm run images:generated
npm run images:brand
```

`npm run qa` runs type checking, linting, all tests, route validation, claim checks,
and a production build.

`npm run build:worker` adapts the Next.js build for the connected Sites/Cloudflare
Workers runtime. On native Windows, the documented deployment path uses a completed
Next.js build followed by `npm run build:worker:skip-next -- --noMinify`; validate the
resulting worker with `npm run check:worker`. `npm run bundle:sites` then creates the
single-file worker entrypoint used by the immutable Sites archive.

`check:live-routes` and `check:a11y` require a running production or development
server. The accessibility script audits the homepage, Registry, waitlist, Passport,
and admin preview at representative desktop/mobile widths.

## Key paths to review

- `/` - institutional homepage
- `/assets/copper-powder` - Copper Powder evidence hub
- `/assets/nickel-wire` - Nickel Wire evidence hub
- `/registry` - searchable illustrative Asset Registry
- `/registry/assets/RC-DEMO-CU-001` - Copper registry detail
- `/registry/assets/RC-DEMO-NI-001` - Nickel registry detail
- `/passports/RC-DAP-DEMO-CU-001` - Copper Digital Asset Passport
- `/passports/RC-DAP-DEMO-NI-001` - Nickel Digital Asset Passport
- `/platform/proof-of-reserves` - structurally complete, empty-metric reserve demo
- `/development-status` - transparent readiness dashboard
- `/waitlist` - validated registration-of-interest form
- `/portal` - read-only participant portal preview
- `/portal/redemption` - disabled future redemption workflow
- `/admin` - noindex CMS workflow demonstration
- `/maintenance` - controlled prelaunch/maintenance state
- `/api/health` - non-sensitive health response

The admin demonstration can be advanced through:

`Draft -> attach illustrative document -> Under Review -> Approved -> Published`

The workflow proves publication mechanics only. It does not approve any underlying
asset fact.

## Data and persistence

Canonical preview records live in `lib/data/canonical.ts` and use domain contracts
from `lib/domain/types.ts`. Homepage modules, program pages, Registry records,
Passports, reserve previews, and portals consume those shared records.

Form submissions and interactive admin events use files outside `public/`:

- `waitlist-submissions.jsonl`
- `contact-enquiries.jsonl`
- `admin-workflow-events.jsonl`

Locally, `DEMO_DATA_PATH` controls their parent directory. On Vercel, the fallback is
ephemeral `/tmp` storage. That is useful for a disposable preview only: records can be
lost between invocations or deployments and must not be treated as a database.

Do not use this demo adapter for production personal data. A durable encrypted
database, retention policy, access controls, deletion workflow, and approved privacy
notice are production prerequisites.

## Environment configuration

The application currently reads:

| Variable | Purpose | Required |
|---|---|---:|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap links, metadata, and local Passport QR targets | Yes for hosted preview |
| `DEMO_DATA_PATH` | Local writable directory for JSONL preview data | No |
| `RATE_LIMIT_SALT` | Private salt for request fingerprints | Recommended |

`NODE_ENV` and `VERCEL` are supplied by the runtime. The remaining entries in
`.env.example` are a production integration inventory. In this draft, feature
authority remains in `lib/config/features.ts`; the `NEXT_PUBLIC_ENABLE_*` entries are
reserved and are not runtime control switches.

Never commit secrets or live credentials.

## Repository map

```text
app/                         App Router pages, metadata, errors, and APIs
components/                  Layout, forms, registry, UI, and page experiences
lib/config/                  Legal copy, statuses, and feature flags
lib/content/                 Central navigation and page definitions
lib/data/                    Canonical illustrative asset records
lib/domain/                  TypeScript contracts and Zod schemas
lib/i18n/                    English source and ES/IT fallback architecture
lib/server/                  Persistence, API security, rate limits, workflow
lib/workflow/                Admin workflow API contracts
public/images/brand/         38 generated brand assets plus manifest/readme
public/images/generated/     20 masters and optimized responsive derivatives
source-assets/               High-resolution generation and brand sources
references/                  Source audit, inventory, blueprint, and extracted pages
scripts/                     Asset processing and automated QA checks
tests/                       Domain, content, form, and workflow tests
```

## Documentation

- [Architecture](ARCHITECTURE.md)
- [Design system](DESIGN_SYSTEM.md)
- [Content and domain model](CONTENT_MODEL.md)
- [Asset Registry](ASSET_REGISTRY.md)
- [Digital Asset Passport](DIGITAL_ASSET_PASSPORT.md)
- [Image generation log](IMAGE_GENERATION_LOG.md)
- [Prelaunch compliance](PRELAUNCH_COMPLIANCE.md)
- [Deployment and rollback](DEPLOYMENT.md)
- [QA report](QA_REPORT.md)
- [Implementation report](IMPLEMENTATION_REPORT.md)

## Production gate

Before any production launch, ReserveChain still requires approved corporate and
legal structure, definitive asset facts, independent verification providers,
custody and insurance arrangements where applicable, production identity and MFA,
durable encrypted persistence, secure file storage and malware scanning,
distributed rate limiting, monitoring, incident response, external security and
accessibility reviews, approved legal translations, and final counsel approval.

Hosted owner-only preview:
[reservechain-institutional-preview.khalidaaahaz.chatgpt.site](https://reservechain-institutional-preview.khalidaaahaz.chatgpt.site).
Sign in with the authorized ChatGPT workspace account to view it.
