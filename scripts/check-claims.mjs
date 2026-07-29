import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import process from "node:process";

const root = process.cwd();
const files = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else if ([".ts", ".tsx"].includes(extname(entry.name))) {
      files.push(fullPath);
    }
  }
}

for (const directory of ["app", "components", "lib"]) {
  await walk(join(root, directory));
}

const forbidden = [
  /\bReserveChain (?:is|claims to be) MiCA[- ]compliant\b/i,
  /\ballocation confirmed\b/i,
  /\bprice reserved\b/i,
  /\btokens reserved\b/i,
  /\binvestment accepted\b/i,
  /\bReserveChain guarantees? returns?\b/i,
  /\bbuy (?:the )?tokens?\b/i,
  /\btokens? (?:are )?(?:now )?available for purchase\b/i,
  /\bcontract address:\s*0x[a-f0-9]{8,}\b/i,
  /\breserve coverage:\s*\d/i,
];

const findings = [];
for (const file of files) {
  const source = await readFile(file, "utf8");
  for (const pattern of forbidden) {
    if (pattern.test(source)) {
      findings.push(`${relative(root, file)} matches ${pattern}`);
    }
  }
}

if (findings.length > 0) {
  throw new Error(`Unsafe claim patterns found:\n${findings.join("\n")}`);
}

const legalSource = await readFile(
  join(root, "lib", "config", "legal.ts"),
  "utf8",
);
const disclosureStart =
  "ReserveChain is currently in development. No tokens are being offered or sold through this website.";
if (!legalSource.includes(disclosureStart)) {
  throw new Error("Mandatory prelaunch disclosure is missing from legal config.");
}

let disclosureDefinitions = 0;
for (const file of files) {
  const source = await readFile(file, "utf8");
  disclosureDefinitions += source.split(disclosureStart).length - 1;
}
if (disclosureDefinitions !== 1) {
  throw new Error(
    `Mandatory disclosure must have one canonical definition; found ${disclosureDefinitions}.`,
  );
}

const requiredConsumers = [
  "components/ui/DisclosurePanel.tsx",
  "components/layout/SiteFooter.tsx",
  "components/experiences/HomePage.tsx",
  "components/experiences/AssetProgramPage.tsx",
  "components/experiences/PortalPreview.tsx",
];
for (const consumer of requiredConsumers) {
  const source = await readFile(join(root, ...consumer.split("/")), "utf8");
  if (
    !source.includes("DisclosurePanel") &&
    !source.includes("MANDATORY_PRELAUNCH_DISCLOSURE")
  ) {
    throw new Error(`Required disclosure consumer missing from ${consumer}.`);
  }
}

const canonical = await readFile(
  join(root, "lib", "data", "canonical.ts"),
  "utf8",
);
for (const riskyField of [
  "contractAddress: null",
  "totalSupply: null",
  "assetToTokenRatio: null",
  "price: null",
]) {
  if (!canonical.includes(riskyField)) {
    throw new Error(`Canonical demo safety field missing: ${riskyField}.`);
  }
}

console.log(
  `Claim check passed across ${files.length} source files; mandatory disclosure remains canonical and unsafe offering patterns were not found.`,
);
