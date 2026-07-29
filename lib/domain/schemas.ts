import { z } from "zod";

import { FEATURES_BY_KEY } from "../config/features";
import {
  APPROVAL_STATES,
  AUDIT_ACTIONS,
  CONTACT_TOPICS,
  CONTENT_STATES,
  CUSTODY_STATES,
  DEVELOPMENT_STATES,
  DOCUMENT_KINDS,
  EVIDENCE_STATES,
  FEATURE_FLAG_KEYS,
  INSURANCE_STATES,
  INTEREST_AREAS,
  MATERIAL_KINDS,
  OPERATIONAL_STATES,
  OWNERSHIP_STATES,
  PARTICIPANT_TYPES,
  PUBLICATION_STATES,
  RECORD_SCOPES,
  RESERVE_METRIC_STATES,
  RESERVE_STATES,
  REDEMPTION_STATES,
  SUPPORTED_LOCALES,
  TECHNICAL_FIELD_STATES,
  TOKENIZATION_STATES,
  USER_ROLE_KEYS,
  VALUATION_STATES,
  VERIFICATION_STATES,
  type ContentState,
} from "./types";

export const recordIdSchema = z
  .string()
  .trim()
  .min(3)
  .max(128)
  .regex(/^[A-Za-z0-9][A-Za-z0-9._:-]*$/, "Use a stable record identifier.");

export const isoDateTimeSchema = z.string().datetime();
export const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const decimalStringSchema = z
  .string()
  .regex(/^-?\d+(?:\.\d+)?$/, "Use a base-10 decimal string.");
export const nonNegativeDecimalStringSchema = z
  .string()
  .regex(/^\d+(?:\.\d+)?$/, "Use a non-negative base-10 decimal string.");

export const contentStateSchema = z.enum(CONTENT_STATES);
export const evidenceStateSchema = z.enum(EVIDENCE_STATES);
export const developmentStateSchema = z.enum(DEVELOPMENT_STATES);
export const publicationStateSchema = z.enum(PUBLICATION_STATES);
export const approvalStateSchema = z.enum(APPROVAL_STATES);
export const operationalStateSchema = z.enum(OPERATIONAL_STATES);
export const technicalFieldStateSchema = z.enum(TECHNICAL_FIELD_STATES);
export const verificationStateSchema = z.enum(VERIFICATION_STATES);
export const custodyStateSchema = z.enum(CUSTODY_STATES);
export const ownershipStateSchema = z.enum(OWNERSHIP_STATES);
export const valuationStateSchema = z.enum(VALUATION_STATES);
export const insuranceStateSchema = z.enum(INSURANCE_STATES);
export const reserveStateSchema = z.enum(RESERVE_STATES);
export const reserveMetricStateSchema = z.enum(RESERVE_METRIC_STATES);
export const tokenizationStateSchema = z.enum(TOKENIZATION_STATES);
export const redemptionStateSchema = z.enum(REDEMPTION_STATES);

export const managedRecordSchema = z.object({
  id: recordIdSchema,
  version: z.number().int().positive(),
  contentState: contentStateSchema,
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
});

const governedRecordBaseSchema = managedRecordSchema.extend({
  evidenceState: evidenceStateSchema,
  publicationState: publicationStateSchema,
  isIllustrative: z.boolean(),
  approvalId: recordIdSchema.nullable(),
});

type GovernedStateInput = z.infer<typeof governedRecordBaseSchema>;

function addGovernedStateIssues(
  record: GovernedStateInput,
  context: z.RefinementCtx,
): void {
  if (
    record.publicationState === "published" &&
    record.contentState !== "published"
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["publicationState"],
      message: "A public record must have published content.",
    });
  }

  if (record.evidenceState === "illustrative" && !record.isIllustrative) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["isIllustrative"],
      message: "Illustrative evidence must be marked as illustrative data.",
    });
  }

  if (
    record.evidenceState === "approved_for_publication" &&
    record.isIllustrative
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["evidenceState"],
      message: "Illustrative data cannot be approved as factual evidence.",
    });
  }

  if (
    record.evidenceState === "approved_for_publication" &&
    record.publicationState === "published" &&
    !record.approvalId
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["approvalId"],
      message: "Published approved evidence requires an approval record.",
    });
  }
}

export const governedRecordSchema = governedRecordBaseSchema.superRefine(
  addGovernedStateIssues,
);

