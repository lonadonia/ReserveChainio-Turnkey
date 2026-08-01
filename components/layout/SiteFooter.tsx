/* eslint-disable @next/next/no-img-element -- The restored logo is a pre-sized local WebP brand asset. */
import Link from "next/link";

import { MANDATORY_PRELAUNCH_DISCLOSURE } from "@/lib/config/legal";
import { FOOTER_NAVIGATION } from "@/lib/content/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <Link href="/" aria-label="ReserveChain home">
            <img
              src="/images/brand/reservechain-logo-header-on-dark-transparent.webp"
              alt="ReserveChain.io"
              width="1200"
              height="304"
            />
          </Link>
          <p>
            Evidence-first infrastructure for physical industrial assets and
            controlled digital records.
          </p>
          <div className="site-footer__status" aria-label="Project status">
            <span>Status</span>
            <strong>Prelaunch working draft</strong>
          </div>
          <section
            className="site-footer__newsletter"
            aria-labelledby="footer-updates-title"
          >
            <h2 id="footer-updates-title">Registration of interest</h2>
            <p>
              Use the waitlist to submit a non-binding expression of interest.
              It is not a subscription and creates no priority or entitlement.
            </p>
            <Link className="button button-secondary" href="/waitlist">
              Review the waitlist
            </Link>
          </section>
        </div>
        <nav
          className="site-footer__nav site-footer__nav--desktop"
          aria-label="Footer navigation"
        >
          {FOOTER_NAVIGATION.map((group) => (
            <section className="site-footer__group" key={group.label}>
              <h2>{group.label}</h2>
              <ul>
                {group.items.map((item) => (
                  <li key={`${group.label}-${item.href}-${item.label}`}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
        <nav
          className="site-footer__nav site-footer__nav--mobile"
          aria-label="Footer navigation"
        >
          {FOOTER_NAVIGATION.map((group) => (
            <details
              className="site-footer__group site-footer__accordion"
              key={group.label}
            >
              <summary>{group.label}</summary>
              <ul>
                {group.items.map((item) => (
                  <li key={`${group.label}-${item.href}-${item.label}`}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>
      <div className="container site-footer__disclosure">
        <p>{MANDATORY_PRELAUNCH_DISCLOSURE}</p>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} ReserveChain.io · Working draft</span>
        <nav className="site-footer__legal" aria-label="Legal links">
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/risk-disclosure">Risk disclosure</Link>
          <Link href="/legal/anti-fraud">Anti-fraud</Link>
        </nav>
      </div>
    </footer>
  );
}
