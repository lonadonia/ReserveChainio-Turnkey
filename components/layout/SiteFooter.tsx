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
        </div>
        <nav className="site-footer__nav" aria-label="Footer navigation">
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
