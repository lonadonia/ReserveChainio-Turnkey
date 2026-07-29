import { describe, expect, it } from "vitest";

import {
  MANDATORY_DISCLOSURE_PLACEMENTS,
  MANDATORY_PRELAUNCH_DISCLOSURE,
} from "../lib/config/legal";
import { canPresentApprovedEvidence } from "../lib/config/statuses";
import {
  CANONICAL_IDS,
  PROGRAM_NAMES,
  canonicalData,
  getCanonicalAssetBundle,
  getRegistryRecords,
  nickelTechnicalSchema,
} from "../lib/data/canonical";
import {
  assetProgramSchema,
  assetRegistryRecordSchema,
  approvalRecordSchema,
  auditEventSchema,
  demoTransitionSchema,
  digitalAssetPassportSchema,
  documentSchema,
  featureFlagUpdateSchema,
  governedRecordSchema,
  reserveSnapshotSchema,
  waitlistInputSchema,
} from "../lib/domain/schemas";

describe("canonical prelaunch data", () => {
  it("provides one linked illustrative record for each initial program", () => {
    expect(canonicalData.programs).toHaveLength(2);
    expect(canonicalData.registryRecords).toHaveLength(2);
    expect(canonicalData.passports).toHaveLength(2);
    expect(canonicalData.reserveSnapshots).toHaveLength(2);

    for (const record of canonicalData.registryRecords) {
      const bundle = getCanonicalAssetBundle(record.assetId);

      expect(record.isIllustrative).toBe(true);
      expect(record.evidenceState).toBe("illustrative");
      expect(bundle?.program?.id).toBe(record.programId);
      expect(bundle?.passport?.passportId).toBe(record.passportId);
      expect(bundle?.reserveSnapshot?.id).toBe(
        record.latestReserveSnapshotId,
      );
    }
  });

  it("resolves every registry identity through the canonical graph", () => {
    for (const record of canonicalData.registryRecords) {
      const bundle = getCanonicalAssetBundle(record.assetId);

      expect(bundle).toBeDefined();
      expect(bundle?.lot).toBeDefined();
      expect(bundle?.batch).toBeDefined();
      expect(bundle?.verification).toBeDefined();
      expect(bundle?.custody).toBeDefined();
      expect(bundle?.ownership).toBeDefined();
      expect(bundle?.valuation).toBeDefined();
      expect(bundle?.insurance).toBeDefined();
      expect(bundle?.tokenProgram).toBeDefined();
      expect(bundle?.documents).toHaveLength(1);
      expect(bundle?.passportAuditEvents).toHaveLength(1);
      expect(
        bundle?.passport?.changeHistoryEventIds.every((eventId) => {
          const event = canonicalData.auditEvents.find(
            (candidate) => candidate.id === eventId,
          );

          return (
            event?.recordType === "DigitalAssetPassport" &&
            event.recordId === bundle.passport?.passportId
          );
        }),
      ).toBe(true);

      if (record.recordType === "batch_container") {
        expect(bundle?.container).toBeDefined();
        expect(bundle?.coil).toBeUndefined();
      } else {
        expect(bundle?.coil).toBeDefined();
        expect(bundle?.container).toBeUndefined();
      }
    }
  });

  it("keeps every reserve quantity empty until approved inventory exists", () => {
    for (const snapshot of canonicalData.reserveSnapshots) {
      expect(reserveSnapshotSchema.safeParse(snapshot).success).toBe(true);
      expect(snapshot.snapshotAt).toBeNull();
      expect(snapshot.attestationDocumentId).toBeNull();

      for (const metric of [
        snapshot.physicalInventory,
        snapshot.verifiedInventory,
        snapshot.eligibleReserve,
        snapshot.tokenizedReserve,
        snapshot.reservedForRedemption,
        snapshot.releasedOrRedeemedInventory,
      ]) {
        expect(metric.value).toBeNull();
        expect(metric.unit).toBeNull();
        expect(metric.state).toBe("awaiting_approved_inventory");
      }
    }
  });

  it("uses the nickel diameter only as a pending program descriptor", () => {
    const nickelProgram = canonicalData.programs.find(
      (program) => program.id === CANONICAL_IDS.program.nickel,
    );

    expect(nickelProgram?.descriptor).toBe(PROGRAM_NAMES.nickelDescriptor);
    expect(nickelTechnicalSchema.diameter.value).toBeNull();
    expect(nickelTechnicalSchema.diameter.state).toBe(
      "pending_approved_specification",
    );
  });

  it("passes the public record schemas", () => {
    for (const program of canonicalData.programs) {
      expect(assetProgramSchema.safeParse(program).success).toBe(true);
    }

    for (const record of canonicalData.registryRecords) {
      expect(assetRegistryRecordSchema.safeParse(record).success).toBe(true);
    }

    for (const passport of canonicalData.passports) {
      expect(digitalAssetPassportSchema.safeParse(passport).success).toBe(true);
    }

    for (const document of canonicalData.documents) {
      expect(documentSchema.safeParse(document).success).toBe(true);
    }

    for (const approval of canonicalData.approvalRecords) {
      expect(approvalRecordSchema.safeParse(approval).success).toBe(true);
    }

    for (const event of canonicalData.auditEvents) {
      expect(auditEventSchema.safeParse(event).success).toBe(true);
    }
  });

  it("contains no live token fields or executable redemption requests", () => {
    for (const program of canonicalData.tokenPrograms) {
      expect(program.tokenizationState).toBe("not_yet_active");
      expect(program.contractAddress).toBeNull();
      expect(program.totalSupply).toBeNull();
      expect(program.assetToTokenRatio).toBeNull();
      expect(program.price).toBeNull();
    }

    expect(canonicalData.redemptionRequests).toHaveLength(0);
  });

  it("never opens the affirmative evidence-claim gate for demo records", () => {
    for (const record of canonicalData.registryRecords) {
      expect(canPresentApprovedEvidence(record)).toBe(false);
    }

    expect(
      canPresentApprovedEvidence({
        contentState: "published",
        evidenceState: "approved_for_publication",
        publicationState: "published",
        isIllustrative: false,
        approvalId: null,
      }),
    ).toBe(false);
  });

  it("maintains a contiguous append-only demo audit chain", () => {
    canonicalData.auditEvents.forEach((event, index) => {
      expect(event.sequence).toBe(index + 1);
      expect(event.appendOnly).toBe(true);
      expect(event.integrityMode).toBe("structured_demo");
      expect(event.previousEventId).toBe(
        index === 0 ? null : canonicalData.auditEvents[index - 1]?.id,
      );
    });

    for (const record of canonicalData.registryRecords) {
      const finalEvent = canonicalData.auditEvents.findLast(
        (event) => event.recordId === record.id,
      );

      expect(finalEvent?.recordVersion).toBe(record.version);
      expect(finalEvent?.action).toBe("published");
    }
  });

  it("keeps the mandatory disclosure prominent across required surfaces", () => {
    expect(MANDATORY_PRELAUNCH_DISCLOSURE.length).toBeGreaterThan(300);
    expect(MANDATORY_DISCLOSURE_PLACEMENTS).toEqual(
      expect.arrayContaining([
        "homepage",
        "waitlist",
        "participation",
        "asset-program",
        "participant-portal",
        "redemption-portal",
        "footer-legal",
      ]),
    );
  });

  it("filters registry records without creating another data source", () => {
    expect(getRegistryRecords({ query: "CU-001" })).toHaveLength(1);
    expect(getRegistryRecords({ materialKind: "nickel_wire" })).toHaveLength(1);
    expect(
      getRegistryRecords({ verificationState: "approved_for_publication" }),
    ).toHaveLength(0);
  });
});

