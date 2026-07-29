import type { AuditEvent } from "@/lib/domain/types";

import { titleCaseStatus } from "@/lib/utils";

type AuditTimelineProps = {
  events: readonly AuditEvent[];
};

export function AuditTimeline({ events }: AuditTimelineProps) {
  return (
    <ol className="timeline" aria-label="Append-only audit history">
      {events.map((event) => (
        <li className="timeline__item" key={event.id}>
          <span className="timeline__dot" aria-hidden="true" />
          <span className="timeline__meta mono">
            Event {String(event.sequence).padStart(2, "0")} ·{" "}
            {titleCaseStatus(event.action)}
          </span>
          <h3>{event.summary}</h3>
          <p>
            {event.integrityMode === "hash_chained"
              ? "Hash-chained append-only event."
              : "Structured append-only demo event; cryptographic immutability is a production dependency."}
          </p>
        </li>
      ))}
    </ol>
  );
}
