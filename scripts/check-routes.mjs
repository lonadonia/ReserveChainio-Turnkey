import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import process from "node:process";

const root = process.cwd();
const pageSource = await readFile(join(root, "lib", "content", "pages.ts"), "utf8");

const assignmentBlock = pageSource.match(
  /export const PDF_ASSIGNMENT_ROUTES = \[([\s\S]*?)\] as const;/,
);

if (!assignmentBlock) {
  throw new Error("Unable to find PDF_ASSIGNMENT_ROUTES.");
}

const assignmentRoutes = [
  ...assignmentBlock[1].matchAll(/"([^"]+)"/g),
].map((match) => match[1]);

if (assignmentRoutes.length !== 51) {
  throw new Error(
    `Expected 51 PDF assignment routes; found ${assignmentRoutes.length}.`,
  );
}

const definitionRoutes = [
  ...pageSource.matchAll(/\n\s{4}route: "([^"]+)",/g),
].map((match) => match[1]);
const knownRoutes = new Set(definitionRoutes);

for (const route of assignmentRoutes) {
  if (!knownRoutes.has(route)) {
    throw new Error(`Missing page definition for ${route}.`);
  }
}

const duplicateRoutes = definitionRoutes.filter(
  (route, index) => definitionRoutes.indexOf(route) !== index,
);
if (duplicateRoutes.length > 0) {
  throw new Error(`Duplicate routes: ${[...new Set(duplicateRoutes)].join(", ")}`);
}

const sourceFiles = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else if ([".ts", ".tsx"].includes(extname(entry.name))) {
      sourceFiles.push(fullPath);
    }
  }
}

for (const directory of ["app", "components", "lib"]) {
  await walk(join(root, directory));
}

const literalLinks = [];
for (const file of sourceFiles) {
  const source = await readFile(file, "utf8");
  const patterns = [
    /href="(\/[^"#?]*)"/g,
    /href:\s*"(\/[^"#?]*)"/g,
    /cta\([^,]+,\s*"(\/[^"#?]*)"/g,
  ];
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      literalLinks.push({
        href: match[1],
        file: relative(root, file),
      });
    }
  }
}

const registryIds = new Set(["RC-DEMO-CU-001", "RC-DEMO-NI-001"]);
const passportIds = new Set([
  "RC-DAP-DEMO-CU-001",
  "RC-DAP-DEMO-NI-001",
]);

function linkExists(href) {
  if (
    href.startsWith("/api/") ||
    href.startsWith("/images/") ||
    href.startsWith("/_next/")
  ) {
    return true;
  }
  if (knownRoutes.has(href)) return true;
  if (href.startsWith("/registry/assets/")) {
    return registryIds.has(href.slice("/registry/assets/".length));
  }
  if (href.startsWith("/passports/")) {
    return passportIds.has(href.slice("/passports/".length));
  }
  return false;
}

const broken = literalLinks.filter(({ href }) => !linkExists(href));
if (broken.length > 0) {
  throw new Error(
    `Broken literal links:\n${broken
      .map(({ href, file }) => `- ${href} (${file})`)
      .join("\n")}`,
  );
}

console.log(
  `Route check passed: ${assignmentRoutes.length} PDF assignments, ${definitionRoutes.length} total definitions, ${literalLinks.length} internal literal links.`,
);
