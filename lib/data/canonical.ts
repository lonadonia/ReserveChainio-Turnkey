import { FEATURE_FLAGS } from "../config/features";
import {
  MANDATORY_PRELAUNCH_NOTICE_ID,
  PRELAUNCH_LEGAL_NOTICE,
} from "../config/legal";
import type {
  ApprovalRecord,
  AssetCategory,
  AssetLot,
  AssetProgram,
  AssetRegistryRecord,
  AuditEvent,
  Batch,
  CanonicalData,
  Coil,
  Container,
  CustodyRecord,
  DigitalAssetPassport,
  Document,
  EvidenceBackedField,
  GovernedRecord,
  InsuranceRecord,
  OwnershipRecord,
  ReserveMetric,
  ReserveSnapshot,
  TechnicalFieldState,
  TokenProgram,
  ValuationRecord,
  VerificationRecord,
} from "../domain/types";

const DEMO_TIMESTAMP = "2026-07-29T00:00:00.000Z";
const DEMO_UPDATED_AT = "2026-07-29T00:10:00.000Z";

export const CANONICAL_IDS = {
  category: {
    industrialMetals: "category-industrial-metals",
  },
  program: {
    copper: "program-copper-powder",
    nickel: "program-nickel-wire",
  },
  lot: {
    copper: "lot-demo-cu-001",
    nickel: "lot-demo-ni-001",
  },
  batch: {
    copper: "batch-demo-cu-001",
    nickel: "batch-demo-ni-001",
  },
  container: {
    copper: "container-demo-cu-001",
  },
  coil: {
    nickel: "coil-demo-ni-001",
  },
  asset: {
    copper: "RC-DEMO-CU-001",
    nickel: "RC-DEMO-NI-001",
  },
  registry: {
    copper: "registry-demo-cu-001",
    nickel: "registry-demo-ni-001",
  },
  passport: {
    copper: "RC-DAP-DEMO-CU-001",
    nickel: "RC-DAP-DEMO-NI-001",
  },
  verification: {
    copper: "verification-demo-cu-001",
    nickel: "verification-demo-ni-001",
  },
  custody: {
    copper: "custody-demo-cu-001",
    nickel: "custody-demo-ni-001",
  },
  ownership: {
    copper: "ownership-demo-cu-001",
    nickel: "ownership-demo-ni-001",
  },
  valuation: {
    copper: "valuation-demo-cu-001",
    nickel: "valuation-demo-ni-001",
  },
  insurance: {
    copper: "insurance-demo-cu-001",
    nickel: "insurance-demo-ni-001",
  },
  reserve: {
    copper: "reserve-demo-cu-001",
    nickel: "reserve-demo-ni-001",
  },
  tokenProgram: {
    copper: "token-program-demo-cu-001",
    nickel: "token-program-demo-ni-001",
  },
  document: {
    copper: "document-demo-cu-evidence-checklist",
    nickel: "document-demo-ni-evidence-checklist",
  },
  approval: {
    copper: "approval-demo-cu-publication",
    nickel: "approval-demo-ni-publication",
  },
} as const;

export const PROGRAM_NAMES = {
  copper: "Ultrafine Copper Powder",
  nickel: "Ultrafine Nickel Wire",
  nickelDescriptor: "0.025 mm — specification approval pending",
} as const;

function publicIllustrativeRecord(
  id: string,
  approvalId: string | null = null,
): GovernedRecord {
  return {
    id,
    version: 1,
    contentState: "published",
    evidenceState: "illustrative",
    publicationState: "published",
    isIllustrative: true,
    approvalId,
    createdAt: DEMO_TIMESTAMP,
    updatedAt: DEMO_UPDATED_AT,
  };
}

function pendingField(
  label: string,
  state: Exclude<TechnicalFieldState, "approved_for_publication"> =
    "pending_approved_specification",
  note = "Pending approved specification",
): EvidenceBackedField<string> {
  return {
    label,
    value: null,
    unit: null,
    state,
    sourceDocumentIds: [],
    note,
  };
}

function pendingReserveMetric(label: string): ReserveMetric {
  return {
    label,
    value: null,
    unit: null,
    state: "awaiting_approved_inventory",
    sourceDocumentIds: [],
  };
}

export const copperTechnicalSchema = {
  schemaType: "copper_powder",
  materialForm: pendingField("Material form"),
  purity: pendingField("Purity"),
  particleSize: pendingField("Particle-size distribution"),
  grossWeight: pendingField("Gross weight"),
  netWeight: pendingField("Net weight"),
  packaging: pendingField("Packaging"),
  handlingRequirements: pendingField(
    "Handling requirements",
    "documentation_pending",
    "Handling documentation pending",
  ),
  laboratoryStatus: "documentation_pending",
  certificateStatus: "not_yet_published",
} as const;

