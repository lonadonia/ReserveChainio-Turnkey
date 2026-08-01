"use client";

import {
  Check,
  FilePlus2,
  LoaderCircle,
  LockKeyhole,
  RotateCcw,
  Send,
  ShieldCheck,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { StatusBadge } from "@/components/ui/StatusBadge";
import type {
  AdminWorkflowAction,
  AdminWorkflowApiResponse,
  AdminWorkflowState,
} from "@/lib/workflow/admin-types";

type WorkflowStep = {
  key: string;
  label: string;
  detail: string;
  complete: boolean;
  current: boolean;
};

function workflowSteps(workflow: AdminWorkflowState): WorkflowStep[] {
  const submitted = ["under_review", "approved", "published"].includes(
    workflow.contentState,
  );
  const approved = ["approved", "published"].includes(workflow.contentState);
  const published = workflow.contentState === "published";

  return [
    {
      key: "create",
      label: "Create batch",
      detail: "Illustrative Copper Powder record enters Draft.",
      complete: true,
      current: false,
    },
    {
      key: "document",
      label: "Attach document",
      detail: "A placeholder is linked; production upload remains disabled.",
      complete: Boolean(workflow.document),
      current: !workflow.document,
    },
    {
      key: "review",
      label: "Submit review",
      detail: "Asset operator requests demo-publication review.",
      complete: submitted,
      current: Boolean(workflow.document) && !submitted,
    },
    {
      key: "approve",
      label: "Reviewer approval",
      detail: "Approval applies to demo publication, not asset evidence.",
      complete: approved,
      current: workflow.contentState === "under_review",
    },
    {
      key: "publish",
      label: "Publish preview",
      detail: "The canonical illustrative registry and passport can be opened.",
      complete: published,
      current: workflow.contentState === "approved",
    },
  ];
}

function shortHash(value: string | null): string {
  return value ? `${value.slice(0, 12)}…${value.slice(-6)}` : "Genesis";
}

type AdminWorkflowClientProps = {
  initialWorkflow: AdminWorkflowState;
};

export function AdminWorkflowClient({
  initialWorkflow,
}: AdminWorkflowClientProps) {
  const [workflow, setWorkflow] =
    useState<AdminWorkflowState>(initialWorkflow);
  const [documentTitle, setDocumentTitle] = useState(
    "Illustrative Copper Powder evidence checklist",
  );
  const [activeAction, setActiveAction] =
    useState<AdminWorkflowAction | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runAction(action: AdminWorkflowAction): Promise<void> {
    setActiveAction(action);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/admin/workflow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          documentTitle:
            action === "attach_document" ? documentTitle : undefined,
          priorEvents: workflow.auditHistory,
        }),
      });
      const result = (await response.json()) as AdminWorkflowApiResponse;

      if (!result.ok) {
        throw new Error(result.message);
      }

      setWorkflow(result.workflow);
      setMessage(
        action === "restart"
          ? "A new isolated illustrative workflow cycle is ready."
          : "The illustrative workflow state was updated.",
      );
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : "The workflow action could not be completed.",
      );
    } finally {
      setActiveAction(null);
    }
  }

  const steps = workflowSteps(workflow);
  const can = (action: AdminWorkflowAction) =>
    workflow.availableActions.includes(action);

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div className="dashboard__title">
          <LockKeyhole aria-hidden="true" />
          Controlled publication workflow
        </div>
        <StatusBadge status={workflow.contentState} />
      </header>

      <div className="dashboard__body">
        <div className="demo-banner">
          <ShieldCheck aria-hidden="true" />
          <div>
            <strong>Illustrative / Demo Data</strong>
            <p>
              This browser-accessible preview exposes no privileged production
              system. Reviewer roles are simulated, file binaries are not
              uploaded, and approval never changes the evidence state from
              illustrative.
            </p>
          </div>
        </div>

        <div className="grid grid-3" style={{ marginTop: "1rem" }}>
          <section className="dashboard-panel">
            <h3>Canonical identity</h3>
            <dl className="record-list">
              <div>
                <dt>Program</dt>
                <dd>{workflow.programName}</dd>
              </div>
              <div>
                <dt>Workflow record</dt>
                <dd className="mono">{workflow.recordId}</dd>
              </div>
              <div>
                <dt>Public asset ID</dt>
                <dd className="mono">{workflow.publicAssetId}</dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd>{workflow.recordVersion}</dd>
              </div>
            </dl>
          </section>

          <section className="dashboard-panel">
            <h3>Publication controls</h3>
            <div className="status-stack">
              <div className="status-row">
                <span>Content</span>
                <StatusBadge status={workflow.contentState} />
              </div>
              <div className="status-row">
                <span>Evidence</span>
                <StatusBadge status="illustrative" />
              </div>
              <div className="status-row">
                <span>Publication</span>
                <StatusBadge status={workflow.publicationState} />
              </div>
              <div className="status-row">
                <span>Audit continuity</span>
                <StatusBadge
                  status={
                    workflow.chainConsistent ? "completed" : "suspended"
                  }
                  label={
                    workflow.chainConsistent
                      ? "Chain internally consistent"
                      : "Review required"
                  }
                />
              </div>
            </div>
          </section>

          <section className="dashboard-panel">
            <h3>Safety-critical functions</h3>
            <div className="status-stack">
              <div className="status-row">
                <span>Production upload</span>
                <StatusBadge status="inactive" label="Disabled" />
              </div>
              <div className="status-row">
                <span>Token issuance</span>
                <StatusBadge status="inactive" label="Disabled" />
              </div>
              <div className="status-row">
                <span>Reserve values</span>
                <StatusBadge status="inactive" label="Pending data" />
              </div>
              <div className="status-row">
                <span>Redemption execution</span>
                <StatusBadge status="inactive" label="Disabled" />
              </div>
            </div>
          </section>
        </div>

        <section style={{ marginTop: "2rem" }} aria-labelledby="workflow-steps">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Vertical slice</span>
              <h2 id="workflow-steps">Evidence before publication</h2>
            </div>
            <p>
              Complete each gate in order. Every accepted action creates a new
              hash-linked event and preserves the illustrative evidence state.
            </p>
          </div>

          <ol className="grid grid-3">
            {steps.map((step, index) => (
              <li className="card" key={step.key}>
                <span className="eyebrow">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.label}</h3>
                <p>{step.detail}</p>
                <StatusBadge
                  status={
                    step.complete
                      ? "completed"
                      : step.current
                        ? "in_progress"
                        : "planned"
                  }
                  label={
                    step.complete
                      ? "Complete"
                      : step.current
                        ? "Current gate"
                        : "Locked"
                  }
                />
              </li>
            ))}
          </ol>
        </section>

        <section
          className="dashboard-grid"
          style={{ marginTop: "2rem" }}
          aria-labelledby="workflow-action"
        >
          <div className="dashboard-panel">
            <h3 id="workflow-action">Current action</h3>

            {can("attach_document") ? (
              <div className="form">
                <div className="field">
                  <label htmlFor="admin-document-title">
                    Illustrative document title
                  </label>
                  <input
                    className="input"
                    id="admin-document-title"
                    value={documentTitle}
                    maxLength={180}
                    onChange={(event) =>
                      setDocumentTitle(event.currentTarget.value)
                    }
                  />
                  <p className="field__hint">
                    A metadata placeholder is attached. No binary, certificate
                    or evidence file is accepted by this preview.
                  </p>
                </div>
                <button
                  className="button button-primary"
                  type="button"
                  disabled={
                    Boolean(activeAction) || documentTitle.trim().length < 3
                  }
                  onClick={() => runAction("attach_document")}
                >
                  {activeAction === "attach_document" ? (
                    <LoaderCircle aria-hidden="true" />
                  ) : (
                    <FilePlus2 aria-hidden="true" />
                  )}
                  Attach placeholder
                </button>
              </div>
            ) : null}

            {can("submit_review") ? (
              <div className="form">
                <p>
                  The illustrative document metadata is attached. Submit the
                  record to the simulated reviewer.
                </p>
                <button
                  className="button button-primary"
                  type="button"
                  disabled={Boolean(activeAction)}
                  onClick={() => runAction("submit_review")}
                >
                  {activeAction === "submit_review" ? (
                    <LoaderCircle aria-hidden="true" />
                  ) : (
                    <Send aria-hidden="true" />
                  )}
                  Submit for review
                </button>
              </div>
            ) : null}

            {can("approve") ? (
              <div className="form">
                <p>
                  Reviewer approval is constrained to the interface
                  publication of explicitly illustrative data.
                </p>
                <button
                  className="button button-primary"
                  type="button"
                  disabled={Boolean(activeAction)}
                  onClick={() => runAction("approve")}
                >
                  {activeAction === "approve" ? (
                    <LoaderCircle aria-hidden="true" />
                  ) : (
                    <ShieldCheck aria-hidden="true" />
                  )}
                  Approve demo publication
                </button>
              </div>
            ) : null}

            {can("publish") ? (
              <div className="form">
                <p>
                  Publish the demo record structure. Verification, custody,
                  reserves, tokenization and redemption remain pending or
                  inactive.
                </p>
                <button
                  className="button button-primary"
                  type="button"
                  disabled={Boolean(activeAction)}
                  onClick={() => runAction("publish")}
                >
                  {activeAction === "publish" ? (
                    <LoaderCircle aria-hidden="true" />
                  ) : (
                    <Upload aria-hidden="true" />
                  )}
                  Publish illustrative record
                </button>
              </div>
            ) : null}

            {workflow.contentState === "published" ? (
              <div className="form-success">
                <Check aria-hidden="true" />
                <h2>Illustrative publication gate complete</h2>
                <p>
                  Open the canonical public record and passport. Both remain
                  permanently and visibly labelled as demo data.
                </p>
                <div className="hero__actions">
                  <Link
                    className="button button-secondary"
                    href={`/registry/assets/${workflow.publicAssetId}`}
                  >
                    Registry record
                  </Link>
                  <Link
                    className="button button-secondary"
                    href={`/passports/${workflow.publicPassportId}`}
                  >
                    Digital Asset Passport
                  </Link>
                </div>
              </div>
            ) : null}

            <div
              aria-live="polite"
              style={{ marginTop: "1rem" }}
            >
              {message ? <p>{message}</p> : null}
              {error ? (
                <p className="field__error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>

            <button
              className="button button-quiet"
              type="button"
              disabled={Boolean(activeAction)}
              onClick={() => runAction("restart")}
            >
              {activeAction === "restart" ? (
                <LoaderCircle aria-hidden="true" />
              ) : (
                <RotateCcw aria-hidden="true" />
              )}
              Start a new demo cycle
            </button>
          </div>

          <div className="dashboard-panel">
            <h3>Attached document</h3>
            {workflow.document ? (
              <dl className="record-list">
                <div>
                  <dt>Title</dt>
                  <dd>{workflow.document.title}</dd>
                </div>
                <div>
                  <dt>Document ID</dt>
                  <dd className="mono">{workflow.document.id}</dd>
                </div>
                <div>
                  <dt>Availability</dt>
                  <dd>Placeholder only — production upload disabled</dd>
                </div>
                <div>
                  <dt>Classification</dt>
                  <dd>Internal illustrative metadata</dd>
                </div>
              </dl>
            ) : (
              <div className="no-data" style={{ minHeight: "14rem" }}>
                <div className="no-data__inner">
                  <FilePlus2 aria-hidden="true" />
                  <h3>No document attached</h3>
                  <p>
                    Add an illustrative placeholder to unlock the review
                    transition.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section style={{ marginTop: "2.5rem" }} aria-labelledby="audit-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Structurally linked history</span>
              <h2 id="audit-title">Append-only audit log</h2>
            </div>
            <p>
              Normal controls cannot edit or remove events. Each event hash
              covers its complete payload and the preceding event hash.
              Production immutability and external anchoring remain separate
              deployment dependencies.
            </p>
          </div>

          <div
            className="data-table-wrap"
            role="region"
            aria-label="Append-only workflow event history"
            tabIndex={0}
          >
            <table className="data-table">
              <caption className="sr-only">
                Append-only workflow events with sequence, actor and hash
                relationships
              </caption>
              <thead>
                <tr>
                  <th>Sequence</th>
                  <th>Action</th>
                  <th>Actor role</th>
                  <th>Version</th>
                  <th>Event hash</th>
                  <th>Previous hash</th>
                </tr>
              </thead>
              <tbody>
                {workflow.events.map((event) => (
                  <tr key={event.id}>
                    <td>{event.sequence}</td>
                    <td>
                      <strong>{event.action.replaceAll("_", " ")}</strong>
                      <br />
                      <span className="field__hint">{event.summary}</span>
                    </td>
                    <td>{event.actorRole.replaceAll("_", " ")}</td>
                    <td>{event.recordVersion}</td>
                    <td className="mono">{shortHash(event.eventHash)}</td>
                    <td className="mono">{shortHash(event.previousHash)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-data-list">
            {workflow.events.map((event) => (
              <article className="card" key={`mobile-${event.id}`}>
                <span className="eyebrow">Event {event.sequence}</span>
                <h3>{event.action.replaceAll("_", " ")}</h3>
                <p>{event.summary}</p>
                <dl className="record-list">
                  <div>
                    <dt>Role</dt>
                    <dd>{event.actorRole.replaceAll("_", " ")}</dd>
                  </div>
                  <div>
                    <dt>Hash</dt>
                    <dd className="mono">{shortHash(event.eventHash)}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
