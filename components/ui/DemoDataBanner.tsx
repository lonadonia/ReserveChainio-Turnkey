import { FlaskConical } from "lucide-react";

import { SHORT_DISCLOSURES } from "@/lib/config/legal";
import { ILLUSTRATIVE_DATA_LABEL } from "@/lib/config/statuses";

type DemoDataBannerProps = {
  detail?: string;
};

export function DemoDataBanner({
  detail = SHORT_DISCLOSURES.illustrativeData,
}: DemoDataBannerProps) {
  return (
    <aside className="demo-banner" aria-label="Illustrative data notice">
      <FlaskConical aria-hidden="true" />
      <div>
        <strong>{ILLUSTRATIVE_DATA_LABEL}</strong>
        <p>{detail}</p>
      </div>
    </aside>
  );
}