export const nickelTechnicalSchema = {
  schemaType: "nickel_wire",
  materialForm: pendingField("Material form"),
  diameter: pendingField("Diameter"),
  length: pendingField("Length"),
  weight: pendingField("Weight"),
  purity: pendingField("Purity"),
  packaging: pendingField("Packaging"),
  handlingRequirements: pendingField(
    "Handling requirements",
    "documentation_pending",
    "Handling documentation pending",
  ),
  laboratoryStatus: "documentation_pending",
  certificateStatus: "not_yet_published",
} as const;

export const assetCategories = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.category.industrialMetals),
    slug: "industrial-metals",
    name: "Industrial Metal Programs",
    description:
      "Prelaunch program architecture for traceable physical industrial materials.",
    scope: "current",
    developmentState: "in_progress",
    parentCategoryId: null,
    imagePath:
      "/images/generated/home/reservechain-home-industrial-rwa-hero-card.avif",
    programIds: [CANONICAL_IDS.program.copper, CANONICAL_IDS.program.nickel],
  },
] as const satisfies readonly AssetCategory[];

export const assetPrograms = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.program.copper),
    slug: "copper-powder",
    name: PROGRAM_NAMES.copper,
    shortName: "Copper Powder",
    descriptor: null,
    categoryId: CANONICAL_IDS.category.industrialMetals,
    scope: "current",
    route: "/assets/copper-powder",
    summary:
      "An initial industrial-asset program in development, designed around controlled identity, evidence, custody records and future reconciliation.",
    developmentState: "in_progress",
    operationalState: "in_development",
    materialKind: "copper_powder",
    technicalSchema: copperTechnicalSchema,
    registryRecordIds: [CANONICAL_IDS.registry.copper],
    passportIds: [CANONICAL_IDS.passport.copper],
    reserveSnapshotIds: [CANONICAL_IDS.reserve.copper],
    documentIds: [CANONICAL_IDS.document.copper],
    heroImagePath:
      "/images/generated/copper/copper-powder-macro-illustrative-wide.avif",
    cardImagePath:
      "/images/generated/copper/copper-powder-macro-illustrative-card.avif",
    legalNoticeIds: [MANDATORY_PRELAUNCH_NOTICE_ID],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.program.nickel),
    slug: "nickel-wire",
    name: PROGRAM_NAMES.nickel,
    shortName: "Nickel Wire",
    descriptor: PROGRAM_NAMES.nickelDescriptor,
    categoryId: CANONICAL_IDS.category.industrialMetals,
    scope: "current",
    route: "/assets/nickel-wire",
    summary:
      "An initial industrial-asset program in development, structured for coil identity, evidence review, controlled records and future reconciliation.",
    developmentState: "in_progress",
    operationalState: "in_development",
    materialKind: "nickel_wire",
    technicalSchema: nickelTechnicalSchema,
    registryRecordIds: [CANONICAL_IDS.registry.nickel],
    passportIds: [CANONICAL_IDS.passport.nickel],
    reserveSnapshotIds: [CANONICAL_IDS.reserve.nickel],
    documentIds: [CANONICAL_IDS.document.nickel],
    heroImagePath:
      "/images/generated/nickel/nickel-wire-lab-measurement-illustrative-wide.avif",
    cardImagePath:
      "/images/generated/nickel/nickel-wire-lab-measurement-illustrative-card.avif",
    legalNoticeIds: [MANDATORY_PRELAUNCH_NOTICE_ID],
  },
] as const satisfies readonly AssetProgram[];

export const assetLots = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.lot.copper),
    lotId: CANONICAL_IDS.lot.copper,
    programId: CANONICAL_IDS.program.copper,
    materialKind: "copper_powder",
    batchIds: [CANONICAL_IDS.batch.copper],
    provenanceStatus: "illustrative",
    ownershipStatus: "documentation_pending",
    verificationState: "pending_verification",
    custodyState: "arrangements_pending",
    reserveState: "awaiting_approved_inventory",
    documentIds: [CANONICAL_IDS.document.copper],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.lot.nickel),
    lotId: CANONICAL_IDS.lot.nickel,
    programId: CANONICAL_IDS.program.nickel,
    materialKind: "nickel_wire",
    batchIds: [CANONICAL_IDS.batch.nickel],
    provenanceStatus: "illustrative",
    ownershipStatus: "documentation_pending",
    verificationState: "pending_verification",
    custodyState: "arrangements_pending",
    reserveState: "awaiting_approved_inventory",
    documentIds: [CANONICAL_IDS.document.nickel],
  },
] as const satisfies readonly AssetLot[];

