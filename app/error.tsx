"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ReserveChain route error", error);
  }, [error]);

  return (
    <section className="section error-state">
      <div className="container-narrow error-state__inner">
        <AlertTriangle aria-hidden="true" />
        <span className="eyebrow">Application error</span>
        <h1>This interface could not be loaded safely.</h1>
        <p className="lead">
          No cached asset, reserve or participation value has been substituted.
          Retry the request or return to a known public route.
        </p>
        {error.digest ? (
          <p className="mono">Reference: {error.digest}</p>
        ) : null}
        <div className="hero__actions">
          <button className="button button-primary" onClick={reset} type="button">
            Retry
          </button>
          <Link className="button button-secondary" href="/">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
