# ReserveChain QA report

## Report status

- Review date: 2026-07-29
- Application state: prelaunch working draft
- Automated suite: passing
- Production build: passing
- Browser visual QA: completed locally at the required width matrix
- Hosted deployment: authenticated crawl and final admin continuity sequence passed
  behind verified owner-only access
- Production go-live approval: not granted

## Automated results

| Check | Result | Evidence |
|---|---|---|
| Type checking | Pass | `npm run typecheck`, TypeScript no-emit |
| Linting | Pass | `npm run lint`, zero-warning policy |
| Unit/integration tests | Pass | 3 test files, 32 tests |
| Dependency audit | Pass | `npm audit`: zero known vulnerabilities |
| Route validation | Pass | 51 PDF assignments, 56 total page definitions, 203 internal literal links |
| Claim/disclosure validation | Pass | 67 TS/TSX source files scanned; one canonical disclosure; blocked patterns absent |
| Production build | Pass | Next.js build completes with 62 static pages plus dynamic API/server routes |
| Workers runtime preview | Pass | OpenNext health, homepage, Registry, admin API, and six-event publication workflow passed |
| Previous authenticated hosted crawl | Pass | 60/60 substantive public, preview, Registry, Passport, sitemap, robots, and supporting endpoints passed behind owner-only access |
| Hosted access control | Pass | owner-only access was enforced; unauthenticated requests were rejected by the hosting layer |
| Responsive DOM audit | Pass | 1440, 1280, 1024, 768, 430, 390, and 360 px; zero horizontal overflow |
| Accessibility | Pass | axe-core WCAG 2 A/AA and 2.1 A/AA: zero serious/critical violations on five representative priority routes |
| Runtime console | Pass | no uncaught runtime or browser-log errors during the accessibility route set |
| Hosted waitlist/contact smoke | Pass | both forms returned their compliant neutral receipts during the authenticated hosted crawl |
| Request-scoped admin continuity | Pass locally and hosted | exact Restart -> Attach -> Submit -> Approve -> Publish sequence passed while storage was request-scoped |
| Carried-chain tamper rejection | Pass locally | a carried event with a modified hashed payload was rejected with `WorkflowIntegrityError` |
| Local security headers | Pass | CSP, HSTS, frame, MIME, referrer, and permissions policies present |

The complete automated command is:

```bash
npm run qa
```

## Test coverage

### Domain integrity

Automated tests cover:

- domain vocabulary uniqueness and schema acceptance;
- rejection of malformed governed records;
- requirement for source documents on approved evidence fields;
- material-specific Copper and Nickel schema separation;
- Registry and Passport relationships;
- null/pending reserve metrics;
- inactive token architecture fields;
- central public-claim gate;
- exact legal notice linkage; and
- safety-critical feature states.

### Content architecture

Automated tests verify:

- exactly 51 PDF assignment routes;
- assignment numbers 1 through 51 without omission;
- no duplicate production routes;
- one navigation source for desktop and mobile;
- navigation links resolve to defined routes;
- unique public titles and descriptions;
- substantive, page-specific section content;
- CTA and image presence; and
- module-level content integrity.

### Forms and API support

Automated tests cover:

- waitlist persistence;
- lower-casing email addresses;
- acknowledged legal-notice version;
- neutral received state;
- contact persistence without a fake assignee;
- in-memory rate-limit boundaries; and
- Zod input contracts.

### Admin workflow

Automated tests cover:

- initial Draft state;
- rejection of out-of-order publication;
- illustrative document placeholder attachment;
- Draft -> Under Review -> Approved -> Published transitions;
- evidence remaining illustrative after publication;
- append-only event behavior;
- SHA-256 hash-chain verification; and
- restart without deleting prior audit history;
- the exact request-scoped
  `Restart -> Attach -> Submit -> Approve -> Publish` sequence when preview-local
  storage resets between every request;
- reconstruction from the complete carried audit history;
- server-side validation of event hashes, identities, workflow and record-version
  continuity, actor roles, legal state transitions, demo-publication scope, and the
  invariant that evidence remains illustrative; and
- rejection of a carried event whose hashed payload was altered.

The carried audit history exists only to preserve continuity in a stateless preview
runtime. It is fully revalidated by the server on every action, but it is still
client-carried preview state. It does not provide application authentication,
non-repudiation, durable storage, or immutable external audit evidence.

### Route and claim scripts

`check-routes.mjs` validates the 51 authoritative assignments, detects duplicate page
definitions, and validates literal internal links including the seeded Registry and
Passport IDs.

`check-claims.mjs` scans for selected unsafe offering, reserve, return, price, and
contract patterns. It also ensures:

- the mandatory disclosure has one source;
- required page/component consumers include the disclosure;
- demo contract address is null;
- demo supply is null;
- demo asset-to-token ratio is null; and
- demo price is null.

The scripts are regression guardrails and do not replace legal review or a complete
link crawler.