const pendingTechnicalStates = [
  "pending_approved_specification",
  "illustrative_record",
  "documentation_pending",
  "not_yet_published",
] as const;

export const pendingEvidenceFieldSchema = z.object({
  label: z.string().trim().min(1).max(120),
  value: z.null(),
  unit: z.null(),
  state: z.enum(pendingTechnicalStates),
  sourceDocumentIds: z.array(recordIdSchema),
  note: z.string().trim().min(1).max(500),
});

export const approvedEvidenceFieldSchema = z.object({
  label: z.string().trim().min(1).max(120),
  value: z.string().min(1),
  unit: z.string().trim().min(1).max(40).nullable(),
  state: z.literal("approved_for_publication"),
  sourceDocumentIds: z.array(recordIdSchema).min(1),
  note: z.string().trim().max(500).nullable(),
});

export const evidenceBackedFieldSchema = z.union([
  pendingEvidenceFieldSchema,
  approvedEvidenceFieldSchema,
]);

export const copperPowderTechnicalSchema = z.object({
  schemaType: z.literal("copper_powder"),
  materialForm: evidenceBackedFieldSchema,
  purity: evidenceBackedFieldSchema,
  particleSize: evidenceBackedFieldSchema,
  grossWeight: evidenceBackedFieldSchema,
  netWeight: evidenceBackedFieldSchema,
  packaging: evidenceBackedFieldSchema,
  handlingRequirements: evidenceBackedFieldSchema,
  laboratoryStatus: technicalFieldStateSchema,
  certificateStatus: technicalFieldStateSchema,
});

export const nickelWireTechnicalSchema = z.object({
  schemaType: z.literal("nickel_wire"),
  materialForm: evidenceBackedFieldSchema,
  diameter: evidenceBackedFieldSchema,
  length: evidenceBackedFieldSchema,
  weight: evidenceBackedFieldSchema,
  purity: evidenceBackedFieldSchema,
  packaging: evidenceBackedFieldSchema,
  handlingRequirements: evidenceBackedFieldSchema,
  laboratoryStatus: technicalFieldStateSchema,
  certificateStatus: technicalFieldStateSchema,
});

const programBaseShape = {
  ...governedRecordBaseSchema.shape,
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().trim().min(1).max(140),
  shortName: z.string().trim().min(1).max(80),
  descriptor: z.string().trim().min(1).max(160).nullable(),
  categoryId: recordIdSchema,
  scope: z.enum(RECORD_SCOPES),
  route: z.string().startsWith("/"),
  summary: z.string().trim().min(1).max(600),
  developmentState: developmentStateSchema,
  operationalState: operationalStateSchema,
  registryRecordIds: z.array(recordIdSchema),
  passportIds: z.array(recordIdSchema),
  reserveSnapshotIds: z.array(recordIdSchema),
  documentIds: z.array(recordIdSchema),
  heroImagePath: z.string().startsWith("/").nullable(),
  cardImagePath: z.string().startsWith("/").nullable(),
  legalNoticeIds: z.array(recordIdSchema),
};

export const copperPowderProgramSchema = z
  .object({
    ...programBaseShape,
    materialKind: z.literal("copper_powder"),
    technicalSchema: copperPowderTechnicalSchema,
  })
  .superRefine(addGovernedStateIssues);

export const nickelWireProgramSchema = z
  .object({
    ...programBaseShape,
    materialKind: z.literal("nickel_wire"),
    technicalSchema: nickelWireTechnicalSchema,
  })
  .superRefine(addGovernedStateIssues);

export const futureAssetProgramSchema = z
  .object({
    ...programBaseShape,
    materialKind: z.literal("future_asset"),
    scope: z.literal("future"),
    technicalSchema: z.null(),
  })
  .superRefine(addGovernedStateIssues);

export const assetProgramSchema = z.discriminatedUnion("materialKind", [
  copperPowderProgramSchema,
  nickelWireProgramSchema,
  futureAssetProgramSchema,
]);

