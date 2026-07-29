import { ShieldAlert } from "lucide-react";

import { MANDATORY_PRELAUNCH_DISCLOSURE } from "@/lib/config/legal";

type DisclosurePanelProps = {
  title?: string;
  compact?: boolean;
  body?: string;
};

export function DisclosurePanel({
  title = "Mandatory prelaunch disclosure",
  compact = false,
  body = MANDATORY_PRELAUNCH_DISCLOSURE,
}: DisclosurePanelProps) {
  return (
    <aside className="disclosure" aria-label={title}>
      <div className="disclosure__header">
        <ShieldAlert aria-hidden="true" />
        <span>{title}</span>
      </div>
      <p>{body}</p>
      {!compact && (
        <p
          style={{
            marginTop: "0.8rem",
            color: "var(--muted)",
            fontSize: "0.78rem",
          }}
        >
          This notice applies to every registration-of-interest and participation
          preview shown on this website.
        </p>
      )}
    </aside>
  );
}
