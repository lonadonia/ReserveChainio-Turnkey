# Deployment, operations, and rollback

## Deployment status

Hosted owner-only preview:
[reservechain-institutional-preview.khalidaaahaz.chatgpt.site](https://reservechain-institutional-preview.khalidaaahaz.chatgpt.site)

The project builds as a Next.js 16 standalone application, a Cloudflare-compatible
OpenNext worker for connected Sites hosting, and a Vercel-compatible application. It
can also run in a Node.js 22 container or server, but the demo persistence limitations
remain the same.

This document distinguishes a disposable working-draft preview from a production
RWA platform. The current repository is deployed as a protected preview; it is not
approved for production asset or participant operations. The access layer requires an
authorized ChatGPT workspace sign-in and correctly rejects unauthenticated requests.

## Prerequisites

- Node.js 22 or newer
- npm with the committed `package-lock.json`
- a deployment origin using HTTPS
- permission to configure environment variables
- no live credentials stored in the repository

## Local setup

```bash
npm ci
copy .env.example .env.local
npm run qa
npm run dev
```

On macOS or Linux:

```bash
cp .env.example .env.local
```

For a local production-mode smoke test:

```bash
npm run build
npm run start
```

Then verify:

- `/api/health` returns `status: ok`, `mode: prelaunch`, and
  `offeringActive: false`;
- public canonical URLs use the intended origin;
- `/admin` is noindex;
- forms write only to the intended demo directory; and
- transactional controls remain inactive.

## Connected Sites preview deployment

The repository is connected through `.openai/hosting.json`. The hosted draft uses a
saved, source-pinned Sites version and an owner-only production preview.

1. Install the locked dependencies with `npm ci`.
2. Run `npm run qa`.
3. Build the OpenNext artifact with `npm run build:worker`. On native Windows, where
   OpenNext warns that minification can be unreliable, run a successful
   `npm run build` followed by
   `npm run build:worker:skip-next -- --noMinify`.
4. Run `npm run check:worker`; health, homepage, Registry, admin API, and the
   six-event illustrative publication workflow must pass in the local Workers
   runtime.
5. Run `npm run bundle:sites`. Package its bundled `worker.js` as root `index.js`,
   the complete `.open-next/assets` directory as root `assets`, and
   `.openai/hosting.json`. This keeps the server module graph inside one validated
   entrypoint and the optimized static assets in their platform binding directory.
6. Push the exact source commit, save a Sites version against that commit and archive,
   configure the canonical origin and rate-limit salt, then deploy only the saved
   version.

The OpenNext and Wrangler packages are build-only dependencies. `npm audit` reports
zero known vulnerabilities for the committed dependency graph at the time of this
working draft.

## Vercel preview deployment

1. Import the repository into Vercel.
2. Select the repository root as the project root.
3. Use the Next.js framework preset and Node.js 22.
4. Install with `npm ci`.
5. Build with `npm run build`.
6. Set `NEXT_PUBLIC_SITE_URL` to the exact HTTPS preview origin used for canonical
   metadata and Passport QR links.
7. Set a private `RATE_LIMIT_SALT`.
8. Do not set `DEMO_DATA_PATH` to a project-relative directory on Vercel. With no
   value, the demo adapter uses ephemeral `/tmp`.
9. Keep safety-critical functionality disabled.
10. Deploy, then complete the hosted verification checklist below.

Serverless writable filesystems are ephemeral. On Cloudflare Workers, `/tmp` is
request-scoped; on Vercel it is invocation/deployment-scoped. Waitlist entries,
contact enquiries, and admin workflow events can therefore disappear. Hosted previews
using this adapter are suitable only for non-sensitive, disposable demonstration
data.

Do not collect real participant or enterprise personal data until the durable
production persistence and privacy controls are implemented.

## Environment-variable inventory

### Active in the current runtime

| Variable | Exposure | Purpose | Preview guidance |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public/build output | Canonical URLs, sitemap, Open Graph, and Passport QR origin | Set to exact hosted HTTPS origin |
| `DEMO_DATA_PATH` | Server only | Parent directory for JSONL demo files | Local only; omit on Vercel |
| `DEMO_PERSISTENCE_MODE` | Server only | Selects local or request-scoped preview continuity behavior | `local` by default; set `ephemeral` only on serverless preview hosts |
| `RATE_LIMIT_SALT` | Server secret | Salts hashed request fingerprints | Set to a random secret |
| `NODE_ENV` | Runtime supplied | Development/production behavior and CSP | Do not override manually |
| `VERCEL` | Platform supplied | Selects ephemeral preview path | Supplied by Vercel |

`RATE_LIMIT_SALT` is listed in `.env.example` and should be set through local or
host secret configuration.

### Reserved production integration inventory

| Variable | Intended use | Current status |
|---|---|---|
| `NEXT_PUBLIC_WEBSITE_MODE` | Website-mode control | Reserved; current public mode is coded as prelaunch |
| `NEXT_PUBLIC_ENABLE_ADMIN_DEMO` | Admin-demo switch | Reserved; typed feature config is authoritative |
| `NEXT_PUBLIC_ENABLE_PARTICIPANT_PORTAL` | Participant-portal switch | Reserved; preview is read-only |
| `NEXT_PUBLIC_ENABLE_REDEMPTION` | Redemption switch | Reserved; execution remains locked off |
| `NEXT_PUBLIC_ENABLE_TOKENIZATION` | Tokenization switch | Reserved; issuance/transactions remain locked off |
| `DATABASE_URL` | Durable encrypted persistence | Adapter not implemented |
| `SESSION_SECRET` | Production session signing/encryption | Identity/session layer not implemented |
| `FILE_UPLOAD_SIGNING_SECRET` | Signed upload workflow | Production uploads disabled |
| `RATE_LIMIT_REDIS_URL` | Distributed rate limiter | Adapter not implemented |
| `RATE_LIMIT_REDIS_TOKEN` | Distributed rate limiter credential | Adapter not implemented |
| `CONTACT_NOTIFICATION_WEBHOOK` | Approved enquiry notification | Adapter not implemented |
| `WAITLIST_NOTIFICATION_WEBHOOK` | Approved registration notification | Adapter not implemented |

The `NEXT_PUBLIC_ENABLE_*` names are not security boundaries. Current feature states
come from `lib/config/features.ts`. Production authorization must always be enforced
on the server.

## Data seeding

The two illustrative assets are compiled from `lib/data/canonical.ts`:

- `RC-DEMO-CU-001`
- `RC-DEMO-NI-001`

No migration or external seed command is required for the preview. The first access
to `/admin` creates an initial workflow event if no workflow JSONL file exists.

To reset local demo state, stop the application and move the specific demo JSONL
directory to a private backup location or use a fresh `DEMO_DATA_PATH`. Do not use a
broad recursive delete command. The application intentionally provides no public
reset endpoint.

Production seeding must use versioned migrations, validated source imports,
transactional relationships, access controls, and an audit trail.

## Build and release verification

Run from a clean checkout:

```bash
npm ci
npm run qa
```

The QA chain includes:

1. TypeScript type checking
2. ESLint with zero warnings
3. 32 Vitest tests
4. 51-assignment route and internal-link validation
5. unsafe-claim and disclosure consistency checks
6. production build

See `QA_REPORT.md` for the current result and pending manual checks.

## Hosted verification checklist

After deployment:

- verify the canonical origin, sitemap, robots, Open Graph image, and Passport QR;
- visit all priority pages and both seeded dynamic records;
- submit disposable test data through contact and waitlist forms;
- confirm the exact neutral waitlist receipt;
- advance and restart the admin workflow;
- confirm no production credentials or sensitive data appear in responses/logs;
- confirm portal and redemption actions are disabled;
- inspect CSP, HSTS, frame, MIME, referrer, and permissions headers at the edge;
- review 1440, 1280, 1024, 768, 430, 390, and 360 pixel widths;
- complete keyboard, focus, zoom, contrast, and screen-reader smoke checks;
- inspect the browser console and network panel for errors;
- verify AVIF/WebP responses and absence of layout shift;
- confirm API errors are safe and rate limits respond as expected; and
- run the disclosure/status consistency review against the deployed HTML.

## Production deployment gate

Do not promote the preview to a production participant or asset system until these
are approved and implemented:

- final Swiss corporate and legal structure;
- definitive offering and legal documents, if any;
- jurisdiction/eligibility policy and maintained sanctions controls;
- approved asset facts and evidence providers;
- custody, insurance, valuation, reserve, and redemption arrangements where
  applicable;
- durable encrypted database and object storage;
- production identity, sessions, MFA, recovery, and RBAC;
- secure upload quarantine and malware scanning;
- distributed rate limiting and abuse protection;
- privacy notice, consent, retention, deletion, and data-subject workflows;
- monitoring, alerting, logging, incident response, and support ownership;
- backup/restore and disaster recovery;
- external security, accessibility, and data-integrity reviews;
- approved Spanish and Italian content/legal translations; and
- final legal and executive launch approval.

## Rollback

### Preview rollback

1. Identify the last known-good deployment and its exact commit.
2. Promote or redeploy that immutable version through the hosting provider.
3. Keep token, transaction, live-reserve, redemption, and upload flags disabled.
4. Verify `/api/health`, canonical metadata, disclosures, and noindex rules.
5. Record the rollback reason and affected route/data scope.

Ephemeral preview data should be assumed lost. Do not attempt to merge it into a
production database.

### Production-oriented rollback design

Before a real launch:

- separate code rollback from schema/data rollback;
- use forward-compatible migrations;
- snapshot and test restores;
- retain an append-only audit record of content and feature changes;
- provide a global maintenance/prelaunch mode;
- support record-level unpublish/suspend without deleting history;
- invalidate CDN/cache projections;
- preserve QR/canonical routes with a suspension state; and
- define owners, thresholds, and communications for rollback decisions.

Never roll back evidence by deleting corrective events. Publish a superseding state
and retain history.

## Alternative Node deployment

The standalone build can run behind an HTTPS reverse proxy:

```bash
npm ci
npm run build
npm run start
```

Provide a writable, private `DEMO_DATA_PATH` only for an internal disposable preview.
For production, replace the demo adapter before deployment. Confirm proxy forwarding,
trusted client-address handling, TLS, HSTS, request-size limits, health checks,
graceful shutdown, log redaction, and process supervision.
