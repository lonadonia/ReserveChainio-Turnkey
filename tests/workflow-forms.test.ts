import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { MANDATORY_PRELAUNCH_NOTICE_VERSION } from "../lib/config/legal";
import {
  applyAdminWorkflowAction,
  computeAuditEventHash,
  getAdminWorkflow,
  verifyAuditChain,
  WorkflowIntegrityError,
  WorkflowTransitionError,
} from "../lib/server/admin-workflow";
import {
  readDemoRecords,
  replaceDemoRecordsForTest,
} from "../lib/server/demo-persistence";
import {
  clearRateLimitsForTest,
  consumeRateLimit,
} from "../lib/server/rate-limit";
import {
  persistContactSubmission,
  persistWaitlistSubmission,
} from "../lib/server/submissions";
import type { AuditEvent } from "../lib/domain/types";

let temporaryDataDirectory: string;

beforeAll(async () => {
  temporaryDataDirectory = await mkdtemp(
    join(tmpdir(), "reservechain-preview-tests-"),
  );
  process.env.DEMO_DATA_PATH = temporaryDataDirectory;
  await replaceDemoRecordsForTest("adminWorkflow", []);
  clearRateLimitsForTest();
});

afterAll(async () => {
  delete process.env.DEMO_DATA_PATH;
  await rm(temporaryDataDirectory, { recursive: true, force: true });
});

describe("preview form persistence", () => {
  it("persists a validated registration with the acknowledged notice version", async () => {
    const entry = await persistWaitlistSubmission({
      firstName: "Ada",
      lastName: "Example",
      email: "ADA@EXAMPLE.CH",
      countryCode: "CH",
      participantType: "institution",
      entityType: "company",
      companyName: "Example Institution",
      interestAreas: ["copper_powder", "enterprise_services"],
      intendedUse: "Reviewing the proposed evidence infrastructure.",
      consent: true,
      prelaunchAcknowledgement: true,
      locale: "en",
      website: "",
    });
    const records = await readDemoRecords<typeof entry>("waitlist");

    expect(entry.id).toMatch(/^waitlist-/);
    expect(records).toHaveLength(1);
    expect(records[0].email).toBe("ada@example.ch");
    expect(records[0].acknowledgedLegalNoticeVersion).toBe(
      MANDATORY_PRELAUNCH_NOTICE_VERSION,
    );
    expect(records[0].status).toBe("received");
  });

  it("persists a contact enquiry without assigning a production user", async () => {
    const enquiry = await persistContactSubmission({
      firstName: "Lina",
      lastName: "Example",
      email: "lina@example.ch",
      companyName: undefined,
      countryCode: "CH",
      topic: "asset_onboarding",
      message:
        "Please provide information about the proposed asset onboarding evidence workflow.",
      consent: true,
      locale: "en",
      website: "",
    });
    const records =
      await readDemoRecords<typeof enquiry>("contact");

    expect(enquiry.id).toMatch(/^enquiry-/);
    expect(records).toHaveLength(1);
    expect(records[0].assignedToUserId).toBeNull();
    expect(records[0].status).toBe("received");
  });
});

describe("in-memory request throttling", () => {
  it("allows requests within the window and blocks excess requests", () => {
    const first = consumeRateLimit("test-key", {
      limit: 2,
      windowMs: 1_000,
      now: 1_000,
    });
    const second = consumeRateLimit("test-key", {
      limit: 2,
      windowMs: 1_000,
      now: 1_100,
    });
    const third = consumeRateLimit("test-key", {
      limit: 2,
      windowMs: 1_000,
      now: 1_200,
    });

    expect(first.allowed).toBe(true);
    expect(second.allowed).toBe(true);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
  });
});

describe("hash-chained CMS vertical slice", () => {
  it("enforces the ordered Draft-to-publication workflow", async () => {
    const draft = await getAdminWorkflow();
    expect(draft.contentState).toBe("draft");
    expect(draft.evidenceState).toBe("illustrative");

    await expect(
      applyAdminWorkflowAction({ action: "publish" }),
    ).rejects.toBeInstanceOf(WorkflowTransitionError);

    const withDocument = await applyAdminWorkflowAction({
      action: "attach_document",
      documentTitle: "Illustrative evidence checklist",
    });
    expect(withDocument.contentState).toBe("draft");
    expect(withDocument.document?.availability).toBe("pending_upload");

    const review = await applyAdminWorkflowAction({
      action: "submit_review",
    });
    expect(review.contentState).toBe("under_review");

    const approved = await applyAdminWorkflowAction({ action: "approve" });
    expect(approved.contentState).toBe("approved");
    expect(approved.evidenceState).toBe("illustrative");

    const published = await applyAdminWorkflowAction({
      action: "publish",
    });
    expect(published.contentState).toBe("published");
    expect(published.publicationState).toBe("published");
    expect(published.evidenceState).toBe("illustrative");
    expect(published.availableActions).toEqual(["restart"]);

    const allEvents =
      await readDemoRecords<AuditEvent>("adminWorkflow");
    expect(verifyAuditChain(allEvents)).toBe(true);
    expect(allEvents).toHaveLength(5);
    expect(allEvents.every((event) => event.appendOnly)).toBe(true);
    expect(
      allEvents.every((event) => event.integrityMode === "hash_chained"),
    ).toBe(true);
  });

  it("starts a new cycle without deleting the previous audit history", async () => {
    const previous = await readDemoRecords<AuditEvent>("adminWorkflow");
    const restarted = await applyAdminWorkflowAction({ action: "restart" });
    const completeHistory =
      await readDemoRecords<AuditEvent>("adminWorkflow");

    expect(restarted.contentState).toBe("draft");
    expect(restarted.events).toHaveLength(1);
    expect(completeHistory).toHaveLength(previous.length + 1);
    expect(verifyAuditChain(completeHistory)).toBe(true);
  });
});

