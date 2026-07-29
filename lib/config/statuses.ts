import type {
  ApprovalState,
  ContentState,
  CustodyState,
  DevelopmentState,
  EvidenceState,
  InsuranceState,
  OperationalState,
  OwnershipState,
  PublicationState,
  RedemptionState,
  ReserveMetricState,
  ReserveState,
  TechnicalFieldState,
  TokenizationState,
  ValuationState,
  VerificationState,
  GovernedRecord,
} from "../domain/types";

export type StatusTone =
  | "neutral"
  | "informative"
  | "caution"
  | "positive"
  | "critical"
  | "muted";

export interface StatusDefinition {
  label: string;
  description: string;
  tone: StatusTone;
  allowsPublicClaim: boolean;
}

export const ILLUSTRATIVE_DATA_LABEL = "ILLUSTRATIVE / DEMO DATA" as const;
export const FUTURE_CATEGORY_LABEL = "FUTURE CATEGORY / PRE-LAUNCH" as const;

export const CONTENT_STATUS = {
  draft: {
    label: "Draft",
    description: "Work in progress; not approved for publication.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  under_review: {
    label: "Under Review",
    description: "Submitted for editorial or domain review.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  approved: {
    label: "Approved",
    description: "Approved for its defined scope; publication is a separate state.",
    tone: "positive",
    allowsPublicClaim: false,
  },
  published: {
    label: "Published",
    description: "Visible publicly subject to its independent evidence state.",
    tone: "positive",
    allowsPublicClaim: false,
  },
  unpublished: {
    label: "Unpublished",
    description: "Removed from public presentation.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  archived: {
    label: "Archived",
    description: "Retained for history and no longer active.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<ContentState, StatusDefinition>;

export const EVIDENCE_STATUS = {
  illustrative: {
    label: "Illustrative",
    description: "Demonstration structure only; not evidence of a real asset state.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  pending_verification: {
    label: "Pending Verification",
    description: "Evidence has not completed the required verification workflow.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  verification_in_progress: {
    label: "Verification in Progress",
    description: "A review workflow is active, but no conclusion may be claimed.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The cited evidence record is approved for public presentation.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: {
    label: "Not Published",
    description: "Evidence may exist internally but is not available publicly.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  suspended: {
    label: "Suspended",
    description: "Use of this evidence record is suspended pending review.",
    tone: "critical",
    allowsPublicClaim: false,
  },
  archived: {
    label: "Archived",
    description: "Historical evidence record; not current.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<EvidenceState, StatusDefinition>;

export const DEVELOPMENT_STATUS = {
  completed: {
    label: "Completed",
    description: "Completed within the explicitly stated project scope.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  in_progress: {
    label: "In Progress",
    description: "Active development work is underway.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  planned: {
    label: "Planned",
    description: "Included in the roadmap; work is not yet active.",
    tone: "neutral",
    allowsPublicClaim: false,
  },
  awaiting_information: {
    label: "Awaiting Information",
    description: "Progress depends on required source information.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  awaiting_approval: {
    label: "Awaiting Approval",
    description: "Prepared but not authorised to proceed or publish.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  inactive: {
    label: "Inactive",
    description: "No active work or operation.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<DevelopmentState, StatusDefinition>;

export const PUBLICATION_STATUS = {
  not_published: {
    label: "Not Published",
    description: "Not available on the public website.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  scheduled: {
    label: "Scheduled",
    description: "Approved for a future publication window.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  published: {
    label: "Published",
    description: "Publicly visible; consult the evidence state before using claims.",
    tone: "positive",
    allowsPublicClaim: false,
  },
  unpublished: {
    label: "Unpublished",
    description: "Previously visible and now removed from public presentation.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  suspended: {
    label: "Suspended",
    description: "Public presentation is temporarily suspended.",
    tone: "critical",
    allowsPublicClaim: false,
  },
  archived: {
    label: "Archived",
    description: "Retained as a historical publication record.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<PublicationState, StatusDefinition>;

export const APPROVAL_STATUS = {
  draft: {
    label: "Draft",
    description: "Not submitted for review.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  submitted_for_review: {
    label: "Submitted for Review",
    description: "Awaiting an authorised reviewer.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  changes_requested: {
    label: "Changes Requested",
    description: "Returned to the record owner for revision.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  approved: {
    label: "Approved",
    description: "Approved only for the scope recorded in the approval event.",
    tone: "positive",
    allowsPublicClaim: false,
  },
  rejected: {
    label: "Rejected",
    description: "Not approved for the requested scope.",
    tone: "critical",
    allowsPublicClaim: false,
  },
  withdrawn: {
    label: "Withdrawn",
    description: "Review request withdrawn.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<ApprovalState, StatusDefinition>;

export const OPERATIONAL_STATUS = {
  proposed: {
    label: "Proposed",
    description: "A concept subject to review and final approval.",
    tone: "neutral",
    allowsPublicClaim: false,
  },
  planned: {
    label: "Planned",
    description: "Planned capability; not yet active.",
    tone: "neutral",
    allowsPublicClaim: false,
  },
  in_development: {
    label: "In Development",
    description: "Capability is being designed or implemented.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  not_yet_active: {
    label: "Not Yet Active",
    description: "No live operation is available.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  awaiting_information: {
    label: "Awaiting Information",
    description: "Required source information has not been supplied.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  awaiting_approval: {
    label: "Awaiting Approval",
    description: "Final authorisation has not been granted.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  inactive: {
    label: "Inactive",
    description: "Capability is inactive.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  suspended: {
    label: "Suspended",
    description: "Capability has been suspended.",
    tone: "critical",
    allowsPublicClaim: false,
  },
  archived: {
    label: "Archived",
    description: "Historical capability record.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<OperationalState, StatusDefinition>;

export const TECHNICAL_FIELD_STATUS = {
  pending_approved_specification: {
    label: "Pending Approved Specification",
    description: "No approved technical value is available for publication.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  illustrative_record: {
    label: "Illustrative Record",
    description: "Field structure is shown for demonstration only.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  documentation_pending: {
    label: "Documentation Pending",
    description: "Required source documentation has not been approved.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  not_yet_published: {
    label: "Not Yet Published",
    description: "No public value is available.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  approved_for_publication: {
    label: "Approved for Publication",
    description: "Value has approved supporting documentation.",
    tone: "positive",
    allowsPublicClaim: true,
  },
} as const satisfies Record<TechnicalFieldState, StatusDefinition>;

export const VERIFICATION_STATUS = {
  not_started: {
    label: "Not Started",
    description: "No verification workflow has begun.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  documentation_pending: {
    label: "Documentation Pending",
    description: "Verification inputs are incomplete.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  pending_verification: {
    label: "Pending Verification",
    description: "Verification remains pending.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  verification_in_progress: {
    label: "Verification in Progress",
    description: "Review is underway; no conclusion may be claimed.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  pending_approval: {
    label: "Pending Approval",
    description: "A result exists internally but is not approved for publication.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The verification record and its sources are approved for display.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: {
    label: "Not Published",
    description: "No verification result is published.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  suspended: {
    label: "Suspended",
    description: "Reliance on this verification record is suspended.",
    tone: "critical",
    allowsPublicClaim: false,
  },
  archived: {
    label: "Archived",
    description: "Historical verification record; not current.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<VerificationState, StatusDefinition>;

export const CUSTODY_STATUS = {
  not_arranged: {
    label: "Not Arranged",
    description: "No custody arrangement is represented.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  arrangements_pending: {
    label: "Arrangements Pending",
    description: "Custody arrangements remain subject to completion and approval.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  framework_in_development: {
    label: "Framework in Development",
    description: "The proposed custody framework is being developed.",
    tone: "informative",
    allowsPublicClaim: false,
  },
  pending_confirmation: {
    label: "Pending Confirmation",
    description: "Custody evidence has not been approved for publication.",
    tone: "caution",
    allowsPublicClaim: false,
  },
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The custody record is supported and approved for display.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: {
    label: "Not Published",
    description: "No custody record is publicly available.",
    tone: "muted",
    allowsPublicClaim: false,
  },
  suspended: {
    label: "Suspended",
    description: "Reliance on the custody record is suspended.",
    tone: "critical",
    allowsPublicClaim: false,
  },
  archived: {
    label: "Archived",
    description: "Historical custody record; not current.",
    tone: "muted",
    allowsPublicClaim: false,
  },
} as const satisfies Record<CustodyState, StatusDefinition>;

const createPendingLifecycleStatus = (
  label: string,
  description: string,
  tone: StatusTone = "caution",
): StatusDefinition => ({
  label,
  description,
  tone,
  allowsPublicClaim: false,
});

export const OWNERSHIP_STATUS = {
  documentation_pending: createPendingLifecycleStatus(
    "Documentation Pending",
    "Ownership documentation is not approved for publication.",
  ),
  under_review: createPendingLifecycleStatus(
    "Under Review",
    "Ownership evidence is under review.",
    "informative",
  ),
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The ownership record is approved for public presentation.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: createPendingLifecycleStatus(
    "Not Published",
    "No ownership record is publicly available.",
    "muted",
  ),
  disputed: createPendingLifecycleStatus(
    "Disputed",
    "The ownership record requires resolution.",
    "critical",
  ),
  suspended: createPendingLifecycleStatus(
    "Suspended",
    "Reliance on this ownership record is suspended.",
    "critical",
  ),
  archived: createPendingLifecycleStatus(
    "Archived",
    "Historical ownership record; not current.",
    "muted",
  ),
} satisfies Record<OwnershipState, StatusDefinition>;

export const VALUATION_STATUS = {
  methodology_in_development: createPendingLifecycleStatus(
    "Methodology in Development",
    "A valuation methodology has not been finalised.",
    "informative",
  ),
  inputs_pending: createPendingLifecycleStatus(
    "Inputs Pending",
    "Approved valuation inputs are unavailable.",
  ),
  under_review: createPendingLifecycleStatus(
    "Under Review",
    "Valuation evidence is under review.",
    "informative",
  ),
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The valuation record and methodology are approved for display.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: createPendingLifecycleStatus(
    "Not Published",
    "No valuation is publicly available.",
    "muted",
  ),
  stale: createPendingLifecycleStatus(
    "Stale",
    "The valuation record is outside its permitted currency window.",
    "critical",
  ),
  suspended: createPendingLifecycleStatus(
    "Suspended",
    "Reliance on this valuation record is suspended.",
    "critical",
  ),
  archived: createPendingLifecycleStatus(
    "Archived",
    "Historical valuation record; not current.",
    "muted",
  ),
} satisfies Record<ValuationState, StatusDefinition>;

export const INSURANCE_STATUS = {
  not_arranged: createPendingLifecycleStatus(
    "Not Arranged",
    "No insurance arrangement is represented.",
    "muted",
  ),
  requirements_in_development: createPendingLifecycleStatus(
    "Requirements in Development",
    "Insurance requirements have not been finalised.",
    "informative",
  ),
  documentation_pending: createPendingLifecycleStatus(
    "Documentation Pending",
    "Insurance documentation is not approved.",
  ),
  pending_confirmation: createPendingLifecycleStatus(
    "Pending Confirmation",
    "Coverage has not been confirmed for publication.",
  ),
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The cited insurance record is approved for display.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: createPendingLifecycleStatus(
    "Not Published",
    "No insurance record is publicly available.",
    "muted",
  ),
  suspended: createPendingLifecycleStatus(
    "Suspended",
    "Reliance on this insurance record is suspended.",
    "critical",
  ),
  archived: createPendingLifecycleStatus(
    "Archived",
    "Historical insurance record; not current.",
    "muted",
  ),
} satisfies Record<InsuranceState, StatusDefinition>;

export const RESERVE_STATUS = {
  not_yet_active: createPendingLifecycleStatus(
    "Not Yet Active",
    "Reserve reporting is not active.",
    "muted",
  ),
  awaiting_approved_inventory: createPendingLifecycleStatus(
    "Awaiting Approved Inventory",
    "No approved physical inventory is available for reconciliation.",
  ),
  pending_reconciliation: createPendingLifecycleStatus(
    "Pending Reconciliation",
    "Reserve inputs have not completed reconciliation.",
    "informative",
  ),
  exception_review: createPendingLifecycleStatus(
    "Exception Review",
    "One or more reconciliation exceptions require review.",
    "critical",
  ),
  approved_for_publication: {
    label: "Approved for Publication",
    description: "The reserve snapshot and supporting sources are approved for display.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: createPendingLifecycleStatus(
    "Not Published",
    "No reserve snapshot is publicly available.",
    "muted",
  ),
  suspended: createPendingLifecycleStatus(
    "Suspended",
    "Reliance on reserve reporting is suspended.",
    "critical",
  ),
  archived: createPendingLifecycleStatus(
    "Archived",
    "Historical reserve snapshot; not current.",
    "muted",
  ),
} satisfies Record<ReserveState, StatusDefinition>;

export const RESERVE_METRIC_STATUS = {
  pending_data: createPendingLifecycleStatus(
    "Pending Data",
    "No approved metric value is available.",
  ),
  awaiting_approved_inventory: createPendingLifecycleStatus(
    "Awaiting Approved Inventory",
    "Metric remains empty until inventory is approved.",
  ),
  not_yet_active: createPendingLifecycleStatus(
    "Not Yet Active",
    "Metric is not active.",
    "muted",
  ),
  not_applicable: createPendingLifecycleStatus(
    "Not Applicable",
    "Metric does not apply in the current state.",
    "muted",
  ),
  approved_for_publication: {
    label: "Approved for Publication",
    description: "Metric and supporting sources are approved for display.",
    tone: "positive",
    allowsPublicClaim: true,
  },
} satisfies Record<ReserveMetricState, StatusDefinition>;

export const TOKENIZATION_STATUS = {
  proposed: createPendingLifecycleStatus(
    "Proposed",
    "Tokenization concept is subject to final structure and approval.",
    "neutral",
  ),
  architecture_in_development: createPendingLifecycleStatus(
    "Architecture in Development",
    "Technical and control architecture is being developed.",
    "informative",
  ),
  not_yet_active: createPendingLifecycleStatus(
    "Not Yet Active",
    "No token program is active.",
    "muted",
  ),
  pending_final_approval: createPendingLifecycleStatus(
    "Pending Final Approval",
    "The program has not received final legal and operational approval.",
  ),
  approved_for_publication: {
    label: "Approved for Publication",
    description: "Program information is approved for display; this is not an offer.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  not_published: createPendingLifecycleStatus(
    "Not Published",
    "No token program information is public.",
    "muted",
  ),
  suspended: createPendingLifecycleStatus(
    "Suspended",
    "Tokenization activity is suspended.",
    "critical",
  ),
  archived: createPendingLifecycleStatus(
    "Archived",
    "Historical token program record.",
    "muted",
  ),
} satisfies Record<TokenizationState, StatusDefinition>;

export const REDEMPTION_STATUS = {
  not_yet_active: createPendingLifecycleStatus(
    "Not Yet Active",
    "Physical redemption is not available.",
    "muted",
  ),
  framework_in_development: createPendingLifecycleStatus(
    "Framework in Development",
    "A future redemption workflow is being designed.",
    "informative",
  ),
  eligibility_review: createPendingLifecycleStatus(
    "Eligibility Review",
    "Eligibility would require review under an approved future program.",
  ),
  request_received: createPendingLifecycleStatus(
    "Request Received",
    "A request record has been received for processing.",
    "informative",
  ),
  compliance_review: createPendingLifecycleStatus(
    "Compliance Review",
    "Required compliance checks remain in progress.",
  ),
  settlement_pending: createPendingLifecycleStatus(
    "Settlement Pending",
    "Settlement conditions are incomplete.",
  ),
  custody_release_pending: createPendingLifecycleStatus(
    "Custody Release Pending",
    "Release conditions remain incomplete.",
  ),
  logistics_pending: createPendingLifecycleStatus(
    "Logistics Pending",
    "Delivery arrangements remain incomplete.",
  ),
  completed: {
    label: "Completed",
    description: "Workflow completed under its approved operating record.",
    tone: "positive",
    allowsPublicClaim: true,
  },
  rejected: createPendingLifecycleStatus(
    "Rejected",
    "Request did not meet applicable requirements.",
    "critical",
  ),
  cancelled: createPendingLifecycleStatus(
    "Cancelled",
    "Request was cancelled.",
    "muted",
  ),
  suspended: createPendingLifecycleStatus(
    "Suspended",
    "Processing is suspended.",
    "critical",
  ),
  archived: createPendingLifecycleStatus(
    "Archived",
    "Historical request record.",
    "muted",
  ),
} satisfies Record<RedemptionState, StatusDefinition>;

export const STATUS_CATALOG = {
  content: CONTENT_STATUS,
  evidence: EVIDENCE_STATUS,
  development: DEVELOPMENT_STATUS,
  publication: PUBLICATION_STATUS,
  approval: APPROVAL_STATUS,
  operational: OPERATIONAL_STATUS,
  technicalField: TECHNICAL_FIELD_STATUS,
  verification: VERIFICATION_STATUS,
  custody: CUSTODY_STATUS,
  ownership: OWNERSHIP_STATUS,
  valuation: VALUATION_STATUS,
  insurance: INSURANCE_STATUS,
  reserve: RESERVE_STATUS,
  reserveMetric: RESERVE_METRIC_STATUS,
  tokenization: TOKENIZATION_STATUS,
  redemption: REDEMPTION_STATUS,
} as const;

/**
 * Central claim gate for public consumers. Editorial publication alone is
 * insufficient: the evidence and its approval must be linked, and the record
 * must not be demo data. Domain-specific consumers must additionally validate
 * the cited source records before presenting an affirmative claim.
 */
export function canPresentApprovedEvidence(
  record: Pick<
    GovernedRecord,
    | "contentState"
    | "evidenceState"
    | "publicationState"
    | "isIllustrative"
    | "approvalId"
  >,
): boolean {
  return (
    record.contentState === "published" &&
    record.publicationState === "published" &&
    record.evidenceState === "approved_for_publication" &&
    record.approvalId !== null &&
    !record.isIllustrative
  );
}