export const reserveMetricSchema = z.union([
  z.object({
    label: z.string().trim().min(1).max(120),
    value: z.null(),
    unit: z.null(),
    state: z.enum([
      "pending_data",
      "awaiting_approved_inventory",
      "not_yet_active",
      "not_applicable",
    ]),
    sourceDocumentIds: z.array(recordIdSchema),
  }),
  z.object({
    label: z.string().trim().min(1).max(120),
    value: nonNegativeDecimalStringSchema,
    unit: z.string().trim().min(1).max(40),
    state: z.literal("approved_for_publication"),
    sourceDocumentIds: z.array(recordIdSchema).min(1),
  }),
]);

const reserveExceptionSchema = z.object({
  id: recordIdSchema,
  type: z.string().trim().min(1).max(120),
  state: z.enum(["open", "under_review", "resolved", "archived"]),
  summary: z.string().trim().min(1).max(500),
  openedAt: isoDateTimeSchema,
  resolvedAt: isoDateTimeSchema.nullable(),
  sourceDocumentIds: z.array(recordIdSchema),
});

export const reserveSnapshotSchema = governedRecordBaseSchema
  .extend({
    programId: recordIdSchema,
    assetIds: z.array(recordIdSchema),
    snapshotAt: isoDateTimeSchema.nullable(),
    reserveState: reserveStateSchema,
    reconciliationStatus: z.enum([
      "not_yet_active",
      "pending_data",
      "awaiting_approved_inventory",
      "exception_review",
      "approved_for_publication",
    ]),
    physicalInventory: reserveMetricSchema,
    verifiedInventory: reserveMetricSchema,
    eligibleReserve: reserveMetricSchema,
    tokenizedReserve: reserveMetricSchema,
    reservedForRedemption: reserveMetricSchema,
    releasedOrRedeemedInventory: reserveMetricSchema,
    exceptions: z.array(reserveExceptionSchema),
    supportingDocumentIds: z.array(recordIdSchema),
    attestationDocumentId: recordIdSchema.nullable(),
  })
  .superRefine((snapshot, context) => {
    addGovernedStateIssues(snapshot, context);

    const metrics = [
      snapshot.physicalInventory,
      snapshot.verifiedInventory,
      snapshot.eligibleReserve,
      snapshot.tokenizedReserve,
      snapshot.reservedForRedemption,
      snapshot.releasedOrRedeemedInventory,
    ];
    const hasApprovedMetric = metrics.some(
      (metric) => metric.state === "approved_for_publication",
    );

    if (
      snapshot.reconciliationStatus !== "approved_for_publication" &&
      hasApprovedMetric
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["reconciliationStatus"],
        message:
          "Pending reconciliation cannot contain a publication-approved reserve metric.",
      });
    }

    if (snapshot.reconciliationStatus === "approved_for_publication") {
      if (snapshot.reserveState !== "approved_for_publication") {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["reserveState"],
          message:
            "Approved reconciliation requires an approved reserve state.",
        });
      }

      if (!snapshot.snapshotAt) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["snapshotAt"],
          message: "Approved reconciliation requires a snapshot timestamp.",
        });
      }

      if (
        metrics.some(
          (metric) => metric.state !== "approved_for_publication",
        )
      ) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["physicalInventory"],
          message:
            "Approved reconciliation requires every reserve metric to be approved.",
        });
      }

      if (
        snapshot.supportingDocumentIds.length === 0 ||
        !snapshot.attestationDocumentId
      ) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["attestationDocumentId"],
          message:
            "Approved reconciliation requires supporting documents and an attestation.",
        });
      }
    }
  });

export const assetRegistryRecordSchema = governedRecordBaseSchema.extend({
  assetId: recordIdSchema,
  programId: recordIdSchema,
  programName: z.string().trim().min(1).max(140),
  materialKind: z.enum(["copper_powder", "nickel_wire"]),
  recordType: z.enum(["batch_container", "batch_coil"]),
  scope: z.enum(RECORD_SCOPES),
  lotId: recordIdSchema,
  batchId: recordIdSchema,
  containerId: recordIdSchema.nullable(),
  coilId: recordIdSchema.nullable(),
  verificationState: verificationStateSchema,
  custodyState: custodyStateSchema,
  passportState: evidenceStateSchema,
  tokenizationState: tokenizationStateSchema,
  reserveState: reserveStateSchema,
  passportId: recordIdSchema,
  latestReserveSnapshotId: recordIdSchema,
  documentIds: z.array(recordIdSchema),
  timelineEventIds: z.array(recordIdSchema),
}).superRefine((record, context) => {
  addGovernedStateIssues(record, context);

  if (
    record.materialKind === "copper_powder" &&
    record.recordType !== "batch_container"
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["recordType"],
      message: "Copper Powder demo records use batch/container identity.",
    });
  }

  if (
    record.materialKind === "nickel_wire" &&
    record.recordType !== "batch_coil"
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["recordType"],
      message: "Nickel Wire demo records use batch/coil identity.",
    });
  }

  if (
    record.recordType === "batch_container" &&
    (!record.containerId || record.coilId)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["containerId"],
      message:
        "A batch/container record requires one container ID and no coil ID.",
    });
  }

  if (
    record.recordType === "batch_coil" &&
    (!record.coilId || record.containerId)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["coilId"],
      message: "A batch/coil record requires one coil ID and no container ID.",
    });
  }
});

