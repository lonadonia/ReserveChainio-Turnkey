import type {
  AuditEvent,
  ContentState,
  EvidenceState,
  PublicationState,
} from "../domain/types";

export type AdminWorkflowAction =
  | "attach_document"
  | "submit_review"
  | "approve"
  | "publish"
  | "restart";

export type AdminWorkflowDocument = {
  id: string;
  title: string;
  availability: "pending_upload";
  classification: "internal";
  illustrative: true;
};

export type AdminWorkflowState = {
  workflowId: string;
  recordId: string;
  publicAssetId: string;
  publicPassportId: string;
  programId: string;
  programName: string;
  recordVersion: number;
  contentState: ContentState;
  evidenceState: EvidenceState;
  publicationState: PublicationState;
  isIllustrative: true;
  document: AdminWorkflowDocument | null;
  availableActions: readonly AdminWorkflowAction[];
  events: readonly AuditEvent[];
  /**
   * Complete hash-chained history carried between requests when preview
   * hosting exposes only a request-scoped filesystem.
   */
  auditHistory: readonly AuditEvent[];
  chainConsistent: boolean;
  persistence: "local" | "ephemeral";
  updatedAt: string;
};

export type AdminWorkflowApiResponse =
  | {
      ok: true;
      workflow: AdminWorkflowState;
      message?: string;
    }
  | {
      ok: false;
      message: string;
      fieldErrors?: Readonly<Record<string, readonly string[]>>;
    };