export const batches = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.batch.copper),
    batchId: CANONICAL_IDS.batch.copper,
    lotId: CANONICAL_IDS.lot.copper,
    programId: CANONICAL_IDS.program.copper,
    materialKind: "copper_powder",
    technicalSchema: copperTechnicalSchema,
    containerIds: [CANONICAL_IDS.container.copper],
    coilIds: [],
    verificationRecordIds: [CANONICAL_IDS.verification.copper],
    custodyRecordIds: [CANONICAL_IDS.custody.copper],
    reserveEligibilityState: "awaiting_approved_inventory",
    tokenizationState: "not_yet_active",
    redemptionState: "not_yet_active",
    documentIds: [CANONICAL_IDS.document.copper],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.batch.nickel),
    batchId: CANONICAL_IDS.batch.nickel,
    lotId: CANONICAL_IDS.lot.nickel,
    programId: CANONICAL_IDS.program.nickel,
    materialKind: "nickel_wire",
    technicalSchema: nickelTechnicalSchema,
    containerIds: [],
    coilIds: [CANONICAL_IDS.coil.nickel],
    verificationRecordIds: [CANONICAL_IDS.verification.nickel],
    custodyRecordIds: [CANONICAL_IDS.custody.nickel],
    reserveEligibilityState: "awaiting_approved_inventory",
    tokenizationState: "not_yet_active",
    redemptionState: "not_yet_active",
    documentIds: [CANONICAL_IDS.document.nickel],
  },
] as const satisfies readonly Batch[];

export const containers = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.container.copper),
    containerId: CANONICAL_IDS.container.copper,
    batchId: CANONICAL_IDS.batch.copper,
    programId: CANONICAL_IDS.program.copper,
    materialKind: "copper_powder",
    packaging: pendingField("Packaging"),
    grossWeight: pendingField("Gross weight"),
    netWeight: pendingField("Net weight"),
    sealReference: pendingField(
      "Seal reference",
      "documentation_pending",
      "Documentation pending",
    ),
    custodyState: "arrangements_pending",
    reserveState: "awaiting_approved_inventory",
  },
] as const satisfies readonly Container[];

export const coils = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.coil.nickel),
    coilId: CANONICAL_IDS.coil.nickel,
    batchId: CANONICAL_IDS.batch.nickel,
    programId: CANONICAL_IDS.program.nickel,
    materialKind: "nickel_wire",
    diameter: pendingField("Diameter"),
    length: pendingField("Length"),
    weight: pendingField("Weight"),
    packaging: pendingField("Packaging"),
    custodyState: "arrangements_pending",
    reserveState: "awaiting_approved_inventory",
  },
] as const satisfies readonly Coil[];

export const verificationRecords = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.verification.copper),
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    lotId: CANONICAL_IDS.lot.copper,
    batchId: CANONICAL_IDS.batch.copper,
    verificationState: "pending_verification",
    laboratoryId: null,
    scope:
      "Proposed identity, sampling, technical-document and evidence review workflow.",
    method: null,
    sampleReference: null,
    sampledAt: null,
    performedAt: null,
    reviewedAt: null,
    resultSummary: null,
    certificateIds: [],
    documentIds: [CANONICAL_IDS.document.copper],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.verification.nickel),
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    lotId: CANONICAL_IDS.lot.nickel,
    batchId: CANONICAL_IDS.batch.nickel,
    verificationState: "pending_verification",
    laboratoryId: null,
    scope:
      "Proposed identity, measurement, technical-document and evidence review workflow.",
    method: null,
    sampleReference: null,
    sampledAt: null,
    performedAt: null,
    reviewedAt: null,
    resultSummary: null,
    certificateIds: [],
    documentIds: [CANONICAL_IDS.document.nickel],
  },
] as const satisfies readonly VerificationRecord[];

export const custodyRecords = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.custody.copper),
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    custodyState: "arrangements_pending",
    custodianName: null,
    facilityName: null,
    jurisdiction: null,
    segregationReference: null,
    receivedAt: null,
    releasedAt: null,
    documentIds: [],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.custody.nickel),
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    custodyState: "arrangements_pending",
    custodianName: null,
    facilityName: null,
    jurisdiction: null,
    segregationReference: null,
    receivedAt: null,
    releasedAt: null,
    documentIds: [],
  },
] as const satisfies readonly CustodyRecord[];

export const ownershipRecords = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.ownership.copper),
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    ownershipState: "documentation_pending",
    ownerDisplayName: null,
    legalBasis: null,
    effectiveFrom: null,
    effectiveTo: null,
    documentIds: [],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.ownership.nickel),
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    ownershipState: "documentation_pending",
    ownerDisplayName: null,
    legalBasis: null,
    effectiveFrom: null,
    effectiveTo: null,
    documentIds: [],
  },
] as const satisfies readonly OwnershipRecord[];

export const valuationRecords = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.valuation.copper),
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    valuationState: "methodology_in_development",
    methodology: null,
    valuationDate: null,
    amount: null,
    currency: null,
    valuerName: null,
    documentIds: [],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.valuation.nickel),
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    valuationState: "methodology_in_development",
    methodology: null,
    valuationDate: null,
    amount: null,
    currency: null,
    valuerName: null,
    documentIds: [],
  },
] as const satisfies readonly ValuationRecord[];

export const insuranceRecords = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.insurance.copper),
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    insuranceState: "not_arranged",
    providerName: null,
    policyReference: null,
    coverageType: null,
    coverageAmount: null,
    currency: null,
    effectiveFrom: null,
    effectiveTo: null,
    documentIds: [],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.insurance.nickel),
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    insuranceState: "not_arranged",
    providerName: null,
    policyReference: null,
    coverageType: null,
    coverageAmount: null,
    currency: null,
    effectiveFrom: null,
    effectiveTo: null,
    documentIds: [],
  },
] as const satisfies readonly InsuranceRecord[];

