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

/**
 * A carried history is only a transport mechanism for this explicitly
 * illustrative preview. Replaying it must reproduce the same strict workflow
 * that the server itself emits; publication never upgrades evidence.
 */
export function validateCarriedAuditHistory(
  events: readonly AuditEvent[],
): true {
  if (events.length === 0 || !verifyAuditChain(events)) {
    throw new WorkflowIntegrityError(
      "The carried preview audit chain failed its integrity check.",
    );
  }

  const eventIds = new Set<string>();
  const workflowIds = new Set<string>();
  let workflowId: string | null = null;
  let recordId: string | null = null;
  let recordVersion = 0;
  let state: ContentState | null = null;
  let hasDocument = false;

  for (const event of events) {
    const nextWorkflowId = eventWorkflowId(event);

    if (
      eventIds.has(event.id) ||
      !event.id.startsWith("audit-admin-") ||
      event.recordType !== RECORD_TYPE ||
      event.actorUserId !== null ||
      event.integrityMode !== "hash_chained" ||
      event.metadata.illustrative !== true ||
      !nextWorkflowId?.startsWith("workflow-") ||
      !event.recordId.startsWith("registry-demo-cu-admin-")
    ) {
      throw new WorkflowIntegrityError(
        "The carried preview history contains an invalid event identity.",
      );
    }
    eventIds.add(event.id);

    if (
      event.metadata.evidenceState !== undefined &&
      event.metadata.evidenceState !== "illustrative"
    ) {
      throw new WorkflowIntegrityError(
        "The carried preview history attempted to upgrade illustrative evidence.",
      );
    }

    if (event.action === "created") {
      if (
        event.actorRole !== "asset_operator" ||
        event.recordVersion !== 1 ||
        workflowIds.has(nextWorkflowId) ||
        event.metadata.scope !== "demo_publication" ||
        event.metadata.to !== "draft" ||
        (workflowId === null
          ? event.metadata.from !== null
          : event.metadata.previousWorkflowId !== workflowId)
      ) {
        throw new WorkflowIntegrityError(
          "The carried preview history contains an invalid workflow genesis event.",
        );
      }

      workflowIds.add(nextWorkflowId);
      workflowId = nextWorkflowId;
      recordId = event.recordId;
      recordVersion = 1;
      state = "draft";
      hasDocument = false;
      continue;
    }

    if (
      !workflowId ||
      !recordId ||
      nextWorkflowId !== workflowId ||
      event.recordId !== recordId ||
      event.recordVersion !== recordVersion + 1
    ) {
      throw new WorkflowIntegrityError(
        "The carried preview history contains a broken record-version sequence.",
      );
    }

    if (
      event.action === "document_attached" &&
      state === "draft" &&
      !hasDocument &&
      event.actorRole === "asset_operator" &&
      typeof event.metadata.documentId === "string" &&
      typeof event.metadata.documentTitle === "string" &&
      event.metadata.availability === "pending_upload" &&
      event.metadata.productionUpload === false
    ) {
      hasDocument = true;
    } else if (
      event.action === "submitted_for_review" &&
      state === "draft" &&
      hasDocument &&
      event.actorRole === "asset_operator" &&
      event.metadata.from === "draft" &&
      event.metadata.to === "under_review" &&
      event.metadata.scope === "demo_publication"
    ) {
      state = "under_review";
    } else if (
      event.action === "approved" &&
      state === "under_review" &&
      event.actorRole === "reviewer" &&
      event.metadata.from === "under_review" &&
      event.metadata.to === "approved" &&
      event.metadata.scope === "demo_publication" &&
      event.metadata.evidenceState === "illustrative"
    ) {
      state = "approved";
    } else if (
      event.action === "published" &&
      state === "approved" &&
      event.actorRole === "reviewer" &&
      event.metadata.from === "approved" &&
      event.metadata.to === "published" &&
      event.metadata.scope === "demo_publication" &&
      event.metadata.evidenceState === "illustrative" &&
      event.metadata.publicAssetId === CANONICAL_IDS.asset.copper &&
      event.metadata.publicPassportId === CANONICAL_IDS.passport.copper
    ) {
      state = "published";
    } else {
      throw new WorkflowIntegrityError(
        "The carried preview history contains an invalid state transition.",
      );
    }

    recordVersion = event.recordVersion;
  }

  return true;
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
  validateCarriedAuditHistory(allEvents);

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
    auditHistory: allEvents,
    chainConsistent: true,
    persistence: getDemoDataLocation().persistence,
    updatedAt: last.occurredAt,
  };
}

type SelectedHistory = {
  events: AuditEvent[];
  appendToLocalStore: boolean;
};

function historiesMatch(
  left: readonly AuditEvent[],
  right: readonly AuditEvent[],
): boolean {
  return (
    left.length === right.length &&
    left.every((event, index) => event.eventHash === right[index]?.eventHash)
  );
}

function isHistoryPrefix(
  prefix: readonly AuditEvent[],
  complete: readonly AuditEvent[],
): boolean {
  return (
    prefix.length <= complete.length &&
    prefix.every(
      (event, index) => event.eventHash === complete[index]?.eventHash,
    )
  );
}

function selectEventHistory(
  stored: AuditEvent[],
  carried: readonly AuditEvent[] | undefined,
): SelectedHistory {
  if (!carried) {
    return { events: stored, appendToLocalStore: true };
  }

  validateCarriedAuditHistory(carried);

  if (historiesMatch(stored, carried)) {
    return { events: [...carried], appendToLocalStore: true };
  }

  // A stale browser must advance from the authoritative local history.
  if (isHistoryPrefix(carried, stored)) {
    return { events: stored, appendToLocalStore: true };
  }

  const isEphemeral =
    getDemoDataLocation().persistence === "ephemeral";

  /*
   * Only an explicitly ephemeral adapter may continue from a carried-ahead
   * chain. A durable adapter must reject divergence rather than silently stop
   * persisting or accept a client history as authoritative.
   */
  if (isEphemeral && isHistoryPrefix(stored, carried)) {
    return { events: [...carried], appendToLocalStore: false };
  }

  /*
   * Cloudflare Workers and similar previews may expose a fresh request-scoped
   * filesystem. It bootstraps a different one-event genesis on each request.
   * A fully validated carried chain is therefore authoritative for the demo,
   * and the unrelated bootstrap file is left untouched.
   */
  if (
    isEphemeral &&
    stored.length === 1 &&
    stored[0]?.action === "created" &&
    stored[0].recordVersion === 1
  ) {
    return { events: [...carried], appendToLocalStore: false };
  }

  throw new WorkflowIntegrityError(
    "The browser and local preview audit histories have diverged.",
  );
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
    const stored = await ensureWorkflowUnlocked();
    const selected = selectEventHistory(stored, input.priorEvents);
    const existing = selected.events;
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
      if (selected.appendToLocalStore) {
        await appendEvent(created);
      }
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

    if (selected.appendToLocalStore) {
      await appendEvent(event);
    }
    return reduceWorkflow([...existing, event]);
  });
}
