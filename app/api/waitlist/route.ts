import { NextResponse, type NextRequest } from "next/server";

import { isFeatureEnabled } from "@/lib/config/features";
import { SHORT_DISCLOSURES } from "@/lib/config/legal";
import { waitlistInputSchema } from "@/lib/domain/schemas";
import {
  ApiRequestError,
  errorResponse,
  isSameOriginRequest,
  parseJsonRequest,
  rateLimitHeaders,
  requestFingerprint,
  validationErrorBody,
} from "@/lib/server/api-security";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { persistWaitlistSubmission } from "@/lib/server/submissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type WaitlistSuccess = {
  ok: true;
  message: string;
  reference: string | null;
};

function honeypotHasValue(value: unknown): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    "website" in value &&
    typeof value.website === "string" &&
    value.website.trim().length > 0
  );
}

export async function POST(
  request: NextRequest,
): Promise<NextResponse<WaitlistSuccess | ReturnType<typeof validationErrorBody>>> {
  if (!isFeatureEnabled("waitlist")) {
    return errorResponse(503, "Registration of interest is not active.");
  }

  if (!isSameOriginRequest(request)) {
    return errorResponse(403, "This request could not be accepted.");
  }

  const rateLimit = consumeRateLimit(
    requestFingerprint(request, "waitlist"),
    { limit: 5, windowMs: 10 * 60 * 1_000 },
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many submissions were received. Please wait before trying again.",
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          ...rateLimitHeaders(rateLimit),
        },
      },
    );
  }

  try {
    const body = await parseJsonRequest(request);

    // Bots receive a neutral response, but their payload is never persisted.
    if (honeypotHasValue(body)) {
      return NextResponse.json(
        {
          ok: true,
          message: SHORT_DISCLOSURES.formConfirmation,
          reference: null,
        },
        {
          status: 202,
          headers: {
            "Cache-Control": "no-store",
            ...rateLimitHeaders(rateLimit),
          },
        },
      );
    }

    const parsed = waitlistInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(validationErrorBody(parsed.error), {
        status: 422,
        headers: {
          "Cache-Control": "no-store",
          ...rateLimitHeaders(rateLimit),
        },
      });
    }

    const entry = await persistWaitlistSubmission(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        message: SHORT_DISCLOSURES.formConfirmation,
        reference: entry.id,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
          ...rateLimitHeaders(rateLimit),
        },
      },
    );
  } catch (error) {
    if (error instanceof ApiRequestError) {
      return errorResponse(error.status, error.message);
    }

    console.error("Waitlist submission failed.", error);
    return errorResponse(
      500,
      "The form could not be saved. Please try again later.",
    );
  }
}