export const reserveSnapshots = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.reserve.copper),
    programId: CANONICAL_IDS.program.copper,
    assetIds: [CANONICAL_IDS.asset.copper],
    snapshotAt: null,
    reserveState: "awaiting_approved_inventory",
    reconciliationStatus: "awaiting_approved_inventory",
    physicalInventory: pendingReserveMetric("Physical inventory"),
    verifiedInventory: pendingReserveMetric("Verified inventory"),
    eligibleReserve: pendingReserveMetric("Eligible reserve"),
    tokenizedReserve: pendingReserveMetric("Tokenized reserve"),
    reservedForRedemption: pendingReserveMetric("Reserved for redemption"),
    releasedOrRedeemedInventory: pendingReserveMetric(
      "Released or redeemed inventory",
    ),
    exceptions: [],
    supportingDocumentIds: [],
    attestationDocumentId: null,
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.reserve.nickel),
    programId: CANONICAL_IDS.program.nickel,
    assetIds: [CANONICAL_IDS.asset.nickel],
    snapshotAt: null,
    reserveState: "awaiting_approved_inventory",
    reconciliationStatus: "awaiting_approved_inventory",
    physicalInventory: pendingReserveMetric("Physical inventory"),
    verifiedInventory: pendingReserveMetric("Verified inventory"),
    eligibleReserve: pendingReserveMetric("Eligible reserve"),
    tokenizedReserve: pendingReserveMetric("Tokenized reserve"),
    reservedForRedemption: pendingReserveMetric("Reserved for redemption"),
    releasedOrRedeemedInventory: pendingReserveMetric(
      "Released or redeemed inventory",
    ),
    exceptions: [],
    supportingDocumentIds: [],
    attestationDocumentId: null,
  },
] as const satisfies readonly ReserveSnapshot[];

export const tokenPrograms = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.tokenProgram.copper),
    programId: CANONICAL_IDS.tokenProgram.copper,
    assetProgramId: CANONICAL_IDS.program.copper,
    name: "Copper program tokenization architecture",
    tokenizationState: "not_yet_active",
    network: null,
    contractAddress: null,
    tokenSymbol: null,
    totalSupply: null,
    assetToTokenRatio: null,
    price: null,
    currency: null,
    transferControls: [
      "Jurisdictional eligibility",
      "KYC/KYB",
      "AML and sanctions screening",
      "Transfer controls subject to final legal structure",
    ],
    eligibleJurisdictions: [],
    restrictedJurisdictions: ["EU/EEA — current intended exclusion"],
    offeringDocumentIds: [],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.tokenProgram.nickel),
    programId: CANONICAL_IDS.tokenProgram.nickel,
    assetProgramId: CANONICAL_IDS.program.nickel,
    name: "Nickel program tokenization architecture",
    tokenizationState: "not_yet_active",
    network: null,
    contractAddress: null,
    tokenSymbol: null,
    totalSupply: null,
    assetToTokenRatio: null,
    price: null,
    currency: null,
    transferControls: [
      "Jurisdictional eligibility",
      "KYC/KYB",
      "AML and sanctions screening",
      "Transfer controls subject to final legal structure",
    ],
    eligibleJurisdictions: [],
    restrictedJurisdictions: ["EU/EEA — current intended exclusion"],
    offeringDocumentIds: [],
  },
] as const satisfies readonly TokenProgram[];

export const documents = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.document.copper),
    kind: "supporting_document",
    title: "Illustrative Copper batch evidence checklist",
    description:
      "A placeholder showing where an approved source document would be linked in the vertical-slice workflow.",
    fileName: null,
    mimeType: null,
    fileSizeBytes: null,
    storageKey: null,
    publicUrl: null,
    checksum: null,
    availability: "pending_upload",
    classification: "public",
    language: "en",
    issuedAt: null,
    expiresAt: null,
    uploadedByUserId: null,
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.document.nickel),
    kind: "supporting_document",
    title: "Illustrative Nickel batch evidence checklist",
    description:
      "A placeholder showing the technical and evidentiary fields awaiting approved source documentation.",
    fileName: null,
    mimeType: null,
    fileSizeBytes: null,
    storageKey: null,
    publicUrl: null,
    checksum: null,
    availability: "pending_upload",
    classification: "public",
    language: "en",
    issuedAt: null,
    expiresAt: null,
    uploadedByUserId: null,
  },
] as const satisfies readonly Document[];

