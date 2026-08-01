import { describe, expect, it } from "vitest";

import {
  MOBILE_NAVIGATION,
  PRIMARY_NAVIGATION,
  flattenNavigation,
} from "../lib/content/navigation";
import {
  PAGE_DEFINITIONS,
  PDF_ASSIGNMENT_ROUTES,
  validatePageArchitecture,
  type PageImageKey,
  type PageRoute,
} from "../lib/content/pages";

describe("public content architecture", () => {
  it("covers each of the 51 PDF assignments exactly once", () => {
    const assignments = PAGE_DEFINITIONS.filter(
      (page) => page.pdfAssignment !== undefined,
    );

    expect(PDF_ASSIGNMENT_ROUTES).toHaveLength(51);
    expect(assignments).toHaveLength(51);
    expect(assignments.map((page) => page.pdfAssignment).sort((a, b) => a! - b!)).toEqual(
      Array.from({ length: 51 }, (_, index) => index + 1),
    );
    expect(new Set(assignments.map((page) => page.route))).toEqual(
      new Set(PDF_ASSIGNMENT_ROUTES),
    );
  });

  it("uses one navigation source for desktop and mobile", () => {
    expect(MOBILE_NAVIGATION).toBe(PRIMARY_NAVIGATION);
  });

  it("keeps every navigation link inside the defined route architecture", () => {
    const routes = new Set(PAGE_DEFINITIONS.map((page) => page.route));
    for (const item of flattenNavigation()) {
      expect(routes.has(item.href as never), `${item.label}: ${item.href}`).toBe(true);
    }
  });

  it("provides unique metadata and substantive content for every public page", () => {
    const publicPages = PAGE_DEFINITIONS.filter(
      (page) => page.kind !== "internal" && page.kind !== "system",
    );

    expect(new Set(publicPages.map((page) => page.title)).size).toBe(publicPages.length);
    expect(new Set(publicPages.map((page) => page.description)).size).toBe(
      publicPages.length,
    );

    for (const page of publicPages) {
      expect(page.eyebrow.length).toBeGreaterThan(5);
      expect(page.heroTitle.length).toBeGreaterThan(15);
      expect(page.heroSummary.length).toBeGreaterThan(40);
      expect(page.sections.length).toBeGreaterThanOrEqual(3);
      expect(page.sections.length).toBeLessThanOrEqual(5);
      expect(page.ctas.length).toBeGreaterThan(0);
      expect(page.image).toBeTruthy();
    }
  });

  it("assigns every route to a context-specific image family", () => {
    const expectedImageFamilies = {
      home: ["/", "/assets"],
      institutional: [
        "/about",
        "/contact",
        "/assets/programs",
        "/assets/initial-programs",
        "/assets/industrial-metals",
        "/participation",
        "/participation/overview",
        "/participation/acquisition-process",
        "/participation/discount-methodology",
        "/participation/eligibility",
        "/participation/restricted-jurisdictions",
        "/waitlist",
        "/support",
        "/maintenance",
      ],
      document: [
        "/governance",
        "/news",
        "/resources",
        "/resources/documentation",
        "/resources/whitepaper",
        "/resources/investor-presentation",
        "/resources/faq",
        "/legal/risk-disclosure",
        "/legal/anti-fraud",
        "/legal",
        "/legal/privacy",
        "/legal/terms",
      ],
      dashboard: [
        "/development-status",
        "/platform/infrastructure",
        "/platform/technology",
        "/portal",
        "/registry",
        "/registry/assets/[assetId]",
        "/admin",
      ],
      verification: [
        "/platform/how-it-works",
        "/platform/security",
        "/platform/verification",
      ],
      custody: [
        "/platform/custody",
        "/platform/redemption",
        "/portal/redemption",
      ],
      reserves: ["/platform/proof-of-reserves"],
      passport: [
        "/platform/digital-asset-passports",
        "/passports/[passportId]",
      ],
      tokenization: [
        "/platform/tokenization",
        "/enterprise/tokenization",
      ],
      copper: ["/assets/copper-powder", "/assets/copper-powder/gallery"],
      nickel: ["/assets/nickel-wire", "/assets/nickel-wire/gallery"],
      future: ["/assets/future-categories", "/strategy/future-of-rwa"],
      buyer: ["/industrial-buyers"],
      originator: ["/asset-owners"],
      enterprise: ["/enterprise"],
      licensing: ["/enterprise/licensing"],
    } satisfies Partial<Record<PageImageKey, readonly PageRoute[]>>;

    const imageByRoute = new Map(
      PAGE_DEFINITIONS.map((page) => [page.route, page.image] as const),
    );
    const mappedRoutes = new Set<PageRoute>();

    for (const [image, routes] of Object.entries(expectedImageFamilies)) {
      for (const route of routes) {
        expect(mappedRoutes.has(route)).toBe(false);
        mappedRoutes.add(route);
        expect(imageByRoute.get(route)).toBe(image);
      }
    }

    expect(mappedRoutes).toEqual(
      new Set(PAGE_DEFINITIONS.map((page) => page.route)),
    );
  });

  it("passes the module-level integrity check", () => {
    expect(validatePageArchitecture()).toBe(true);
  });
});