const passportSectionSchema = z.object({
  key: z.enum([
    "identity",
    "technical_specification",
    "provenance",
    "verification",
    "documents",
    "custody",
    "valuation",
    "insurance",
    "reserves",
    "tokenization",
  ]),
  label: z.string().trim().min(1).max(120),
  evidenceState: evidenceStateSchema,
  summary: z.string().trim().min(1).max(500),
  sourceRecordIds: z.array(recordIdSchema),
});

export const digitalAssetPassportSchema = governedRecordBaseSchema.extend({
  passportId: recordIdSchema,
  assetId: recordIdSchema,
  programId: recordIdSchema,
  materialKind: z.enum(["copper_powder", "nickel_wire"]),
  physicalForm: evidenceBackedFieldSchema,
  lotId: recordIdSchema,
  batchId: recordIdSchema,
  containerId: recordIdSchema.nullable(),
  coilId: recordIdSchema.nullable(),
  sections: z.array(passportSectionSchema).min(1),
  documentIds: z.array(recordIdSchema),
  verificationRecordIds: z.array(recordIdSchema),
  custodyRecordIds: z.array(recordIdSchema),
  valuationRecordIds: z.array(recordIdSchema),
  insuranceRecordIds: z.array(recordIdSchema),
  reserveSnapshotIds: z.array(recordIdSchema),
  blockchainReference: z.object({
    network: z.string().nullable(),
    contractAddress: z.string().nullable(),
    transactionHash: z.string().nullable(),
    state: z.enum(["placeholder", "not_yet_active", "approved_for_publication"]),
    sourceDocumentIds: z.array(recordIdSchema),
  }),
  qrTargetPath: z.string().startsWith("/"),
  downloadable: z.boolean(),
  changeHistoryEventIds: z.array(recordIdSchema),
  relatedAssetTimelineEventIds: z.array(recordIdSchema),
}).superRefine((passport, context) => {
  addGovernedStateIssues(passport, context);

  if (
    passport.materialKind === "copper_powder" &&
    (!passport.containerId || passport.coilId)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["containerId"],
      message:
        "A Copper Powder passport requires a container ID and no coil ID.",
    });
  }

  if (
    passport.materialKind === "nickel_wire" &&
    (!passport.coilId || passport.containerId)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["coilId"],
      message: "A Nickel Wire passport requires a coil ID and no container ID.",
    });
  }

  const blockchain = passport.blockchainReference;

  if (blockchain.state === "approved_for_publication") {
    if (
      !blockchain.network ||
      (!blockchain.contractAddress && !blockchain.transactionHash) ||
      blockchain.sourceDocumentIds.length === 0
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["blockchainReference"],
        message:
          "An approved blockchain reference requires a network, a reference value and supporting evidence.",
      });
    }
  } else if (
    blockchain.network ||
    blockchain.contractAddress ||
    blockchain.transactionHash ||
    blockchain.sourceDocumentIds.length > 0
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["blockchainReference"],
      message:
        "Placeholder and inactive blockchain references must not contain live-looking values.",
    });
  }
});

