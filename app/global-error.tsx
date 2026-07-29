"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="section error-state">
          <div className="container-narrow error-state__inner">
            <span className="eyebrow">Service error</span>
            <h1>ReserveChain is temporarily unavailable.</h1>
            <p>
              No asset, reserve or participation state should be inferred from
              this interruption.
            </p>
            <button className="button button-primary" onClick={reset} type="button">
              Retry
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
