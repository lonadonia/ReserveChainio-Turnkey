import type { ReserveSnapshot as ReserveSnapshotRecord } from "@/lib/domain/types";

import { SHORT_DISCLOSURES } from "@/lib/config/legal";

import { DemoDataBanner } from "./DemoDataBanner";
import { StatusBadge } from "./StatusBadge";

type ReserveSnapshotProps = {
  snapshot: ReserveSnapshotRecord;
  compact?: boolean;
};

export function ReserveSnapshot({
  snapshot,
  compact = false,
}: ReserveSnapshotProps) {
  const metrics = [
    snapshot.physicalInventory,
    snapshot.verifiedInventory,
    snapshot.eligibleReserve,
    snapshot.tokenizedReserve,
    snapshot.reservedForRedemption,
    snapshot.releasedOrRedeemedInventory,
  ];

  return (
    <section className="dashboard" aria-label="Illustrative Proof of Reserves">
      <header className="dashboard__header">
        <div>
          <span className="eyebrow">Reconciliation architecture</span>
          <h2 className="dashboard__title">Proof of Reserves demo</h2>
        </div>
        <StatusBadge status={snapshot.reconciliationStatus} />
      </header>
      <div className="dashboard__body">
        <DemoDataBanner detail={SHORT_DISCLOSURES.proofOfReserves} />
        <div className={`metrics ${compact ? "" : "grid-3"}`}>
          {metrics.map((metric) => (
            <article className="metric" key={metric.label}>
              <span className="metric__label">{metric.label}</span>
              <strong className="metric__value metric__value--pending">
                Pending data
              </strong>
              <StatusBadge status={metric.state} />
            </article>
          ))}
        </div>
        {!compact ? (
          <div className="dashboard-grid">
            <article className="dashboard-panel">
              <h3>Historical snapshots</h3>
              <div className="empty-chart" aria-label="No historical reserve data">
                Awaiting approved inventory
              </div>
            </article>
            <article className="dashboard-panel">
              <h3>Exceptions & attestation</h3>
              <p>
                No live exception or attestation record is published. This module
                remains structurally ready for approved evidence.
              </p>
              <StatusBadge status="not_yet_active" />
            </article>
          </div>
        ) : null}
      </div>
    </section>
  );
}
