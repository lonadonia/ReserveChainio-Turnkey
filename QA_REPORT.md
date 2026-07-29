# ReserveChain QA report

## Report status

- Review date: 2026-07-29
- Application state: prelaunch working draft
- Automated suite: passing
- Production build: passing
- Browser visual QA: completed locally at the required width matrix
- Hosted deployment: succeeded behind verified owner-only access
- Production go-live approval: not granted

## Automated results

| Check | Result | Evidence |
|---|---|---|
| Type checking | Pass | `npm run typecheck`, TypeScript no-emit |
| Linting | Pass | `npm run lint`, zero-warning policy |
| Unit/integration tests | Pass | 3 test files, 28 tests |
| Dependency audit | Pass | `npm audit`: zero known vulnerabilities |
| Route validation | Pass | 51 PDF assignments, 56 total page definitions, 203 internal literal links |
| Claim/disclosure validation | Pass | 67 TS/TSX source files scanned; one canonical disclosure; blocked patterns absent |
| Production build | Pass | Next.js build completes with 62 static pages plus dynamic API/server routes |
| Workers runtime preview | Pass | OpenNext health, homepage, and Registry return HTTP 200 |
| Live route crawl | Pass | 60 public, preview, Registry, Passport, sitemap, and robots endpoints returned substantive HTTP 200 responses |
| Responsive DOM audit | Pass | 1440, 1280, 1024, 768, 430, 390, and 360 px; zero horizontal overflow |
| Accessibility | Pass | axe-core WCAG 2 A/AA and 2.1 A/AA: zero serious/critical violations on five representative priority routes |
| Runtime console | Pass | no uncaught runtime or browser-log errors during the accessibility route set |
| Form/API smoke | Pass | waitlist and contact returned compliant neutral receipts; admin completed five hash-valid events |
| Local security headers | Pass | CSP, HSTS, frame, MIME, referrer, and permissions policies present |

The complete command is:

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
- restart without deleting prior audit history.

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
- 33 brand outputs prepared;
- logo source fidelity and representative header/footer/icon outputs checked; and
- representative generated crops visually spot-checked.

Pending:

- full-page review of every crop in every final responsive context;
- decoded transfer-size and cache-header review on the hosted origin; and
- cross-browser AVIF/WebP fallback verification.

## Manual and browser review matrix

Local browser checks are complete for the working draft. The Sites deployment
succeeded; unauthenticated requests correctly receive HTTP 401 from its owner-only
access layer. Application-origin crawling remains an authenticated follow-up.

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
| Network/API | Pass locally; protected deployment succeeded | safe responses, health, same-origin, limits and headers |
| Forms | Pass locally; authenticated hosted follow-up | waitlist/contact receipt, acknowledgement and persistence |
| SEO | Canonical origin configured; authenticated follow-up | sitemap, robots, OG fetch, noindex |
| Security headers | Pass locally; access layer verified | CSP/HSTS/frame/MIME/referrer/permissions after sign-in |
| Passport QR | Canonical HTTPS origin configured | authenticated visual confirmation |
| Broken links | Pass locally; authenticated crawl follow-up | 203 literals plus 60 live endpoints |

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

A final human, page-by-page claims review is required after deployment because
automated pattern matching cannot evaluate every implication or visual association.

## Known QA limitations

- No production database, identity provider, KYC/KYB provider, object storage,
  malware scanner, notification service, distributed rate limiter, or monitoring
  service exists to integration-test.
- Local/Vercel JSONL persistence does not test transactional database behavior.
- The admin demo has no production authentication and must not be evaluated as a
  secured CMS.
- No external laboratory, custody, insurance, valuation, attestation, ledger, or
  redemption data is available.
- No approved Spanish or Italian full-content/legal corpus exists.
- No independent penetration test, third-party accessibility certification, legal
  opinion, or production data-integrity audit has been completed.

## Release disposition

The automated suite supports deployment as a clearly labelled working-draft preview.
Release remains conditional on:

1. hosted header, metadata, QR, and API checks;
2. deployed page-by-page claims review; and
3. confirmation that only disposable demonstration submissions will be used.

The application is not cleared for production asset records, live participant data,
token activity, Proof of Reserves claims, or redemption.