export const documentSchema = governedRecordBaseSchema.extend({
  kind: z.enum(DOCUMENT_KINDS),
  title: z.string().trim().min(1).max(180),
  description: z.string().trim().min(1).max(800),
  fileName: z.string().trim().min(1).max(255).nullable(),
  mimeType: z.string().trim().min(1).max(100).nullable(),
  fileSizeBytes: z.number().int().nonnegative().nullable(),
  storageKey: z.string().trim().min(1).max(500).nullable(),
  publicUrl: z.string().url().nullable(),
  checksum: z.string().trim().min(1).max(256).nullable(),
  availability: z.enum([
    "available",
    "unavailable",
    "pending_upload",
    "withdrawn",
  ]),
  classification: z.enum(["public", "restricted", "internal"]),
  language: z.enum(SUPPORTED_LOCALES),
  issuedAt: isoDateTimeSchema.nullable(),
  expiresAt: isoDateTimeSchema.nullable(),
  uploadedByUserId: recordIdSchema.nullable(),
}).superRefine((document, context) => {
  addGovernedStateIssues(document, context);

  if (
    document.availability === "available" &&
    (!document.fileName ||
      !document.mimeType ||
      document.fileSizeBytes === null ||
      !document.storageKey ||
      !document.checksum)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["availability"],
      message:
        "An available document requires file metadata, protected storage and a checksum.",
    });
  }

  if (
    document.classification === "public" &&
    document.availability === "available" &&
    !document.publicUrl
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["publicUrl"],
      message: "An available public document requires a public URL.",
    });
  }

  if (
    document.availability === "pending_upload" &&
    (document.fileName ||
      document.mimeType ||
      document.fileSizeBytes !== null ||
      document.storageKey ||
      document.publicUrl ||
      document.checksum)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["availability"],
      message: "A pending upload must not expose file metadata or a URL.",
    });
  }
});

export const approvalRecordSchema = managedRecordSchema.extend({
  recordType: z.string().trim().min(1).max(120),
  recordId: recordIdSchema,
  state: approvalStateSchema,
  submittedByUserId: recordIdSchema.nullable(),
  submittedAt: isoDateTimeSchema.nullable(),
  reviewedByUserId: recordIdSchema.nullable(),
  reviewedAt: isoDateTimeSchema.nullable(),
  decisionNote: z.string().trim().max(1_000).nullable(),
  approvedVersion: z.number().int().positive().nullable(),
  scope: z.enum(["content", "evidence", "demo_publication", "legal"]),
}).superRefine((approval, context) => {
  if (
    approval.state !== "draft" &&
    (!approval.submittedAt || !approval.submittedByUserId) &&
    approval.scope !== "demo_publication"
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["submittedAt"],
      message: "A production approval workflow requires a submitter and timestamp.",
    });
  }

  if (
    approval.state === "approved" &&
    (!approval.reviewedAt ||
      !approval.approvedVersion ||
      !approval.decisionNote ||
      (!approval.reviewedByUserId && approval.scope !== "demo_publication"))
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["reviewedAt"],
      message:
        "An approved record requires reviewer metadata, a decision and an approved version.",
    });
  }
});

const auditMetadataValueSchema = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.null(),
]);

export const auditEventSchema = z.object({
  id: recordIdSchema,
  sequence: z.number().int().positive(),
  occurredAt: isoDateTimeSchema,
  actorUserId: recordIdSchema.nullable(),
  actorRole: z.enum(USER_ROLE_KEYS),
  action: z.enum(AUDIT_ACTIONS),
  recordType: z.string().trim().min(1).max(120),
  recordId: recordIdSchema,
  recordVersion: z.number().int().positive(),
  summary: z.string().trim().min(1).max(500),
  changedFields: z.array(z.string().trim().min(1).max(120)),
  previousEventId: recordIdSchema.nullable(),
  previousHash: z.string().nullable(),
  eventHash: z.string().nullable(),
  appendOnly: z.literal(true),
  integrityMode: z.enum(["structured_demo", "hash_chained"]),
  metadata: z.record(z.string(), auditMetadataValueSchema),
}).superRefine((event, context) => {
  if (event.integrityMode === "hash_chained") {
    if (
      !event.eventHash ||
      (event.previousEventId !== null && !event.previousHash)
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["eventHash"],
        message:
          "A hash-chained event requires its event hash and the prior hash when linked.",
      });
    }
  } else if (event.previousHash || event.eventHash) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["integrityMode"],
      message:
        "Structured demo events must not imply cryptographic hash chaining.",
    });
  }
});

const ISO_3166_ALPHA_2_CODES = new Set(
  (
    "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ " +
    "BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ " +
    "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ " +
    "DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
    "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY " +
    "HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP " +
    "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY " +
    "MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ " +
    "NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN " +
    "PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL " +
    "SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR " +
    "TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW"
  ).split(" "),
);

