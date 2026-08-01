"use client";
/* eslint-disable @next/next/no-img-element -- Brand lockups are pre-sized, pre-optimized WebP assets with no remote loader. */

import Link from "next/link";
import { ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  HEADER_ACTIONS,
  PRIMARY_NAVIGATION,
} from "@/lib/content/navigation";

import { navigationIcon } from "./navigation-icons";

const MOBILE_FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "summary",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileWasOpenRef = useRef(false);

  useEffect(() => {
    document.body.classList.toggle("nav-locked", mobileOpen);
    return () => document.body.classList.remove("nav-locked");
  }, [mobileOpen]);

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      if (
        openMenu &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Tab" && mobileOpen && mobileRef.current) {
        const dialog = mobileRef.current;
        const focusableElements = Array.from(
          dialog.querySelectorAll<HTMLElement>(MOBILE_FOCUSABLE_SELECTOR),
        ).filter((element) => element.getClientRects().length > 0);

        if (focusableElements.length === 0) {
          event.preventDefault();
          dialog.focus();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;
        const focusIsInsideDialog =
          activeElement !== null && dialog.contains(activeElement);

        if (event.shiftKey) {
          if (!focusIsInsideDialog || activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          }
        } else if (!focusIsInsideDialog || activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }

        return;
      }

      if (event.key === "Escape") {
        const desktopTrigger =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
                .closest(".nav-item")
                ?.querySelector<HTMLButtonElement>(".nav-trigger") ?? null
            : null;
        setOpenMenu(null);
        setMobileOpen(false);
        if (desktopTrigger) {
          window.requestAnimationFrame(() => desktopTrigger.focus());
        }
      }
    };
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen, openMenu]);

  useEffect(() => {
    if (mobileOpen) {
      mobileWasOpenRef.current = true;
      const animationFrame = window.requestAnimationFrame(() => {
        mobileRef.current
          ?.querySelector<HTMLElement>(MOBILE_FOCUSABLE_SELECTOR)
          ?.focus();
      });

      return () => window.cancelAnimationFrame(animationFrame);
    }

    if (mobileWasOpenRef.current) {
      mobileWasOpenRef.current = false;
      mobileToggleRef.current?.focus();
    }
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <div className="container site-header__inner">
          <Link className="site-logo" href="/" aria-label="ReserveChain home">
            <img
              src="/images/brand/reservechain-logo-header-on-dark-transparent.webp"
              alt="ReserveChain.io"
              width="1200"
              height="304"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {PRIMARY_NAVIGATION.map((group) => {
              const open = openMenu === group.label;
              const menuId = `mega-${group.label.toLowerCase()}`;
              return (
                <div className="nav-item" key={group.label}>
                  <button
                    type="button"
                    className="nav-trigger"
                    aria-expanded={open}
                    aria-controls={menuId}
                    onClick={() => setOpenMenu(open ? null : group.label)}
                  >
                    {group.label}
                    <ChevronDown className="nav-chevron" aria-hidden="true" />
                  </button>
                  <section
                    className="mega-menu"
                    id={menuId}
                    data-open={open}
                    aria-hidden={!open}
                  >
                    <header className="mega-menu__header">
                      <span className="mega-menu__title">{group.label}</span>
                      <p>Institutional infrastructure, current state and evidence</p>
                    </header>
                    <div className="mega-menu__grid">
                      {group.items.map((item) => {
                        const Icon = navigationIcon(item.href);
                        return (
                          <Link
                            className="mega-menu__link"
                            href={item.href}
                            key={`${group.label}-${item.label}`}
                            tabIndex={open ? 0 : -1}
                            onClick={() => setOpenMenu(null)}
                          >
                            <span className="mega-menu__icon">
                              <Icon aria-hidden="true" />
                            </span>
                            <span>
                              <strong>{item.label}</strong>
                              <span>{item.description}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link
              className="button button-primary"
              href={HEADER_ACTIONS.primary.href}
            >
              {HEADER_ACTIONS.primary.label}
            </Link>
            <Link
              className="button button-secondary"
              href={HEADER_ACTIONS.secondary.href}
            >
              {HEADER_ACTIONS.secondary.label}
            </Link>
            <button
              className="mobile-nav-toggle icon-button"
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
              ref={mobileToggleRef}
            >
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-nav-backdrop"
        data-open={mobileOpen}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="mobile-nav"
        id="mobile-navigation"
        data-open={mobileOpen}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        aria-modal="true"
        aria-label="Mobile navigation"
        role="dialog"
        ref={mobileRef}
        tabIndex={-1}
      >
        <header className="mobile-nav__header">
          <img
            src="/images/brand/reservechain-logo-header-on-dark-transparent.webp"
            alt="ReserveChain.io"
            width="1200"
            height="304"
          />
          <button
            type="button"
            className="icon-button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            <X aria-hidden="true" />
          </button>
        </header>
        <nav className="mobile-nav__body" aria-label="Complete navigation">
          {PRIMARY_NAVIGATION.map((group) => (
            <details key={group.label}>
              <summary>
                {group.label}
                <ChevronDown aria-hidden="true" />
              </summary>
              <div className="mobile-nav__links">
                {group.items.map((item) => (
                  <Link
                    href={item.href}
                    key={`${group.label}-${item.label}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <div className="mobile-nav__actions">
            <Link className="button button-primary" href="/assets">
              Explore assets
            </Link>
            <Link className="button button-secondary" href="/portal">
              Portal preview <ExternalLink size={15} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
}
