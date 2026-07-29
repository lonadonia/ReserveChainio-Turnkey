import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";

const origin = process.env.QA_ORIGIN ?? "http://localhost:3000";
const source = await readFile(
  resolve("lib", "content", "pages.ts"),
  "utf8",
);
const routes = [
  ...new Set(
    [...source.matchAll(/\n\s{4}route: "([^"]+)",/g)]
      .map((match) => match[1])
      .filter((route) => !route.includes("[")),
  ),
  "/registry/assets/RC-DEMO-CU-001",
  "/registry/assets/RC-DEMO-NI-001",
  "/passports/RC-DAP-DEMO-CU-001",
  "/passports/RC-DAP-DEMO-NI-001",
  "/sitemap.xml",
  "/robots.txt",
];

const failures = [];
for (const route of routes) {
  try {
    const response = await fetch(new URL(route, origin), {
      redirect: "manual",
      headers: { "User-Agent": "ReserveChain-QA-Route-Checker" },
    });
    const body = await response.text();
    if (response.status !== 200 || body.length < 100) {
      failures.push({
        route,
        status: response.status,
        bodyLength: body.length,
      });
    }
  } catch (error) {
    failures.push({
      route,
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

if (failures.length > 0) {
  console.error(JSON.stringify(failures, null, 2));
  process.exitCode = 1;
} else {
  console.log(
    `Live route check passed: ${routes.length} public, preview, Registry, Passport and discovery endpoints returned substantive HTTP 200 responses.`,
  );
}