const passportSections = (
  source: "copper" | "nickel",
): DigitalAssetPassport["sections"] => {
  const ids = {
    program: CANONICAL_IDS.program[source],
    lot: CANONICAL_IDS.lot[source],
    verification: CANONICAL_IDS.verification[source],
    custody: CANONICAL_IDS.custody[source],
    ownership: CANONICAL_IDS.ownership[source],
    valuation: CANONICAL_IDS.valuation[source],
    insurance: CANONICAL_IDS.insurance[source],
    reserve: CANONICAL_IDS.reserve[source],
    tokenProgram: CANONICAL_IDS.tokenProgram[source],
    document: CANONICAL_IDS.document[source],
  };

  return [
    {
      key: "identity",
      label: "Asset identity",
      evidenceState: "illustrative",
      summary: "Illustrative identifiers demonstrate the proposed identity hierarchy.",
      sourceRecordIds: [ids.program],
    },
    {
      key: "technical_specification",
      label: "Technical specification",
      evidenceState: "pending_verification",
      summary: "Technical values are pending approved specifications.",
      sourceRecordIds: [ids.program],
    },
    {
      key: "provenance",
      label: "Provenance",
      evidenceState: "not_published",
      summary: "Provenance documentation is not yet published.",
      sourceRecordIds: [ids.lot],
    },
    {
      key: "verification",
      label: "Verification",
      evidenceState: "pending_verification",
      summary: "Independent verification has not been completed.",
      sourceRecordIds: [ids.verification],
    },
    {
      key: "documents",
      label: "Documents",
      evidenceState: "illustrative",
      summary: "The demo document is a workflow placeholder, not asset evidence.",
      sourceRecordIds: [ids.document],
    },
    {
      key: "custody",
      label: "Custody",
      evidenceState: "not_published",
      summary: "Custody arrangements remain pending.",
      sourceRecordIds: [ids.custody],
    },
    {
      key: "valuation",
      label: "Valuation",
      evidenceState: "not_published",
      summary: "No valuation is published.",
      sourceRecordIds: [ids.valuation],
    },
    {
      key: "insurance",
      label: "Insurance",
      evidenceState: "not_published",
      summary: "No insurance arrangement is represented.",
      sourceRecordIds: [ids.insurance],
    },
    {
      key: "reserves",
      label: "Reserve reconciliation",
      evidenceState: "illustrative",
      summary: "Reserve reporting is a structurally empty demo awaiting approved inventory.",
      sourceRecordIds: [ids.reserve],
    },
    {
      key: "tokenization",
      label: "Tokenization",
      evidenceState: "not_published",
      summary: "Tokenization is not active.",
      sourceRecordIds: [ids.tokenProgram],
    },
  ];
};

export const passports = [
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.passport.copper),
    passportId: CANONICAL_IDS.passport.copper,
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    materialKind: "copper_powder",
    physicalForm: pendingField("Physical form"),
    lotId: CANONICAL_IDS.lot.copper,
    batchId: CANONICAL_IDS.batch.copper,
    containerId: CANONICAL_IDS.container.copper,
    coilId: null,
    sections: passportSections("copper"),
    documentIds: [CANONICAL_IDS.document.copper],
    verificationRecordIds: [CANONICAL_IDS.verification.copper],
    custodyRecordIds: [CANONICAL_IDS.custody.copper],
    valuationRecordIds: [CANONICAL_IDS.valuation.copper],
    insuranceRecordIds: [CANONICAL_IDS.insurance.copper],
    reserveSnapshotIds: [CANONICAL_IDS.reserve.copper],
    blockchainReference: {
      network: null,
      contractAddress: null,
      transactionHash: null,
      state: "not_yet_active",
      sourceDocumentIds: [],
    },
    qrTargetPath: `/passports/${CANONICAL_IDS.passport.copper}`,
    downloadable: false,
    changeHistoryEventIds: ["audit-passport-cu-generated"],
    relatedAssetTimelineEventIds: [
      "audit-demo-cu-created",
      "audit-demo-cu-document",
      "audit-demo-cu-submitted",
      "audit-demo-cu-approved",
      "audit-demo-cu-published",
    ],
  },
  {
    ...publicIllustrativeRecord(CANONICAL_IDS.passport.nickel),
    passportId: CANONICAL_IDS.passport.nickel,
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    materialKind: "nickel_wire",
    physicalForm: pendingField("Physical form"),
    lotId: CANONICAL_IDS.lot.nickel,
    batchId: CANONICAL_IDS.batch.nickel,
    containerId: null,
    coilId: CANONICAL_IDS.coil.nickel,
    sections: passportSections("nickel"),
    documentIds: [CANONICAL_IDS.document.nickel],
    verificationRecordIds: [CANONICAL_IDS.verification.nickel],
    custodyRecordIds: [CANONICAL_IDS.custody.nickel],
    valuationRecordIds: [CANONICAL_IDS.valuation.nickel],
    insuranceRecordIds: [CANONICAL_IDS.insurance.nickel],
    reserveSnapshotIds: [CANONICAL_IDS.reserve.nickel],
    blockchainReference: {
      network: null,
      contractAddress: null,
      transactionHash: null,
      state: "not_yet_active",
      sourceDocumentIds: [],
    },
    qrTargetPath: `/passports/${CANONICAL_IDS.passport.nickel}`,
    downloadable: false,
    changeHistoryEventIds: ["audit-passport-ni-generated"],
    relatedAssetTimelineEventIds: [
      "audit-demo-ni-created",
      "audit-demo-ni-submitted",
      "audit-demo-ni-approved",
      "audit-demo-ni-published",
    ],
  },
] as const satisfies readonly DigitalAssetPassport[];

