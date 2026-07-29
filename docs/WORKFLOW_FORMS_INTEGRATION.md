# Workflow and forms integration

This slice provides public form components, server routes and a noindex CMS
workflow without modifying the shared route renderer.

## Components

- `WaitlistForm` — import from
  `@/components/forms/WaitlistForm` and render on `/waitlist` or a
  participation page.
- `ContactForm` — import from `@/components/forms/ContactForm` and render on
  `/contact`.
- `AdminWorkflowClient` — already integrated by `/admin`; it should not be
  embedded on an indexable page.

Both public forms use React Hook Form with the canonical Zod schemas in
`lib/domain/schemas.ts`. The waitlist success copy is read from
`SHORT_DISCLOSURES.formConfirmation`.

## Route handlers

- `POST /api/waitlist`
- `POST /api/contact`
- `GET /api/admin/workflow`
- `POST /api/admin/workflow`
- `GET /admin`

All API responses are `no-store`. Mutations enforce same-origin browser
requests when an `Origin` or `Sec-Fetch-Site` header is supplied, apply
in-memory request throttling, limit JSON body size and validate server-side.
The public forms include a `website` honeypot.

## Preview persistence

Local records are appended as JSONL below
`.data/reservechain-preview/`, which is outside `/public` and ignored by Git.
Set `DEMO_DATA_PATH` to choose another development directory (the supplied
`.env.example` uses `.data`).
On Vercel the adapter falls back to `/tmp/reservechain-preview`; this is
intentionally ephemeral and is not suitable for production.

Production must replace the adapter with access-controlled durable storage,
encryption at rest, retention/deletion policies, consent records, monitoring
and a distributed rate limiter.

## CMS workflow boundaries

The interactive sequence supports:

1. create an illustrative Copper Powder record in Draft;
2. attach document metadata (no binary upload);
3. submit for review;
4. approve the scope `demo_publication`;
5. publish the illustrative interface record.

Every action appends a SHA-256 hash-chained audit event. Restarting creates a
new workflow cycle and preserves all prior events. The evidence state is fixed
to `illustrative`; no control can activate verification, custody, reserves,
token issuance, financial transactions or redemption.
