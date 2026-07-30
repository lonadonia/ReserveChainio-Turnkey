export const TRUST_CHAIN = [
  "Physical Asset",
  "Verify",
  "Value",
  "Custody",
  "Digital Asset Passport",
  "Tokenize",
  "Reconcile",
  "Participate",
  "Redeem",
] as const;

type LifecycleProps = {
  activeThrough?: number;
};

export function Lifecycle({ activeThrough = 4 }: LifecycleProps) {
  return (
    <ol className="lifecycle" aria-label="ReserveChain physical-to-digital lifecycle">
      {TRUST_CHAIN.map((label, index) => (
        <li
          className="lifecycle__step"
          data-state={index <= activeThrough ? "represented" : "future"}
          key={label}
        >
          <span className="lifecycle__index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{label}</h3>
          <p>
            {index <= activeThrough
              ? "Architecture and controls are represented in this working draft."
              : "Future controlled capability; not yet active."}
          </p>
        </li>
      ))}
    </ol>
  );
}