export const approvalRecords = [
  {
    id: CANONICAL_IDS.approval.copper,
    version: 1,
    contentState: "approved",
    createdAt: DEMO_TIMESTAMP,
    updatedAt: "2026-07-29T00:03:00.000Z",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.copper,
    state: "approved",
    submittedByUserId: null,
    submittedAt: "2026-07-29T00:02:00.000Z",
    reviewedByUserId: null,
    reviewedAt: "2026-07-29T00:03:00.000Z",
    decisionNote:
      "Demo-publication approval only. It does not approve or verify any underlying asset fact.",
    approvedVersion: 4,
    scope: "demo_publication",
  },
  {
    id: CANONICAL_IDS.approval.nickel,
    version: 1,
    contentState: "approved",
    createdAt: DEMO_TIMESTAMP,
    updatedAt: "2026-07-29T00:07:00.000Z",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.nickel,
    state: "approved",
    submittedByUserId: null,
    submittedAt: "2026-07-29T00:06:00.000Z",
    reviewedByUserId: null,
    reviewedAt: "2026-07-29T00:07:00.000Z",
    decisionNote:
      "Demo-publication approval only. It does not approve or verify any underlying asset fact.",
    approvedVersion: 3,
    scope: "demo_publication",
  },
] as const satisfies readonly ApprovalRecord[];

export const auditEvents = [
  {
    id: "audit-demo-cu-created",
    sequence: 1,
    occurredAt: "2026-07-29T00:00:00.000Z",
    actorUserId: null,
    actorRole: "asset_operator",
    action: "created",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.copper,
    recordVersion: 1,
    summary: "Illustrative Copper batch record created in Draft.",
    changedFields: ["contentState"],
    previousEventId: null,
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: { from: null, to: "draft", illustrative: true },
  },
  {
    id: "audit-demo-cu-document",
    sequence: 2,
    occurredAt: "2026-07-29T00:01:00.000Z",
    actorUserId: null,
    actorRole: "asset_operator",
    action: "document_attached",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.copper,
    recordVersion: 2,
    summary: "Illustrative document placeholder attached.",
    changedFields: ["documentIds"],
    previousEventId: "audit-demo-cu-created",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      documentId: CANONICAL_IDS.document.copper,
      availability: "pending_upload",
    },
  },
  {
    id: "audit-demo-cu-submitted",
    sequence: 3,
    occurredAt: "2026-07-29T00:02:00.000Z",
    actorUserId: null,
    actorRole: "asset_operator",
    action: "submitted_for_review",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.copper,
    recordVersion: 3,
    summary: "Illustrative record submitted for demo-publication review.",
    changedFields: ["contentState"],
    previousEventId: "audit-demo-cu-document",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: { from: "draft", to: "under_review" },
  },
  {
    id: "audit-demo-cu-approved",
    sequence: 4,
    occurredAt: "2026-07-29T00:03:00.000Z",
    actorUserId: null,
    actorRole: "reviewer",
    action: "approved",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.copper,
    recordVersion: 4,
    summary:
      "Record approved for illustrative publication; asset evidence remains pending.",
    changedFields: ["contentState", "approvalId"],
    previousEventId: "audit-demo-cu-submitted",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      from: "under_review",
      to: "approved",
      scope: "demo_publication",
    },
  },
  {
    id: "audit-demo-cu-published",
    sequence: 5,
    occurredAt: "2026-07-29T00:04:00.000Z",
    actorUserId: null,
    actorRole: "reviewer",
    action: "published",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.copper,
    recordVersion: 5,
    summary:
      "Illustrative public registry record and passport made visible from the canonical record.",
    changedFields: ["contentState", "publicationState"],
    previousEventId: "audit-demo-cu-approved",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      from: "approved",
      to: "published",
      illustrative: true,
    },
  },
  {
    id: "audit-demo-ni-created",
    sequence: 6,
    occurredAt: "2026-07-29T00:05:00.000Z",
    actorUserId: null,
    actorRole: "asset_operator",
    action: "created",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.nickel,
    recordVersion: 1,
    summary: "Illustrative Nickel batch and coil record created.",
    changedFields: ["contentState"],
    previousEventId: "audit-demo-cu-published",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: { illustrative: true },
  },
  {
    id: "audit-demo-ni-submitted",
    sequence: 7,
    occurredAt: "2026-07-29T00:06:00.000Z",
    actorUserId: null,
    actorRole: "asset_operator",
    action: "submitted_for_review",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.nickel,
    recordVersion: 2,
    summary: "Illustrative Nickel record submitted for demo-publication review.",
    changedFields: ["contentState"],
    previousEventId: "audit-demo-ni-created",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: { from: "draft", to: "under_review" },
  },
  {
    id: "audit-demo-ni-approved",
    sequence: 8,
    occurredAt: "2026-07-29T00:07:00.000Z",
    actorUserId: null,
    actorRole: "reviewer",
    action: "approved",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.nickel,
    recordVersion: 3,
    summary:
      "Record approved for illustrative publication; specifications remain pending.",
    changedFields: ["contentState", "approvalId"],
    previousEventId: "audit-demo-ni-submitted",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      from: "under_review",
      to: "approved",
      scope: "demo_publication",
    },
  },
  {
    id: "audit-demo-ni-published",
    sequence: 9,
    occurredAt: "2026-07-29T00:08:00.000Z",
    actorUserId: null,
    actorRole: "reviewer",
    action: "published",
    recordType: "AssetRegistryRecord",
    recordId: CANONICAL_IDS.registry.nickel,
    recordVersion: 4,
    summary:
      "Illustrative Nickel registry record published with all specifications pending.",
    changedFields: ["contentState", "publicationState", "approvalId"],
    previousEventId: "audit-demo-ni-approved",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      illustrative: true,
      scope: "demo_publication",
    },
  },
  {
    id: "audit-passport-cu-generated",
    sequence: 10,
    occurredAt: "2026-07-29T00:09:00.000Z",
    actorUserId: null,
    actorRole: "reviewer",
    action: "created",
    recordType: "DigitalAssetPassport",
    recordId: CANONICAL_IDS.passport.copper,
    recordVersion: 1,
    summary:
      "Illustrative Copper passport generated from the published canonical registry record.",
    changedFields: ["contentState", "publicationState"],
    previousEventId: "audit-demo-ni-published",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      sourceRecordId: CANONICAL_IDS.registry.copper,
      illustrative: true,
    },
  },
  {
    id: "audit-passport-ni-generated",
    sequence: 11,
    occurredAt: "2026-07-29T00:09:30.000Z",
    actorUserId: null,
    actorRole: "reviewer",
    action: "created",
    recordType: "DigitalAssetPassport",
    recordId: CANONICAL_IDS.passport.nickel,
    recordVersion: 1,
    summary:
      "Illustrative Nickel passport generated from the published canonical registry record.",
    changedFields: ["contentState", "publicationState"],
    previousEventId: "audit-passport-cu-generated",
    previousHash: null,
    eventHash: null,
    appendOnly: true,
    integrityMode: "structured_demo",
    metadata: {
      sourceRecordId: CANONICAL_IDS.registry.nickel,
      illustrative: true,
    },
  },
] as const satisfies readonly AuditEvent[];

