import { createHash, randomUUID } from "node:crypto";

import { CANONICAL_IDS, PROGRAM_NAMES } from "../data/canonical";
import { auditEventSchema } from "../domain/schemas";
import type {
  AuditAction,
  AuditEvent,
  ContentState,
  UserRoleKey,
} from "../domain/types";
import type {
  AdminWorkflowAction,
  AdminWorkflowState,
} from "../workflow/admin-types";
import type { AdminWorkflowActionInput } from "../workflow/admin-schema";

import {
  appendDemoRecord,
  getDemoDataLocation,
  readDemoRecords,
} from "./demo-persistence";

const RECORD_TYPE = "AssetRegistryRecord";
const INITIAL_RECORD_ID = "registry-demo-cu-admin-001";

const workflowQueueKey = Symbol.for(
  "reservechain.preview.admin-workflow-queue",
);

type GlobalWithWorkflowQueue = typeof globalThis & {
  [workflowQueueKey]?: Promise<void>;
};

type EventDraft = Omit<AuditEvent, "eventHash">;

export class WorkflowTransitionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WorkflowTransitionError";
  }
}

export class WorkflowIntegrityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WorkflowIntegrityError";
  }
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(canonicalize);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, canonicalize(item)]),
    );
  }

  return value;
}

export function computeAuditEventHash(
  event: Omit<AuditEvent, "eventHash"> | AuditEvent,
): string {
  const hashable = Object.fromEntries(
    Object.entries(event).filter(([key]) => key !== "eventHash"),
  );
  return createHash("sha256")
    .update(JSON.stringify(canonicalize(hashable)))
    .digest("hex");
}

export function verifyAuditChain(events: readonly AuditEvent[]): boolean {
  return events.every((event, index) => {
    const previous = index > 0 ? events[index - 1] : null;
    return (
      event.sequence === index + 1 &&
      event.previousEventId === (previous?.id ?? null) &&
      event.previousHash === (previous?.eventHash ?? null) &&
      event.eventHash === computeAuditEventHash(event)
    );
  });
}

function queue(): Promise<void> {
  const globalQueue = globalThis as GlobalWithWorkflowQueue;
  return globalQueue[workflowQueueKey] ?? Promise.resolve();
}

