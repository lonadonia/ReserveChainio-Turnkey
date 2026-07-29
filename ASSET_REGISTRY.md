# Asset Registry

## Purpose

The public Asset Registry demonstrates how ReserveChain can expose controlled,
traceable industrial-asset identities without overstating the underlying facts.

It is not:

- an ownership register;
- a title certificate;
- a custody receipt;
- an inventory attestation;
- Proof of Reserves;
- a token ledger; or
- evidence that an asset is available, tokenized, or redeemable.

Every current public record is marked `ILLUSTRATIVE / DEMO DATA`.

## Routes and seeded records

| Route | Record |
|---|---|
| `/registry` | Searchable Registry index |
| `/registry/assets/RC-DEMO-CU-001` | Illustrative Copper batch/container |
| `/registry/assets/RC-DEMO-NI-001` | Illustrative Nickel batch/coil |

Unknown IDs return the controlled not-found experience.

## Registry index behavior

The client-side explorer receives server-supplied canonical records and supports:

- text search;
- asset class/material;
- program;
- record type;
- verification state;
- custody state;
- Passport state;
- tokenization state;
- publication state; and
- current/future distinction.

Desktop uses a data table suited to institutional comparison. Narrow viewports use
labelled record cards to avoid clipping and preserve field meaning.

Search and filtering do not alter canonical state. They only change the displayed
projection.

## Record contract

An `AssetRegistryRecord` includes:

- internal record ID and version;
- public `assetId`;
- program ID and name;
- material kind;
- record type: batch/container or batch/coil;
- current/future scope;
- lot, batch, container, and/or coil identifiers;
- verification, custody, Passport, tokenization, and reserve states;
- linked Passport ID;
- latest reserve-snapshot ID;
- linked documents;
- timeline events;
- content, evidence, publication, and approval controls; and
- illustrative status.

The detail page resolves `getCanonicalAssetBundle(assetId)` to obtain the Registry
record and related program, lot, batch, physical unit, evidence, documents, reserve
snapshot, Passport, and audit events from one graph.

## Current demo state

### Copper

- asset ID: `RC-DEMO-CU-001`
- structure: lot -> batch -> container
- evidence: illustrative / pending verification
- custody: arrangements pending
- reserve: awaiting approved inventory
- tokenization: not yet active
- technical values: pending approved specification

### Nickel

- asset ID: `RC-DEMO-NI-001`
- structure: lot -> batch -> coil
- evidence: illustrative / pending verification
- custody: arrangements pending
- reserve: awaiting approved inventory
- tokenization: not yet active
- technical values: pending approved specification

The 0.025 mm program descriptor comes from the authoritative brief. It is not treated
as an approved measurement of the illustrative coil.

## Publication and claim rules

A record can be published as a demo while its evidence remains illustrative.
Affirmative evidence presentation requires:

1. published content state;
2. published publication state;
3. evidence state `approved_for_publication`;
4. a linked approval;
5. a non-illustrative record; and
6. validated source relationships for the specific claimed field.

If any condition is absent, the UI must show the pending, unavailable, or
illustrative state.

`Verified`, `Certified`, `In Custody`, `Insured`, `Tokenized`, `Available`, and
`Redeemable` are not acceptable derived labels for the current seed.

## Admin vertical slice

The `/admin` demonstration creates an isolated illustrative Copper workflow:

1. create Draft record;
2. attach an illustrative document placeholder;
3. submit for review;
4. approve demo publication;
5. publish;
6. expose links to the canonical public Registry and Passport preview; and
7. record every transition in a hash-chained event log.

The interactive workflow proves state transition and audit mechanics. Its public
links point to the shared seeded record; it does not mutate or verify asset facts.

## Adding a production Registry record

A production ingestion service should:

1. allocate stable internal and public identifiers;
2. validate program, lot, batch, and physical-unit relationships;
3. validate the material-specific technical schema;
4. ingest source documents into quarantined storage;
5. capture document checksums and classifications;
6. create verification, ownership, custody, valuation, insurance, and reserve
   records independently;
7. keep unapproved values null or internal;
8. submit a versioned publication request;
9. enforce reviewer separation and field-level scope;
10. atomically publish a Registry projection;
11. generate/update the Passport;
12. append the complete audit event; and
13. trigger downstream cache/API invalidation.

## API direction

The current Registry is server-rendered from local canonical data and has no public
write API. A production read API should return:

- stable versioned resources;
- explicit content/evidence/publication states;
- source relationships or permitted redacted summaries;
- `updatedAt` and approved-version information;
- pagination and bounded filters;
- cache validators;
- consistent not-found/suspended behavior; and
- no inferred positive state.

Production writes must be authenticated, role-authorized, schema-validated,
audited, rate-limited, and unavailable to the public client.

## Production dependencies

- approved asset-identification policy;
- durable master database and referential constraints;
- role-separated identity and MFA;
- secure document service and malware scanning;
- laboratory, ownership, custody, valuation, insurance, and reserve evidence;
- publication service with transactional approvals;
- immutable/externally anchored audit storage;
- privacy and redaction rules;
- monitoring and reconciliation alerts; and
- independent legal, security, and data-governance review.