export const registryRecords = [
  {
    ...publicIllustrativeRecord(
      CANONICAL_IDS.registry.copper,
      CANONICAL_IDS.approval.copper,
    ),
    version: 5,
    assetId: CANONICAL_IDS.asset.copper,
    programId: CANONICAL_IDS.program.copper,
    programName: PROGRAM_NAMES.copper,
    materialKind: "copper_powder",
    recordType: "batch_container",
    scope: "current",
    lotId: CANONICAL_IDS.lot.copper,
    batchId: CANONICAL_IDS.batch.copper,
    containerId: CANONICAL_IDS.container.copper,
    coilId: null,
    verificationState: "pending_verification",
    custodyState: "arrangements_pending",
    passportState: "illustrative",
    tokenizationState: "not_yet_active",
    reserveState: "awaiting_approved_inventory",
    passportId: CANONICAL_IDS.passport.copper,
    latestReserveSnapshotId: CANONICAL_IDS.reserve.copper,
    documentIds: [CANONICAL_IDS.document.copper],
    timelineEventIds: [
      "audit-demo-cu-created",
      "audit-demo-cu-document",
      "audit-demo-cu-submitted",
      "audit-demo-cu-approved",
      "audit-demo-cu-published",
    ],
  },
  {
    ...publicIllustrativeRecord(
      CANONICAL_IDS.registry.nickel,
      CANONICAL_IDS.approval.nickel,
    ),
    version: 4,
    assetId: CANONICAL_IDS.asset.nickel,
    programId: CANONICAL_IDS.program.nickel,
    programName: PROGRAM_NAMES.nickel,
    materialKind: "nickel_wire",
    recordType: "batch_coil",
    scope: "current",
    lotId: CANONICAL_IDS.lot.nickel,
    batchId: CANONICAL_IDS.batch.nickel,
    containerId: null,
    coilId: CANONICAL_IDS.coil.nickel,
    verificationState: "pending_verification",
    custodyState: "arrangements_pending",
    passportState: "illustrative",
    tokenizationState: "not_yet_active",
    reserveState: "awaiting_approved_inventory",
    passportId: CANONICAL_IDS.passport.nickel,
    latestReserveSnapshotId: CANONICAL_IDS.reserve.nickel,
    documentIds: [CANONICAL_IDS.document.nickel],
    timelineEventIds: [
      "audit-demo-ni-created",
      "audit-demo-ni-submitted",
      "audit-demo-ni-approved",
      "audit-demo-ni-published",
    ],
  },
] as const satisfies readonly AssetRegistryRecord[];

