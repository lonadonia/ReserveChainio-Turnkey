import Link from "next/link";
import { MapPinOff } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section error-state">
      <div className="container-narrow error-state__inner">
        <MapPinOff aria-hidden="true" />
        <span className="eyebrow">404 · Record not found</span>
        <h1>This route is outside the published Registry.</h1>
        <p className="lead">
          The page or illustrative record may be unavailable, unpublished or
          entered incorrectly. No missing record state should be inferred.
        </p>
        <div className="hero__actions">
          <Link className="button button-primary" href="/">
            Return home
          </Link>
          <Link className="button button-secondary" href="/registry">
            Open Asset Registry
          </Link>
        </div>
      </div>
    </section>
  );
}