describe("durable preview history authority", () => {
  it("rejects a client-carried history that is ahead of local storage", async () => {
    await replaceDemoRecordsForTest("adminWorkflow", []);
    const draft = await getAdminWorkflow();
    const attached = await applyAdminWorkflowAction({
      action: "attach_document",
      documentTitle: "Illustrative durable-store evidence checklist",
      priorEvents: [...draft.auditHistory],
    });
    const genesis = draft.auditHistory[0];

    if (!genesis) {
      throw new Error("Expected a workflow genesis event.");
    }

    await replaceDemoRecordsForTest("adminWorkflow", [genesis]);

    await expect(
      applyAdminWorkflowAction({
        action: "submit_review",
        priorEvents: [...attached.auditHistory],
      }),
    ).rejects.toBeInstanceOf(WorkflowIntegrityError);
  });
});

describe("request-scoped hosted workflow carry", () => {
  beforeAll(() => {
    process.env.DEMO_PERSISTENCE_MODE = "ephemeral";
  });

  afterAll(() => {
    delete process.env.DEMO_PERSISTENCE_MODE;
  });

  it("completes the full workflow when local storage resets between requests", async () => {
    await replaceDemoRecordsForTest("adminWorkflow", []);
    const initial = await getAdminWorkflow();

    await replaceDemoRecordsForTest("adminWorkflow", []);
    const restarted = await applyAdminWorkflowAction({
      action: "restart",
      priorEvents: [...initial.auditHistory],
    });
    expect(restarted.contentState).toBe("draft");
    expect(restarted.recordVersion).toBe(1);
    expect(restarted.events).toHaveLength(1);

    await replaceDemoRecordsForTest("adminWorkflow", []);
    const attached = await applyAdminWorkflowAction({
      action: "attach_document",
      documentTitle: "Illustrative carried evidence checklist",
      priorEvents: [...restarted.auditHistory],
    });
    expect(attached.contentState).toBe("draft");
    expect(attached.recordVersion).toBe(2);
    expect(attached.auditHistory).toHaveLength(3);

    await replaceDemoRecordsForTest("adminWorkflow", []);
    const submitted = await applyAdminWorkflowAction({
      action: "submit_review",
      priorEvents: [...attached.auditHistory],
    });
    expect(submitted.contentState).toBe("under_review");

    await replaceDemoRecordsForTest("adminWorkflow", []);
    const approved = await applyAdminWorkflowAction({
      action: "approve",
      priorEvents: [...submitted.auditHistory],
    });
    expect(approved.contentState).toBe("approved");
    expect(approved.evidenceState).toBe("illustrative");

    await replaceDemoRecordsForTest("adminWorkflow", []);
    const published = await applyAdminWorkflowAction({
      action: "publish",
      priorEvents: [...approved.auditHistory],
    });
    expect(published.contentState).toBe("published");
    expect(published.publicationState).toBe("published");
    expect(published.evidenceState).toBe("illustrative");
    expect(published.auditHistory).toHaveLength(6);
    expect(verifyAuditChain(published.auditHistory)).toBe(true);
  });

  it("rejects a carried event whose hashed payload was tampered with", async () => {
    await replaceDemoRecordsForTest("adminWorkflow", []);
    const initial = await getAdminWorkflow();
    const first = initial.auditHistory[0];

    if (!first) {
      throw new Error("Expected a workflow genesis event.");
    }

    const tampered: AuditEvent = {
      ...first,
      summary: "Tampered client-side evidence claim.",
    };

    await expect(
      applyAdminWorkflowAction({
        action: "attach_document",
        documentTitle: "Illustrative evidence checklist",
        priorEvents: [tampered],
      }),
    ).rejects.toBeInstanceOf(WorkflowIntegrityError);
  });

  it("rejects a carried genesis that attempts to upgrade evidence", async () => {
    await replaceDemoRecordsForTest("adminWorkflow", []);
    const initial = await getAdminWorkflow();
    const first = initial.auditHistory[0];

    if (!first) {
      throw new Error("Expected a workflow genesis event.");
    }

    const tamperedDraft = {
      ...first,
      metadata: {
        ...first.metadata,
        evidenceState: "verified",
      },
    };
    const tampered: AuditEvent = {
      ...tamperedDraft,
      eventHash: computeAuditEventHash(tamperedDraft),
    };

    await expect(
      applyAdminWorkflowAction({
        action: "attach_document",
        documentTitle: "Illustrative evidence checklist",
        priorEvents: [tampered],
      }),
    ).rejects.toBeInstanceOf(WorkflowIntegrityError);
  });
});