export const canonicalData = {
  categories: assetCategories,
  programs: assetPrograms,
  lots: assetLots,
  batches,
  containers,
  coils,
  registryRecords,
  passports,
  laboratories: [],
  certificates: [],
  verificationRecords,
  custodyRecords,
  ownershipRecords,
  valuationRecords,
  insuranceRecords,
  reserveSnapshots,
  tokenPrograms,
  redemptionRequests: [],
  documents,
  legalNotices: [PRELAUNCH_LEGAL_NOTICE],
  contentRecords: [],
  approvalRecords,
  auditEvents,
  featureFlags: FEATURE_FLAGS,
} as const satisfies CanonicalData;

export type RegistryFilters = {
  query?: string;
  materialKind?: "copper_powder" | "nickel_wire";
  programId?: string;
  recordType?: AssetRegistryRecord["recordType"];
  verificationState?: AssetRegistryRecord["verificationState"];
  custodyState?: AssetRegistryRecord["custodyState"];
  passportState?: AssetRegistryRecord["passportState"];
  tokenizationState?: AssetRegistryRecord["tokenizationState"];
  publicationState?: AssetRegistryRecord["publicationState"];
  scope?: AssetRegistryRecord["scope"];
};

export function getProgramById(id: string): AssetProgram | undefined {
  return canonicalData.programs.find((program) => program.id === id);
}

export function getProgramBySlug(slug: string): AssetProgram | undefined {
  return canonicalData.programs.find((program) => program.slug === slug);
}

export function getRegistryRecordByAssetId(
  assetId: string,
): AssetRegistryRecord | undefined {
  return canonicalData.registryRecords.find(
    (record) => record.assetId === assetId,
  );
}

export function getPassportById(
  passportId: string,
): DigitalAssetPassport | undefined {
  return canonicalData.passports.find(
    (passport) => passport.passportId === passportId,
  );
}

export function getReserveSnapshotById(
  snapshotId: string,
): ReserveSnapshot | undefined {
  return canonicalData.reserveSnapshots.find(
    (snapshot) => snapshot.id === snapshotId,
  );
}

export function getRegistryRecords(
  filters: RegistryFilters = {},
): readonly AssetRegistryRecord[] {
  const query = filters.query?.trim().toLocaleLowerCase();

  return canonicalData.registryRecords.filter((record) => {
    if (
      query &&
      ![
        record.assetId,
        record.programName,
        record.lotId,
        record.batchId,
        record.containerId,
        record.coilId,
      ]
        .some(
          (value) =>
            value?.toLocaleLowerCase().includes(query) ?? false,
        )
    ) {
      return false;
    }

    return (
      (!filters.materialKind ||
        record.materialKind === filters.materialKind) &&
      (!filters.programId || record.programId === filters.programId) &&
      (!filters.recordType || record.recordType === filters.recordType) &&
      (!filters.verificationState ||
        record.verificationState === filters.verificationState) &&
      (!filters.custodyState ||
        record.custodyState === filters.custodyState) &&
      (!filters.passportState ||
        record.passportState === filters.passportState) &&
      (!filters.tokenizationState ||
        record.tokenizationState === filters.tokenizationState) &&
      (!filters.publicationState ||
        record.publicationState === filters.publicationState) &&
      (!filters.scope || record.scope === filters.scope)
    );
  });
}

export function getCanonicalAssetBundle(assetId: string) {
  const registryRecord = getRegistryRecordByAssetId(assetId);

  if (!registryRecord) {
    return undefined;
  }

  return {
    registryRecord,
    program: getProgramById(registryRecord.programId),
    lot: canonicalData.lots.find(
      (record) => record.lotId === registryRecord.lotId,
    ),
    batch: canonicalData.batches.find(
      (record) => record.batchId === registryRecord.batchId,
    ),
    container: registryRecord.containerId
      ? canonicalData.containers.find(
          (record) => record.containerId === registryRecord.containerId,
        )
      : undefined,
    coil: registryRecord.coilId
      ? canonicalData.coils.find(
          (record) => record.coilId === registryRecord.coilId,
        )
      : undefined,
    passport: getPassportById(registryRecord.passportId),
    verification: canonicalData.verificationRecords.find(
      (record) => record.assetId === assetId,
    ),
    custody: canonicalData.custodyRecords.find(
      (record) => record.assetId === assetId,
    ),
    ownership: canonicalData.ownershipRecords.find(
      (record) => record.assetId === assetId,
    ),
    valuation: canonicalData.valuationRecords.find(
      (record) => record.assetId === assetId,
    ),
    insurance: canonicalData.insuranceRecords.find(
      (record) => record.assetId === assetId,
    ),
    reserveSnapshot: getReserveSnapshotById(
      registryRecord.latestReserveSnapshotId,
    ),
    tokenProgram: canonicalData.tokenPrograms.find(
      (record) => record.assetProgramId === registryRecord.programId,
    ),
    documents: canonicalData.documents.filter((document) =>
      registryRecord.documentIds.includes(document.id),
    ),
    auditEvents: canonicalData.auditEvents.filter(
      (event) => event.recordId === registryRecord.id,
    ),
    passportAuditEvents: canonicalData.auditEvents.filter(
      (event) => event.recordId === registryRecord.passportId,
    ),
  } as const;
}