## Build review

The passing production build confirms:

- route generation succeeds;
- dynamic Registry and Passport parameters compile;
- API handlers compile for the Node.js runtime;
- metadata, sitemap, and robots modules compile;
- local optimized image references resolve at build time; and
- server/client component boundaries type-check.

Build success does not validate edge headers, runtime storage durability, real
provider integrations, or hosted browser behavior.

## Asset review

Completed:

- 20 generated high-resolution scene masters inventoried;
- 100 WebP and 100 AVIF derivatives present;
- original, wide, card, square, and mobile variants generated;
- generated files are documented in `IMAGE_GENERATION_LOG.md`;
- 38 public brand outputs plus the retained source master, including transparent
  on-dark header/footer lockups;
- logo source fidelity and representative header/footer/icon outputs checked; and
- representative generated crops visually spot-checked.

Pending:

- full-page review of every crop in every final responsive context;
- decoded transfer-size and cache-header review on the hosted origin; and
- cross-browser AVIF/WebP fallback verification.

## Manual and browser review matrix

Local browser checks are complete for the working draft. The final authenticated
Sites crawl passed all 60/60 substantive endpoints, including canonical metadata,
robots, sitemap, security headers, Registry and Passport routes, and the neutral
waitlist/contact receipts. Owner-only access was also verified.

The prior live admin sequence exposed request-scoped filesystem continuity as a
deployment issue. That failure motivated the stateless carried-chain revision. Its
exact sequence and tamper rejection pass locally. After redeployment, the owner-
authenticated hosted flow also reached Published with the six-event chain remaining
internally consistent and evidence fixed to Illustrative.

| Area | Status | Required final check |
|---|---|---|
| 1440/1280 desktop | Pass locally | priority layouts, header/mega-menu shell, long-page reflow |
| 1024/768 tablet | Pass locally | zero overflow, adaptive grids, mobile navigation transition |
| 430/390/360 mobile | Pass locally | vertical lifecycle, Registry cards/filters, disclosures and forms |
| Keyboard/focus | Pass locally | visible focus, mobile drawer focus, inert hidden navigation, native details/forms |
| Automated screen-reader semantics | Pass locally | landmarks, one H1, labels, control names, dialog state |
| Contrast | Pass locally | axe WCAG A/AA route set; final human high-zoom check remains recommended |
| Reduced motion | Pass by code review | global `prefers-reduced-motion` override |
| Browser console | Pass locally | no runtime/console errors in audited route set |
| Network/API | Pass locally and hosted | health, safe mutations, forms, and revised admin POST continuity verified |
| Forms | Pass locally and on authenticated host | waitlist/contact returned compliant neutral receipts |
| SEO | Pass on previous authenticated host | canonical, sitemap, robots, OG/noindex behavior covered by hosted evidence |
| Security headers | Pass locally and on previous authenticated host | CSP/HSTS/frame/MIME/referrer/permissions verified after sign-in |
| Passport QR | Canonical HTTPS origin configured | authenticated visual confirmation |
| Broken links | Pass | 203 literal links plus previous authenticated 60/60 substantive endpoint crawl |
| Admin vertical slice | Pass locally and hosted | Restart -> Attach -> Submit -> Approve -> Publish returned Published with six structurally linked events |

## Claims and status review

Current automated and code review found:

- no active offer language in the blocked-pattern set;
- no token price, supply, contract, or asset-to-token ratio;
- no real reserve totals;
- no named laboratory, custodian, insurer, or auditor in canonical records;
- Copper and Nickel technical values remain pending;
- Proof of Reserves metrics remain null;
- Passport blockchain references remain null/inactive;
- portals remain read-only;
- demo records retain the illustrative state after publication; and
- the mandatory disclosure remains centralized.

A final human, page-by-page claims review is still required before a public launch
because automated pattern matching cannot evaluate every implication or visual
association.

## Known QA limitations

- No production database, identity provider, KYC/KYB provider, object storage,
  malware scanner, notification service, distributed rate limiter, or monitoring
  service exists to integration-test.
- Local/Vercel JSONL persistence does not test transactional database behavior.
- The hosting layer is owner-only, but the admin demo itself has no application
  authentication or production authorization and must not be evaluated as a secured
  CMS.
- Request-scoped carried audit history provides preview continuity only. Although
  every carried chain is server-validated, it is neither durable nor externally
  immutable and must not be treated as an audit system of record.
- No external laboratory, custody, insurance, valuation, attestation, ledger, or
  redemption data is available.
- No approved Spanish or Italian full-content/legal corpus exists.
- No independent penetration test, third-party accessibility certification, legal
  opinion, or production data-integrity audit has been completed.

## Release disposition

The automated suite and owner-authenticated hosted checks support release as a
clearly labelled, access-controlled working-draft preview using only disposable
demonstration submissions.

The application is not cleared for production asset records, live participant data,
token activity, Proof of Reserves claims, or redemption.
