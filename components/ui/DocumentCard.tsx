import { FileClock, FileText } from "lucide-react";

import type { Document } from "@/lib/domain/types";

import { StatusBadge } from "./StatusBadge";

type DocumentCardProps = {
  document: Document;
};

export function DocumentCard({ document }: DocumentCardProps) {
  const available =
    document.availability === "available" && document.publicUrl !== null;
  const content = (
    <>
      <div className="document-card__icon">
        {available ? (
          <FileText aria-hidden="true" />
        ) : (
          <FileClock aria-hidden="true" />
        )}
      </div>
      <div>
        <StatusBadge status={document.availability} />
        <h3>{document.title}</h3>
        <p>{document.description}</p>
        <span className="mono" style={{ color: "var(--muted)", fontSize: "0.72rem" }}>
          {document.classification.toUpperCase()} · {document.language.toUpperCase()}
        </span>
      </div>
    </>
  );

  if (available && document.publicUrl) {
    return (
      <a className="document-card" href={document.publicUrl}>
        {content}
      </a>
    );
  }

  return (
    <article className="document-card" aria-label={`${document.title}: unavailable`}>
      {content}
    </article>
  );
}
