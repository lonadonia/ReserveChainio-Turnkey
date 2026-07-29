import clsx, { type ClassValue } from "clsx";

export function cn(...values: ClassValue[]): string {
  return clsx(values);
}

export function titleCaseStatus(value: string): string {
  return value
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function statusClass(value: string): string {
  const normalized = value.toLowerCase().replaceAll("_", "-");

  if (
    normalized.includes("illustrative") ||
    normalized === "demo" ||
    normalized === "draft"
  ) {
    return "status-illustrative";
  }

  if (
    normalized.includes("pending") ||
    normalized.includes("awaiting") ||
    normalized.includes("review") ||
    normalized.includes("progress") ||
    normalized.includes("development")
  ) {
    return "status-pending";
  }

  if (
    normalized.includes("approved") ||
    normalized === "published" ||
    normalized === "completed"
  ) {
    return "status-approved";
  }

  if (
    normalized.includes("suspended") ||
    normalized.includes("rejected") ||
    normalized.includes("danger")
  ) {
    return "status-danger";
  }

  return "status-inactive";
}

export function displayPendingValue(
  value: string | number | null | undefined,
  fallback = "Pending approved information",
): string {
  return value === null || value === undefined || value === ""
    ? fallback
    : String(value);
}

export function formatIdentifier(value: string): string {
  return value.toUpperCase();
}