function withinWorkflowLock<T>(operation: () => Promise<T>): Promise<T> {
  const globalQueue = globalThis as GlobalWithWorkflowQueue;
  const result = queue().then(operation);
  globalQueue[workflowQueueKey] = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

function eventWorkflowId(event: AuditEvent): string | null {
  const value = event.metadata.workflowId;
  return typeof value === "string" ? value : null;
}

function activeWorkflowEvents(events: readonly AuditEvent[]): AuditEvent[] {
  const latestWorkflowId = [...events]
    .reverse()
    .map(eventWorkflowId)
    .find((workflowId): workflowId is string => Boolean(workflowId));

  return latestWorkflowId
    ? events.filter((event) => eventWorkflowId(event) === latestWorkflowId)
    : [];
}

function availableActions(
  state: ContentState,
  hasDocument: boolean,
): AdminWorkflowAction[] {
  const actions: AdminWorkflowAction[] = ["restart"];

  if (state === "draft" && !hasDocument) {
    actions.unshift("attach_document");
  }

  if (state === "draft" && hasDocument) {
    actions.unshift("submit_review");
  }

  if (state === "under_review") {
    actions.unshift("approve");
  }

  if (state === "approved") {
    actions.unshift("publish");
  }

  return actions;
}

function reduceWorkflow(
  allEvents: readonly AuditEvent[],
): AdminWorkflowState {
  if (!verifyAuditChain(allEvents)) {
    throw new WorkflowIntegrityError(
      "The preview audit chain failed its integrity check.",
    );
  }

  const events = activeWorkflowEvents(allEvents);
  const first = events[0];
  const last = events.at(-1);

  if (!first || !last) {
    throw new WorkflowIntegrityError(
      "The preview workflow has no active event cycle.",
    );
  }

  let contentState: ContentState = "draft";
  let document: AdminWorkflowState["document"] = null;

  for (const event of events) {
    if (event.action === "created") {
      contentState = "draft";
      document = null;
    } else if (event.action === "document_attached") {
      const title = event.metadata.documentTitle;
      const documentId = event.metadata.documentId;
      document = {
        id:
          typeof documentId === "string"
            ? documentId
            : "document-demo-cu-admin-placeholder",
        title:
          typeof title === "string"
            ? title
            : "Illustrative evidence placeholder",
        availability: "pending_upload",
        classification: "internal",
        illustrative: true,
      };
    } else if (event.action === "submitted_for_review") {
      contentState = "under_review";
    } else if (event.action === "approved") {
      contentState = "approved";
    } else if (event.action === "published") {
      contentState = "published";
    }
  }

  return {
    workflowId: eventWorkflowId(first) ?? "workflow-unavailable",
    recordId: first.recordId,
    publicAssetId: CANONICAL_IDS.asset.copper,
    publicPassportId: CANONICAL_IDS.passport.copper,
    programId: CANONICAL_IDS.program.copper,
    programName: PROGRAM_NAMES.copper,
    recordVersion: last.recordVersion,
    contentState,
    evidenceState: "illustrative",
    publicationState:
      contentState === "published" ? "published" : "not_published",
    isIllustrative: true,
    document,
    availableActions: availableActions(contentState, Boolean(document)),
    events,
    integrityVerified: true,
    persistence: getDemoDataLocation().persistence,
    updatedAt: last.occurredAt,
  };
}

function newEvent(
  existing: readonly AuditEvent[],
  input: {
    workflowId: string;
    recordId: string;
    recordVersion: number;
    action: AuditAction;
    actorRole: UserRoleKey;
    summary: string;
    changedFields: readonly string[];
    metadata: AuditEvent["metadata"];
  },
): AuditEvent {
  const previous = existing.at(-1) ?? null;
  const eventId = `audit-admin-${randomUUID()}`;
  const draft: EventDraft = {
    id: eventId,
    sequence: existing.length + 1,
    occurredAt: new Date().toISOString(),
    actorUserId: null,
    actorRole: input.actorRole,
    action: input.action,
    recordType: RECORD_TYPE,
    recordId: input.recordId,
    recordVersion: input.recordVersion,
    summary: input.summary,
    changedFields: input.changedFields,
    previousEventId: previous?.id ?? null,
    previousHash: previous?.eventHash ?? null,
    appendOnly: true,
    integrityMode: "hash_chained",
    metadata: {
      ...input.metadata,
      workflowId: input.workflowId,
      illustrative: true,
    },
  };

  return {
    ...draft,
    eventHash: computeAuditEventHash(draft),
  };
}

async function readValidatedEvents(): Promise<AuditEvent[]> {
  const records = await readDemoRecords<unknown>("adminWorkflow");
  const parsed = records.map((record) => auditEventSchema.safeParse(record));

  if (parsed.some((result) => !result.success)) {
    throw new WorkflowIntegrityError(
      "The preview audit event file contains an invalid record.",
    );
  }

  return parsed.map((result) => {
    if (!result.success) {
      throw new WorkflowIntegrityError("Invalid workflow event.");
    }
    return result.data;
  });
}

async function appendEvent(event: AuditEvent): Promise<void> {
  await appendDemoRecord("adminWorkflow", event);
}

async function ensureWorkflowUnlocked(): Promise<AuditEvent[]> {
  const existing = await readValidatedEvents();

  if (existing.length > 0) {
    return existing;
  }

  const workflowId = `workflow-${randomUUID()}`;
  const created = newEvent(existing, {
    workflowId,
    recordId: INITIAL_RECORD_ID,
    recordVersion: 1,
    action: "created",
    actorRole: "asset_operator",
    summary: "Illustrative Copper Powder batch created in Draft.",
    changedFields: ["contentState"],
    metadata: {
      from: null,
      to: "draft",
      scope: "demo_publication",
    },
  });
  await appendEvent(created);
  return [created];
}

export async function getAdminWorkflow(): Promise<AdminWorkflowState> {
  return withinWorkflowLock(async () =>
    reduceWorkflow(await ensureWorkflowUnlocked()),
  );
}

function assertActionAllowed(
  state: AdminWorkflowState,
  action: AdminWorkflowAction,
): void {
  if (!state.availableActions.includes(action)) {
    throw new WorkflowTransitionError(
      `The ${action.replaceAll("_", " ")} action is not available while the record is ${state.contentState.replaceAll("_", " ")}.`,
    );
  }
}

export async function applyAdminWorkflowAction(
  input: AdminWorkflowActionInput,
): Promise<AdminWorkflowState> {
  return withinWorkflowLock(async () => {
    const existing = await ensureWorkflowUnlocked();
    const current = reduceWorkflow(existing);
    assertActionAllowed(current, input.action);

    if (input.action === "restart") {
      const workflowId = `workflow-${randomUUID()}`;
      const created = newEvent(existing, {
        workflowId,
        recordId: `registry-demo-cu-admin-${randomUUID().slice(0, 8)}`,
        recordVersion: 1,
        action: "created",
        actorRole: "asset_operator",
        summary:
          "A new isolated illustrative Copper Powder workflow cycle was created in Draft.",
        changedFields: ["contentState"],
        metadata: {
          from: current.contentState,
          to: "draft",
          scope: "demo_publication",
          previousWorkflowId: current.workflowId,
        },
      });
      await appendEvent(created);
      return reduceWorkflow([...existing, created]);
    }

    const eventBase = {
      workflowId: current.workflowId,
      recordId: current.recordId,
      recordVersion: current.recordVersion + 1,
    };

    let event: AuditEvent;

    if (input.action === "attach_document") {
      event = newEvent(existing, {
        ...eventBase,
        action: "document_attached",
        actorRole: "asset_operator",
        summary:
          "Illustrative document placeholder attached; no evidence claim was approved.",
        changedFields: ["documentIds"],
        metadata: {
          documentId: `document-demo-${randomUUID()}`,
          documentTitle:
            input.documentTitle ?? "Illustrative evidence placeholder",
          availability: "pending_upload",
          productionUpload: false,
        },
      });
    } else if (input.action === "submit_review") {
      event = newEvent(existing, {
        ...eventBase,
        action: "submitted_for_review",
        actorRole: "asset_operator",
        summary:
          "Illustrative record submitted for demo-publication review.",
        changedFields: ["contentState"],
        metadata: {
          from: "draft",
          to: "under_review",
          scope: "demo_publication",
          note: input.note ?? null,
        },
      });
    } else if (input.action === "approve") {
      event = newEvent(existing, {
        ...eventBase,
        action: "approved",
        actorRole: "reviewer",
        summary:
          "Record approved for illustrative publication only; underlying asset evidence remains pending.",
        changedFields: ["contentState", "approvalId"],
        metadata: {
          from: "under_review",
          to: "approved",
          scope: "demo_publication",
          evidenceState: "illustrative",
          note: input.note ?? null,
        },
      });
    } else {
      event = newEvent(existing, {
        ...eventBase,
        action: "published",
        actorRole: "reviewer",
        summary:
          "Illustrative publication gate completed; canonical registry and passport previews are available.",
        changedFields: ["contentState", "publicationState"],
        metadata: {
          from: "approved",
          to: "published",
          scope: "demo_publication",
          evidenceState: "illustrative",
          publicAssetId: CANONICAL_IDS.asset.copper,
          publicPassportId: CANONICAL_IDS.passport.copper,
          note: input.note ?? null,
        },
      });
    }

    await appendEvent(event);
    return reduceWorkflow([...existing, event]);
  });
}
