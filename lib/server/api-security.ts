import { createHash } from "node:crypto";

import { NextResponse, type NextRequest } from "next/server";
import type { z } from "zod";

const MAX_JSON_BYTES = 64 * 1_024;

export type ApiFieldErrors = Readonly<Record<string, readonly string[]>>;

export type ApiErrorBody = {
  ok: false;
  message: string;
  fieldErrors?: ApiFieldErrors;
  formErrors?: readonly string[];
};

export function requestFingerprint(
  request: Pick<NextRequest, "headers">,
  scope: string,
): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0];
  const address =
    forwarded?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "address-unavailable";
  const agent = request.headers.get("user-agent")?.slice(0, 180) ?? "no-agent";
  const salt =
    process.env.RATE_LIMIT_SALT ?? "reservechain-preview-memory-only";

  return createHash("sha256")
    .update(`${scope}:${address}:${agent}:${salt}`)
    .digest("hex");
}

export function isSameOriginRequest(
  request: Pick<NextRequest, "headers" | "nextUrl">,
): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");

  if (fetchSite === "cross-site") {
    return false;
  }

  const origin = request.headers.get("origin");

  if (!origin) {
    return true;
  }

  try {
    return new URL(origin).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

export async function parseJsonRequest(
  request: Pick<NextRequest, "headers" | "json">,
): Promise<unknown> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  const contentType = request.headers.get("content-type") ?? "";

  if (contentLength > MAX_JSON_BYTES) {
    throw new ApiRequestError(413, "The submitted form is too large.");
  }

  if (!contentType.toLowerCase().includes("application/json")) {
    throw new ApiRequestError(
      415,
      "Submit this form using application/json.",
    );
  }

  try {
    return await request.json();
  } catch {
    throw new ApiRequestError(400, "The submitted form could not be read.");
  }
}

export class ApiRequestError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export function validationErrorBody(
  error: z.ZodError,
  message = "Review the highlighted fields and try again.",
): ApiErrorBody {
  const flattened = error.flatten();
  return {
    ok: false,
    message,
    fieldErrors: flattened.fieldErrors,
    formErrors: flattened.formErrors,
  };
}

export function errorResponse(
  status: number,
  message: string,
  extras: Omit<ApiErrorBody, "ok" | "message"> = {},
): NextResponse<ApiErrorBody> {
  return NextResponse.json(
    { ok: false, message, ...extras },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export function rateLimitHeaders(result: {
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  resetAt: number;
}): Record<string, string> {
  return {
    "RateLimit-Limit": String(result.limit),
    "RateLimit-Remaining": String(result.remaining),
    "RateLimit-Reset": String(Math.ceil(result.resetAt / 1_000)),
    "Retry-After": String(result.retryAfterSeconds),
  };
}
