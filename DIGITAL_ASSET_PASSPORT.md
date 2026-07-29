# Digital Asset Passport

## Purpose

A ReserveChain Digital Asset Passport (DAP) is a proposed structured identity that
connects a physical asset record to its technical schema, provenance, evidence,
documents, operating states, and controlled history.

The preview Passport is not:

- a laboratory certificate;
- proof of title, ownership, custody, insurance, value, or reserves;
- a live blockchain record;
- a token;
- an entitlement to participate; or
- evidence that physical redemption is available.

Every sample is marked `ILLUSTRATIVE / DEMO DATA`.

## Sample routes

| Route | Material structure |
|---|---|
| `/passports/RC-DAP-DEMO-CU-001` | Copper batch/container |
| `/passports/RC-DAP-DEMO-NI-001` | Nickel batch/coil |

The public asset IDs are `RC-DEMO-CU-001` and `RC-DEMO-NI-001`. Both Passports and
their Registry pages resolve the same canonical bundle.

## Passport sections

Each Passport has ten independently governed sections:

1. Asset identity
2. Technical specification
3. Provenance
4. Verification
5. Documents
6. Custody
7. Valuation
8. Insurance
9. Reserve reconciliation
10. Tokenization

Each section records an evidence state, plain-language summary, and source-record
IDs. A section can remain pending even when the Passport shell is publicly visible.

## Identity structure

The model records:

- Passport ID;
- public asset ID;
- program and material kind;
- physical form;
- lot and batch IDs;
- a Copper container ID or Nickel coil ID;
- linked documents;
- verification and custody records;
- valuation and insurance records;
- reserve snapshots;
- inactive blockchain reference;
- website QR target;
- download permission; and
- change-history and asset-timeline event IDs.

Material schemas remain distinct. The Copper Passport exposes powder/container
fields; the Nickel Passport exposes wire/coil fields.

## QR behavior

The QR element resolves to the current website Passport URL using
`NEXT_PUBLIC_SITE_URL`. It does not point to a ledger, smart contract, token,
transaction, or externally attested identity.

The adjacent disclosure states this explicitly. A production QR should use a stable,
version-aware canonical route and should continue to work when a record is suspended
or archived by showing that state rather than silently redirecting.

## Download behavior

`/api/passports/[passportId]/download` returns an illustrative JSON package containing:

- explicit non-evidence notice;
- Passport record;
- matching Registry projection;
- linked document records; and
- reserve snapshot.

The response is `private, no-store`, uses a safe attachment name, and prevents MIME
sniffing. It is a structured preview export, not a signed certificate.

The model includes a `downloadable` control. The current API exists to demonstrate
the requested action, while the payload itself prominently identifies its
illustrative status. Production download behavior must be reconciled with that
control, authorization, document visibility, signing, and legal approval.

## Blockchain reference

The Passport reserves fields for:

- network;
- contract address;
- transaction hash;
- reference state; and
- source documents.

All current values are null and state is `not_yet_active`. No fake address, network,
or transaction is generated.

Adding a live reference requires:

1. approved legal and technical architecture;
2. a deployed and independently reviewed integration;
3. a canonical mapping between record version and ledger reference;
4. finality/reorganization handling;
5. source and approval records;
6. monitoring and exception management; and
7. clear disclosure of what the ledger entry does and does not establish.

## Generation and update lifecycle

A production Passport should be derived, never manually assembled:

```text
Canonical asset graph
        |
        +-- validate identifiers and material schema
        +-- resolve only publishable source relationships
        +-- apply redaction and document-access rules
        +-- create a versioned Passport projection
        +-- approve publication scope
        +-- publish Registry and Passport atomically
        +-- append an audit event
        +-- invalidate caches and emit integration events
```

Updates should create a new record version and history event. Corrections must not
erase the earlier event. Suspended evidence should immediately change the current
section state and downstream public presentation.

## Evidence and publication gate

The Passport shell may be public while its sections are illustrative or pending.
Affirmative field display requires a non-illustrative, approved source field with at
least one source document and a record-specific approval.

The UI must not infer evidence from:

- an uploaded filename;
- a generated QR;
- a public page;
- a document icon;
- a completed admin demo;
- the existence of a Registry ID; or
- a future blockchain reference.

## Privacy and document access

A production Passport must distinguish:

- public summaries;
- restricted participant documents;
- internal evidence;
- personal/confidential data;
- expiring records; and
- withdrawn or suspended documents.

Public URLs must not expose storage keys, original filenames containing personal
data, unredacted certificates, signatures, addresses, or provider information that
has not been approved.

## Production dependencies

- durable canonical asset repository;
- approved identifier and versioning policy;
- evidence-provider integrations;
- secure object storage, scanning, redaction, and signing;
- field- and document-level access controls;
- publication transactions and reviewer separation;
- externally durable audit history;
- QR/canonical-domain continuity;
- optional ledger adapter with reconciliation and monitoring;
- localization with legal review;
- retention, correction, suspension, and incident procedures; and
- independent legal, privacy, security, and data-integrity assessment.