describe("workflow and form validation", () => {
  it("rejects contradictory governed publication and evidence states", () => {
    expect(
      governedRecordSchema.safeParse({
        ...canonicalData.registryRecords[0],
        contentState: "draft",
        publicationState: "published",
      }).success,
    ).toBe(false);

    expect(
      governedRecordSchema.safeParse({
        ...canonicalData.registryRecords[0],
        evidenceState: "approved_for_publication",
        isIllustrative: true,
      }).success,
    ).toBe(false);
  });

  it("rejects material identity and live-reference contradictions", () => {
    const copperRecord = canonicalData.registryRecords[0];
    const copperPassport = canonicalData.passports[0];

    expect(
      assetRegistryRecordSchema.safeParse({
        ...copperRecord,
        recordType: "batch_coil",
        containerId: null,
        coilId: CANONICAL_IDS.coil.nickel,
      }).success,
    ).toBe(false);

    expect(
      digitalAssetPassportSchema.safeParse({
        ...copperPassport,
        blockchainReference: {
          network: null,
          contractAddress: null,
          transactionHash: null,
          state: "approved_for_publication",
          sourceDocumentIds: [],
        },
      }).success,
    ).toBe(false);
  });

  it("rejects approved reserve values inside a pending snapshot", () => {
    expect(
      reserveSnapshotSchema.safeParse({
        ...canonicalData.reserveSnapshots[0],
        physicalInventory: {
          label: "Physical inventory",
          value: "1",
          unit: "unit",
          state: "approved_for_publication",
          sourceDocumentIds: ["document-approved-source"],
        },
      }).success,
    ).toBe(false);
  });

  it("rejects unsupported document, approval and audit integrity claims", () => {
    expect(
      documentSchema.safeParse({
        ...canonicalData.documents[0],
        availability: "available",
      }).success,
    ).toBe(false);

    expect(
      approvalRecordSchema.safeParse({
        ...canonicalData.approvalRecords[0],
        scope: "evidence",
        reviewedByUserId: null,
      }).success,
    ).toBe(false);

    expect(
      auditEventSchema.safeParse({
        ...canonicalData.auditEvents[1],
        integrityMode: "hash_chained",
        previousHash: null,
        eventHash: null,
      }).success,
    ).toBe(false);
  });

  it("keeps locked prelaunch capabilities disabled", () => {
    expect(
      featureFlagUpdateSchema.safeParse({
        key: "tokenOffering",
        enabled: true,
        expectedVersion: 1,
        actorRole: "administrator",
        reason: "Attempted activation must be rejected.",
      }).success,
    ).toBe(false);
  });

  it("accepts the controlled draft-review-approval-publication flow", () => {
    const base = {
      recordId: CANONICAL_IDS.registry.copper,
      occurredAt: "2026-07-29T00:00:00.000Z",
      expectedVersion: 1,
      note: "Illustrative workflow transition for the CMS preview.",
    };

    expect(
      demoTransitionSchema.safeParse({
        ...base,
        from: "draft",
        to: "under_review",
        actorRole: "asset_operator",
      }).success,
    ).toBe(true);

    expect(
      demoTransitionSchema.safeParse({
        ...base,
        from: "under_review",
        to: "approved",
        actorRole: "reviewer",
      }).success,
    ).toBe(true);

    expect(
      demoTransitionSchema.safeParse({
        ...base,
        from: "approved",
        to: "published",
        actorRole: "reviewer",
      }).success,
    ).toBe(true);
  });

  it("rejects skipped states and self-publication by an asset operator", () => {
    expect(
      demoTransitionSchema.safeParse({
        recordId: CANONICAL_IDS.registry.copper,
        from: "draft",
        to: "published",
        actorRole: "asset_operator",
        occurredAt: "2026-07-29T00:00:00.000Z",
        expectedVersion: 1,
        note: "This transition must fail the workflow policy.",
      }).success,
    ).toBe(false);

    expect(
      demoTransitionSchema.safeParse({
        recordId: CANONICAL_IDS.registry.copper,
        from: "approved",
        to: "published",
        actorRole: "asset_operator",
        occurredAt: "2026-07-29T00:00:00.000Z",
        expectedVersion: 1,
        note: "This actor must not publish the record.",
      }).success,
    ).toBe(false);
  });

  it("requires company identity and explicit prelaunch acknowledgement", () => {
    const entry = {
      firstName: "Demo",
      lastName: "Participant",
      email: "demo@example.test",
      countryCode: "CH",
      participantType: "company",
      entityType: "company",
      interestAreas: ["enterprise_services"],
      intendedUse: "Institutional platform evaluation.",
      consent: true,
      prelaunchAcknowledgement: true,
      locale: "en",
    };

    expect(waitlistInputSchema.safeParse(entry).success).toBe(false);
    expect(
      waitlistInputSchema.safeParse({
        ...entry,
        companyName: "Example institution",
      }).success,
    ).toBe(true);
    expect(
      waitlistInputSchema.safeParse({
        ...entry,
        companyName: "Example institution",
        prelaunchAcknowledgement: false,
      }).success,
    ).toBe(false);

    expect(
      waitlistInputSchema.safeParse({
        ...entry,
        countryCode: "ZZ",
        companyName: "Example institution",
      }).success,
    ).toBe(false);

    expect(
      waitlistInputSchema.safeParse({
        ...entry,
        participantType: "individual",
        entityType: "company",
        companyName: "Example institution",
      }).success,
    ).toBe(false);
  });
});