export const countryCodeSchema = z
  .string()
  .trim()
  .regex(/^[A-Za-z]{2}$/, "Select a valid country.")
  .transform((value) => value.toUpperCase())
  .refine((value) => ISO_3166_ALPHA_2_CODES.has(value), {
    message: "Select a valid ISO 3166-1 country.",
  });

const companyParticipantTypes = new Set([
  "company",
  "institution",
  "industrial_buyer",
  "asset_owner",
]);

export const waitlistInputSchema = z
  .object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    email: z.string().trim().email().max(254),
    countryCode: countryCodeSchema,
    participantType: z.enum(PARTICIPANT_TYPES),
    entityType: z.enum(["individual", "company"]),
    companyName: z.string().trim().max(160).optional(),
    interestAreas: z.array(z.enum(INTEREST_AREAS)).min(1).max(6),
    intendedUse: z.string().trim().max(1_000).optional(),
    consent: z.literal(true),
    prelaunchAcknowledgement: z.literal(true),
    locale: z.enum(SUPPORTED_LOCALES).default("en"),
    website: z.string().max(0).optional(),
  })
  .superRefine((entry, context) => {
    if (entry.entityType === "company" && !entry.companyName) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["companyName"],
        message: "Company name is required for a company registration.",
      });
    }

    if (
      entry.participantType === "individual" &&
      entry.entityType !== "individual"
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["entityType"],
        message: "An individual participant must use the individual entity type.",
      });
    }

    if (
      companyParticipantTypes.has(entry.participantType) &&
      entry.entityType !== "company"
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["entityType"],
        message:
          "This participant type requires a company or institutional entity.",
      });
    }
  });

export type WaitlistInput = z.infer<typeof waitlistInputSchema>;

export const contactInputSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254),
  companyName: z.string().trim().max(160).optional(),
  countryCode: countryCodeSchema,
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(20).max(4_000),
  consent: z.literal(true),
  locale: z.enum(SUPPORTED_LOCALES).default("en"),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactInputSchema>;

const allowedContentTransitions: Readonly<
  Record<ContentState, readonly ContentState[]>
> = {
  draft: ["under_review", "archived"],
  under_review: ["draft", "approved", "archived"],
  approved: ["draft", "published", "archived"],
  published: ["unpublished"],
  unpublished: ["draft", "published", "archived"],
  archived: [],
};

export const demoTransitionSchema = z
  .object({
    recordId: recordIdSchema,
    from: contentStateSchema,
    to: contentStateSchema,
    actorRole: z.enum([
      "content_editor",
      "asset_operator",
      "reviewer",
      "compliance",
      "administrator",
    ]),
    occurredAt: isoDateTimeSchema,
    expectedVersion: z.number().int().positive(),
    note: z.string().trim().min(1).max(500),
  })
  .superRefine((transition, context) => {
    if (!allowedContentTransitions[transition.from].includes(transition.to)) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["to"],
        message: `Transition from ${transition.from} to ${transition.to} is not allowed.`,
      });
    }

    if (
      ["approved", "published"].includes(transition.to) &&
      !["reviewer", "compliance", "administrator"].includes(
        transition.actorRole,
      )
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["actorRole"],
        message: "Approval and publication require an authorised reviewer.",
      });
    }
  });

export type DemoTransition = z.infer<typeof demoTransitionSchema>;

export const featureFlagUpdateSchema = z
  .object({
    key: z.enum(FEATURE_FLAG_KEYS),
    enabled: z.boolean(),
    expectedVersion: z.number().int().positive(),
    actorRole: z.enum(["administrator", "compliance"]),
    reason: z.string().trim().min(10).max(500),
  })
  .superRefine((update, context) => {
    const current = FEATURES_BY_KEY[update.key];

    if (update.expectedVersion !== current.version) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expectedVersion"],
        message: "The feature flag changed; reload before updating it.",
      });
    }

    if (current.locked && update.enabled !== current.enabled) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["enabled"],
        message: "This prelaunch safety control is locked.",
      });
    }

    if (
      current.safetyCritical &&
      !current.enabled &&
      update.enabled
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["enabled"],
        message:
          "A disabled safety-critical capability cannot be enabled through this update path.",
      });
    }
  });

export const materialKindSchema = z.enum(MATERIAL_KINDS);
