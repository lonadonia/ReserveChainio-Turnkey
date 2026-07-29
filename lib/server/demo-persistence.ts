import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { isAbsolute, join } from "node:path";

const COLLECTION_FILE_NAMES = {
  waitlist: "waitlist-submissions.jsonl",
  contact: "contact-enquiries.jsonl",
  adminWorkflow: "admin-workflow-events.jsonl",
} as const;

export type DemoCollection = keyof typeof COLLECTION_FILE_NAMES;

function configuredDataRoot(): string {
  const configured = process.env.DEMO_DATA_PATH?.trim();

  if (process.env.VERCEL === "1") {
    return join(tmpdir(), "reservechain-preview");
  }

  if (configured) {
    return isAbsolute(configured)
      ? configured
      : join(tmpdir(), configured);
  }

  return join(tmpdir(), "reservechain-preview");
}

export function getDemoDataLocation(): {
  directory: string;
  persistence: "local" | "ephemeral";
} {
  const configuredMode = process.env.DEMO_PERSISTENCE_MODE?.trim();

  return {
    directory: configuredDataRoot(),
    persistence:
      process.env.VERCEL === "1" || configuredMode === "ephemeral"
        ? "ephemeral"
        : "local",
  };
}

function collectionPath(collection: DemoCollection): string {
  return join(
    /* turbopackIgnore: true */ configuredDataRoot(),
    COLLECTION_FILE_NAMES[collection],
  );
}

async function ensureDataDirectory(): Promise<void> {
  await mkdir(configuredDataRoot(), { recursive: true, mode: 0o700 });
}

/**
 * Append-only JSONL is deliberately used for preview submissions and workflow
 * events. Files live outside /public and are gitignored. Vercel's filesystem
 * is ephemeral, so production must replace this adapter with durable,
 * encrypted storage.
 */
export async function appendDemoRecord(
  collection: DemoCollection,
  value: unknown,
): Promise<void> {
  await ensureDataDirectory();
  const line = `${JSON.stringify(value)}\n`;
  await appendFile(collectionPath(collection), line, {
    encoding: "utf8",
    mode: 0o600,
  });
}

export async function readDemoRecords<T>(
  collection: DemoCollection,
): Promise<T[]> {
  try {
    const content = await readFile(
      /* turbopackIgnore: true */ collectionPath(collection),
      "utf8",
    );

    return content
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => JSON.parse(line) as T);
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }
}

/**
 * Test helper. Runtime code only appends; this overwrite is intentionally not
 * exported through an API route.
 */
export async function replaceDemoRecordsForTest(
  collection: DemoCollection,
  values: readonly unknown[],
): Promise<void> {
  await ensureDataDirectory();
  const body =
    values.length > 0
      ? `${values.map((value) => JSON.stringify(value)).join("\n")}\n`
      : "";
  await writeFile(collectionPath(collection), body, {
    encoding: "utf8",
    mode: 0o600,
  });
}
