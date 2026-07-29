import Link from "next/link";

export function PrelaunchBanner() {
  return (
    <div className="prelaunch-banner">
      <div className="container prelaunch-banner__inner">
        <span className="prelaunch-banner__dot" aria-hidden="true" />
        <span>Swiss pre-incorporation · Prelaunch development · No token offering</span>
        <Link href="/development-status">View status</Link>
      </div>
    </div>
  );
}
