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

  it("passes the module-level integrity check", () => {
    expect(validatePageArchitecture()).toBe(true);
  });
});

