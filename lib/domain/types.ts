/**
 * ReserveChain canonical domain vocabulary.
 *
 * Important: publication is not evidence. A record can be published while its
 * evidence remains illustrative or pending. Consumers must evaluate both.
 */

export const SUPPORTED_LOCALES = ["en", "es", "it"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const CONTENT_STATES = [
  "draft",
  "under_review",
  "approved",
  "published",
  "unpublished",
  "archived",
] as const;
export type ContentState = (typeof CONTENT_STATES)[number];

export const EVIDENCE_STATES = [
  "illustrative",
  "pending_verification",
  "verification_in_progress",
  "approved_for_publication",
  "not_published",
  "suspended",
  "archived",
] as const;
export type EvidenceState = (typeof EVIDENCE_STATES)[number];

export const DEVELOPMENT_STATES = [
  "completed",
  "in_progress",
  "planned",
  "awaiting_information",
  "awaiting_approval",
  "inactive",
] as const;
export type DevelopmentState = (typeof DEVELOPMENT_STATES)[number];

export const PUBLICATION_STATES = [
  "not_published",
  "scheduled",
  "published",
  "unpublished",
  "suspended",
  "archived",
] as const;
export type PublicationState = (typeof PUBLICATION_STATES)[number];

export const APPROVAL_STATES = [
  "draft",
  "submitted_for_review",
  "changes_requested",
  "approved",
  "rejected",
  "withdrawn",
] as const;
export type ApprovalState = (typeof APPROVAL_STATES)[number];

export const OPERATIONAL_STATES = [
  "proposed",
  "planned",
  "in_development",
  "not_yet_active",
  "awaiting_information",
  "awaiting_approval",
  "inactive",
  "suspended",
  "archived",
] as const;
export type OperationalState = (typeof OPERATIONAL_STATES)[number];

export const TECHNICAL_FIELD_STATES = [
  "pending_approved_specification",
  "illustrative_record",
  "documentation_pending",
  "not_yet_published",
  "approved_for_publication",
] as const;
export type TechnicalFieldState = (typeof TECHNICAL_FIELD_STATES)[number];

export const VERIFICATION_STATES = [
  "not_started",
  "documentation_pending",
  "pending_verification",
  "verification_in_progress",
  "pending_approval",
  "approved_for_publication",
  "not_published",
  "suspended",
  "archived",
] as const;
export type VerificationState = (typeof VERIFICATION_STATES)[number];

export const CUSTODY_STATES = [
  "not_arranged",
  "arrangements_pending",
  "framework_in_development",
  "pending_confirmation",
  "approved_for_publication",
  "not_published",
  "suspended",
  "archived",
] as const;
export type CustodyState = (typeof CUSTODY_STATES)[number];

export const OWNERSHIP_STATES = [
  "documentation_pending",
  "under_review",
  "approved_for_publication",
  "not_published",
  "disputed",
  "suspended",
  "archived",
] as const;
export type OwnershipState = (typeof OWNERSHIP_STATES)[number];

export const VALUATION_STATES = [
  "methodology_in_development",
  "inputs_pending",
  "under_review",
  "approved_for_publication",
  "not_published",
  "stale",
  "suspended",
  "archived",
] as const;
export type ValuationState = (typeof VALUATION_STATES)[number];

export const INSURANCE_STATES = [
  "not_arranged",
  "requirements_in_development",
  "documentation_pending",
  "pending_confirmation",
  "approved_for_publication",
  "not_published",
  "suspended",
  "archived",
] as const;
export type InsuranceState = (typeof INSURANCE_STATES)[number];

export const RESERVE_STATES = [
  "not_yet_active",
  "awaiting_approved_inventory",
  "pending_reconciliation",
  "exception_review",
  "approved_for_publication",
  "not_published",
  "suspended",
  "archived",
] as const;
export type ReserveState = (typeof RESERVE_STATES)[number];

export const TOKENIZATION_STATES = [
  "proposed",
  "architecture_in_development",
  "not_yet_active",
  "pending_final_approval",
  "approved_for_publication",
  "not_published",
  "suspended",
  "archived",
] as const;
export type TokenizationState = (typeof TOKENIZATION_STATES)[number];

export const REDEMPTION_STATES = [
  "not_yet_active",
  "framework_in_development",
  "eligibility_review",
  "request_received",
  "compliance_review",
  "settlement_pending",
  "custody_release_pending",
  "logistics_pending",
  "completed",
  "rejected",
  "cancelled",
  "suspended",
  "archived",
] as const;
export type RedemptionState = (typeof REDEMPTION_STATES)[number];

export const RESERVE_METRIC_STATES = [
  "pending_data",
  "awaiting_approved_inventory",
  "not_yet_active",
  "not_applicable",
  "approved_for_publication",
] as const;
export type ReserveMetricState = (typeof RESERVE_METRIC_STATES)[number];

export const RECORD_SCOPES = ["current", "future"] as const;
export type RecordScope = (typeof RECORD_SCOPES)[number];

export const MATERIAL_KINDS = [
  "copper_powder",
  "nickel_wire",
  "future_asset",
] as const;
export type MaterialKind = (typeof MATERIAL_KINDS)[number];

export type ISODateTime = string;
export type ISODate = string;
export type DecimalString = string;

export interface ManagedRecord {
  id: string;
  version: number;
  contentState: ContentState;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}

export interface GovernedRecord extends ManagedRecord {
  evidenceState: EvidenceState;
  publicationState: PublicationState;
  isIllustrative: boolean;
  approvalId: string | null;
}

export interface PendingEvidenceField {
  label: string;
  value: null;
  unit: null;
  state: Exclude<TechnicalFieldState, "approved_for_publication">;
  sourceDocumentIds: readonly string[];
  note: string;
}

export interface ApprovedEvidenceField<TValue = string> {
  label: string;
  value: TValue;
  unit: string | null;
  state: "approved_for_publication";
  sourceDocumentIds: readonly [string, ...string[]];
  note: string | null;
}

export type EvidenceBackedField<TValue = string> =
  | PendingEvidenceField
  | ApprovedEvidenceField<TValue>;

export interface CopperPowderTechnicalSchema {
  schemaType: "copper_powder";
  materialForm: EvidenceBackedField<string>;
  purity: EvidenceBackedField<string>;
  particleSize: EvidenceBackedField<string>;
  grossWeight: EvidenceBackedField<DecimalString>;
  netWeight: EvidenceBackedField<DecimalString>;
  packaging: EvidenceBackedField<string>;
  handlingRequirements: EvidenceBackedField<string>;
  laboratoryStatus: TechnicalFieldState;
  certificateStatus: TechnicalFieldState;
}

export interface NickelWireTechnicalSchema {
  schemaType: "nickel_wire";
  materialForm: EvidenceBackedField<string>;
  diameter: EvidenceBackedField<string>;
  length: EvidenceBackedField<DecimalString>;
  weight: EvidenceBackedField<DecimalString>;
  purity: EvidenceBackedField<string>;
  packaging: EvidenceBackedField<string>;
  handlingRequirements: EvidenceBackedField<string>;
  laboratoryStatus: TechnicalFieldState;
  certificateStatus: TechnicalFieldState;
}

export type AssetTechnicalSchema =
  | CopperPowderTechnicalSchema
  | NickelWireTechnicalSchema;

export interface AssetCategory extends GovernedRecord {
  slug: string;
  name: string;
  description: string;
  scope: RecordScope;
  developmentState: DevelopmentState;
  parentCategoryId: string | null;
  imagePath: string | null;
  programIds: readonly string[];
}

interface AssetProgramBase extends GovernedRecord {
  slug: string;
  name: string;
  shortName: string;
  descriptor: string | null;
  categoryId: string;
  scope: RecordScope;
  route: string;
  summary: string;
  developmentState: DevelopmentState;
  operationalState: OperationalState;
  registryRecordIds: readonly string[];
  passportIds: readonly string[];
  reserveSnapshotIds: readonly string[];
  documentIds: readonly string[];
  heroImagePath: string | null;
  cardImagePath: string | null;
  legalNoticeIds: readonly string[];
}

export interface CopperPowderProgram extends AssetProgramBase {
  materialKind: "copper_powder";
  technicalSchema: CopperPowderTechnicalSchema;
}

export interface NickelWireProgram extends AssetProgramBase {
  materialKind: "nickel_wire";
  technicalSchema: NickelWireTechnicalSchema;
}

export interface FutureAssetProgram extends AssetProgramBase {
  materialKind: "future_asset";
  technicalSchema: null;
  scope: "future";
}

export type AssetProgram =
  | CopperPowderProgram
  | NickelWireProgram
  | FutureAssetProgram;

export interface AssetLot extends GovernedRecord {
  lotId: string;
  programId: string;
  materialKind: MaterialKind;
  batchIds: readonly string[];
  provenanceStatus: EvidenceState;
  ownershipStatus: OwnershipState;
  verificationState: VerificationState;
  custodyState: CustodyState;
  reserveState: ReserveState;
  documentIds: readonly string[];
}

export interface Batch extends GovernedRecord {
  batchId: string;
  lotId: string;
  programId: string;
  materialKind: Exclude<MaterialKind, "future_asset">;
  technicalSchema: AssetTechnicalSchema;
  containerIds: readonly string[];
  coilIds: readonly string[];
  verificationRecordIds: readonly string[];
  custodyRecordIds: readonly string[];
  reserveEligibilityState: ReserveState;
  tokenizationState: TokenizationState;
  redemptionState: RedemptionState;
  documentIds: readonly string[];
}

export interface Container extends GovernedRecord {
  containerId: string;
  batchId: string;
  programId: string;
  materialKind: "copper_powder";
  packaging: EvidenceBackedField<string>;
  grossWeight: EvidenceBackedField<DecimalString>;
  netWeight: EvidenceBackedField<DecimalString>;
  sealReference: EvidenceBackedField<string>;
  custodyState: CustodyState;
  reserveState: ReserveState;
}

export interface Coil extends GovernedRecord {
  coilId: string;
  batchId: string;
  programId: string;
  materialKind: "nickel_wire";
  diameter: EvidenceBackedField<string>;
  length: EvidenceBackedField<DecimalString>;
  weight: EvidenceBackedField<DecimalString>;
  packaging: EvidenceBackedField<string>;
  custodyState: CustodyState;
  reserveState: ReserveState;
}

export interface PassportSection {
  key:
    | "identity"
    | "technical_specification"
    | "provenance"
    | "verification"
    | "documents"
    | "custody"
    | "valuation"
    | "insurance"
    | "reserves"
    | "tokenization";
  label: string;
  evidenceState: EvidenceState;
  summary: string;
  sourceRecordIds: readonly string[];
}

export interface BlockchainReference {
  network: string | null;
  contractAddress: string | null;
  transactionHash: string | null;
  state: "placeholder" | "not_yet_active" | "approved_for_publication";
  sourceDocumentIds: readonly string[];
}

export interface DigitalAssetPassport extends GovernedRecord {
  passportId: string;
  assetId: string;
  programId: string;
  materialKind: Exclude<MaterialKind, "future_asset">;
  physicalForm: EvidenceBackedField<string>;
  lotId: string;
  batchId: string;
  containerId: string | null;
  coilId: string | null;
  sections: readonly PassportSection[];
  documentIds: readonly string[];
  verificationRecordIds: readonly string[];
  custodyRecordIds: readonly string[];
  valuationRecordIds: readonly string[];
  insuranceRecordIds: readonly string[];
  reserveSnapshotIds: readonly string[];
  blockchainReference: BlockchainReference;
  qrTargetPath: string;
  downloadable: boolean;
  changeHistoryEventIds: readonly string[];
  relatedAssetTimelineEventIds: readonly string[];
}

export interface Laboratory extends GovernedRecord {
  name: string | null;
  jurisdiction: string | null;
  appointmentState: OperationalState;
  accreditationStatus: EvidenceBackedField<string>;
  contactDetailsPublished: boolean;
  documentIds: readonly string[];
}

export interface Certificate extends GovernedRecord {
  certificateType: string;
  certificateNumber: string | null;
  assetId: string;
  programId: string;
  laboratoryId: string | null;
  issuedAt: ISODateTime | null;
  expiresAt: ISODateTime | null;
  fileDocumentId: string | null;
  verificationState: VerificationState;
}

export interface VerificationRecord extends GovernedRecord {
  assetId: string;
  programId: string;
  lotId: string;
  batchId: string;
  verificationState: VerificationState;
  laboratoryId: string | null;
  scope: string;
  method: string | null;
  sampleReference: string | null;
  sampledAt: ISODateTime | null;
  performedAt: ISODateTime | null;
  reviewedAt: ISODateTime | null;
  resultSummary: string | null;
  certificateIds: readonly string[];
  documentIds: readonly string[];
}

export interface CustodyRecord extends GovernedRecord {
  assetId: string;
  programId: string;
  custodyState: CustodyState;
  custodianName: string | null;
  facilityName: string | null;
  jurisdiction: string | null;
  segregationReference: string | null;
  receivedAt: ISODateTime | null;
  releasedAt: ISODateTime | null;
  documentIds: readonly string[];
}

export interface OwnershipRecord extends GovernedRecord {
  assetId: string;
  programId: string;
  ownershipState: OwnershipState;
  ownerDisplayName: string | null;
  legalBasis: string | null;
  effectiveFrom: ISODateTime | null;
  effectiveTo: ISODateTime | null;
  documentIds: readonly string[];
}

export interface ValuationRecord extends GovernedRecord {
  assetId: string;
  programId: string;
  valuationState: ValuationState;
  methodology: string | null;
  valuationDate: ISODate | null;
  amount: DecimalString | null;
  currency: string | null;
  valuerName: string | null;
  documentIds: readonly string[];
}

export interface InsuranceRecord extends GovernedRecord {
  assetId: string;
  programId: string;
  insuranceState: InsuranceState;
  providerName: string | null;
  policyReference: string | null;
  coverageType: string | null;
  coverageAmount: DecimalString | null;
  currency: string | null;
  effectiveFrom: ISODateTime | null;
  effectiveTo: ISODateTime | null;
  documentIds: readonly string[];
}

export interface PendingReserveMetric {
  label: string;
  value: null;
  unit: null;
  state: Exclude<ReserveMetricState, "approved_for_publication">;
  sourceDocumentIds: readonly string[];
}

export interface ApprovedReserveMetric {
  label: string;
  value: DecimalString;
  unit: string;
  state: "approved_for_publication";
  sourceDocumentIds: readonly [string, ...string[]];
}

export type ReserveMetric = PendingReserveMetric | ApprovedReserveMetric;

export interface ReserveException {
  id: string;
  type: string;
  state: "open" | "under_review" | "resolved" | "archived";
  summary: string;
  openedAt: ISODateTime;
  resolvedAt: ISODateTime | null;
  sourceDocumentIds: readonly string[];
}

export interface ReserveSnapshot extends GovernedRecord {
  programId: string;
  assetIds: readonly string[];
  snapshotAt: ISODateTime | null;
  reserveState: ReserveState;
  reconciliationStatus:
    | "not_yet_active"
    | "pending_data"
    | "awaiting_approved_inventory"
    | "exception_review"
    | "approved_for_publication";
  physicalInventory: ReserveMetric;
  verifiedInventory: ReserveMetric;
  eligibleReserve: ReserveMetric;
  tokenizedReserve: ReserveMetric;
  reservedForRedemption: ReserveMetric;
  releasedOrRedeemedInventory: ReserveMetric;
  exceptions: readonly ReserveException[];
  supportingDocumentIds: readonly string[];
  attestationDocumentId: string | null;
}

export interface TokenProgram extends GovernedRecord {
  programId: string;
  assetProgramId: string;
  name: string;
  tokenizationState: TokenizationState;
  network: string | null;
  contractAddress: string | null;
  tokenSymbol: string | null;
  totalSupply: DecimalString | null;
  assetToTokenRatio: DecimalString | null;
  price: DecimalString | null;
  currency: string | null;
  transferControls: readonly string[];
  eligibleJurisdictions: readonly string[];
  restrictedJurisdictions: readonly string[];
  offeringDocumentIds: readonly string[];
}

export interface RedemptionRequest extends ManagedRecord {
  requestId: string;
  userId: string;
  programId: string;
  assetId: string | null;
  redemptionState: RedemptionState;
  requestedQuantity: DecimalString | null;
  unit: string | null;
  eligibilityState: "not_checked" | "pending" | "eligible" | "ineligible";
  complianceState: "not_started" | "pending" | "cleared" | "failed";
  settlementReference: string | null;
  custodyReleaseReference: string | null;
  logisticsReference: string | null;
  documentIds: readonly string[];
  isDemo: boolean;
}

export const DOCUMENT_KINDS = [
  "supporting_document",
  "technical_specification",
  "laboratory_report",
  "certificate",
  "custody_record",
  "ownership_record",
  "valuation_record",
  "insurance_record",
  "reserve_snapshot",
  "attestation",
  "whitepaper",
  "legal_notice",
  "investor_presentation",
  "passport",
] as const;
export type DocumentKind = (typeof DOCUMENT_KINDS)[number];

export interface Document extends GovernedRecord {
  kind: DocumentKind;
  title: string;
  description: string;
  fileName: string | null;
  mimeType: string | null;
  fileSizeBytes: number | null;
  storageKey: string | null;
  publicUrl: string | null;
  checksum: string | null;
  availability: "available" | "unavailable" | "pending_upload" | "withdrawn";
  classification: "public" | "restricted" | "internal";
  language: Locale;
  issuedAt: ISODateTime | null;
  expiresAt: ISODateTime | null;
  uploadedByUserId: string | null;
}

export interface LegalNotice extends ManagedRecord {
  key: string;
  title: string;
  body: string;
  locale: Locale;
  versionLabel: string;
  effectiveFrom: ISODateTime | null;
  approvedByUserId: string | null;
  requiresAcknowledgement: boolean;
  placementKeys: readonly string[];
}

export interface LocalizedContent {
  locale: Locale;
  title: string;
  summary: string;
  body: string;
  reviewState: ContentState;
  legallyReviewed: boolean;
}

export interface ContentRecord extends ManagedRecord {
  key: string;
  route: string;
  contentType: "page" | "announcement" | "faq" | "resource" | "seo";
  translations: readonly LocalizedContent[];
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  indexable: boolean;
  legalNoticeIds: readonly string[];
  ownerUserId: string | null;
}

export interface ApprovalRecord extends ManagedRecord {
  recordType: string;
  recordId: string;
  state: ApprovalState;
  submittedByUserId: string | null;
  submittedAt: ISODateTime | null;
  reviewedByUserId: string | null;
  reviewedAt: ISODateTime | null;
  decisionNote: string | null;
  approvedVersion: number | null;
  scope: "content" | "evidence" | "demo_publication" | "legal";
}

export const AUDIT_ACTIONS = [
  "created",
  "updated",
  "submitted_for_review",
  "changes_requested",
  "approved",
  "published",
  "unpublished",
  "archived",
  "document_attached",
  "feature_flag_changed",
] as const;
export type AuditAction = (typeof AUDIT_ACTIONS)[number];

export interface AuditEvent {
  id: string;
  sequence: number;
  occurredAt: ISODateTime;
  actorUserId: string | null;
  actorRole: UserRoleKey;
  action: AuditAction;
  recordType: string;
  recordId: string;
  recordVersion: number;
  summary: string;
  changedFields: readonly string[];
  previousEventId: string | null;
  previousHash: string | null;
  eventHash: string | null;
  appendOnly: true;
  integrityMode: "structured_demo" | "hash_chained";
  metadata: Readonly<Record<string, string | number | boolean | null>>;
}

export const PARTICIPANT_TYPES = [
  "individual",
  "company",
  "institution",
  "industrial_buyer",
  "asset_owner",
  "adviser",
  "other",
] as const;
export type ParticipantType = (typeof PARTICIPANT_TYPES)[number];

export const INTEREST_AREAS = [
  "copper_powder",
  "nickel_wire",
  "enterprise_services",
  "asset_onboarding",
  "technology_licensing",
  "future_programs",
] as const;
export type InterestArea = (typeof INTEREST_AREAS)[number];

export interface WaitlistEntry extends ManagedRecord {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  participantType: ParticipantType;
  entityType: "individual" | "company";
  companyName: string | null;
  interestAreas: readonly InterestArea[];
  intendedUse: string | null;
  consent: true;
  prelaunchAcknowledgement: true;
  acknowledgedLegalNoticeVersion: string;
  locale: Locale;
  status: "received" | "under_review" | "contacted" | "closed";
  source: "website";
}

export const CONTACT_TOPICS = [
  "general",
  "enterprise_services",
  "asset_onboarding",
  "industrial_buyers",
  "technology_licensing",
  "media",
  "support",
  "legal",
] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactEnquiry extends ManagedRecord {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string | null;
  countryCode: string;
  topic: ContactTopic;
  message: string;
  consent: true;
  locale: Locale;
  status: "received" | "triaged" | "in_progress" | "resolved" | "closed";
  assignedToUserId: string | null;
  source: "website";
}

export const USER_ROLE_KEYS = [
  "public",
  "participant",
  "support",
  "content_editor",
  "asset_operator",
  "reviewer",
  "compliance",
  "administrator",
  "auditor",
] as const;
export type UserRoleKey = (typeof USER_ROLE_KEYS)[number];

export const PERMISSION_KEYS = [
  "content.read",
  "content.write",
  "content.review",
  "assets.read",
  "assets.write",
  "assets.review",
  "documents.read",
  "documents.upload",
  "legal.review",
  "waitlist.read",
  "enquiries.read",
  "features.manage",
  "audit.read",
  "users.manage",
] as const;
export type PermissionKey = (typeof PERMISSION_KEYS)[number];

export interface UserRole {
  key: UserRoleKey;
  label: string;
  description: string;
  permissions: readonly PermissionKey[];
  requiresMfa: boolean;
  canApproveOwnChanges: boolean;
}

export const FEATURE_FLAG_KEYS = [
  "publicRegistry",
  "passportPreview",
  "proofOfReservesDemo",
  "waitlist",
  "contactEnquiries",
  "participantPortalPreview",
  "redemptionPortalPreview",
  "adminDemo",
  "tokenOffering",
  "tokenTransactions",
  "liveReserveData",
  "redemptionExecution",
  "productionFileUploads",
] as const;
export type FeatureFlagKey = (typeof FEATURE_FLAG_KEYS)[number];

export interface FeatureFlag extends ManagedRecord {
  key: FeatureFlagKey;
  enabled: boolean;
  environment: "development" | "preview" | "production";
  description: string;
  safetyCritical: boolean;
  locked: boolean;
  changedByUserId: string | null;
}

export interface AssetRegistryRecord extends GovernedRecord {
  assetId: string;
  programId: string;
  programName: string;
  materialKind: Exclude<MaterialKind, "future_asset">;
  recordType: "batch_container" | "batch_coil";
  scope: RecordScope;
  lotId: string;
  batchId: string;
  containerId: string | null;
  coilId: string | null;
  verificationState: VerificationState;
  custodyState: CustodyState;
  passportState: EvidenceState;
  tokenizationState: TokenizationState;
  reserveState: ReserveState;
  passportId: string;
  latestReserveSnapshotId: string;
  documentIds: readonly string[];
  timelineEventIds: readonly string[];
}

export interface CanonicalData {
  categories: readonly AssetCategory[];
  programs: readonly AssetProgram[];
  lots: readonly AssetLot[];
  batches: readonly Batch[];
  containers: readonly Container[];
  coils: readonly Coil[];
  registryRecords: readonly AssetRegistryRecord[];
  passports: readonly DigitalAssetPassport[];
  laboratories: readonly Laboratory[];
  certificates: readonly Certificate[];
  verificationRecords: readonly VerificationRecord[];
  custodyRecords: readonly CustodyRecord[];
  ownershipRecords: readonly OwnershipRecord[];
  valuationRecords: readonly ValuationRecord[];
  insuranceRecords: readonly InsuranceRecord[];
  reserveSnapshots: readonly ReserveSnapshot[];
  tokenPrograms: readonly TokenProgram[];
  redemptionRequests: readonly RedemptionRequest[];
  documents: readonly Document[];
  legalNotices: readonly LegalNotice[];
  contentRecords: readonly ContentRecord[];
  approvalRecords: readonly ApprovalRecord[];
  auditEvents: readonly AuditEvent[];
  featureFlags: readonly FeatureFlag[];
}
