import { NextResponse, type NextRequest } from "next/server";

import { isFeatureEnabled } from "@/lib/config/features";
import { contactInputSchema } from "@/lib/domain/schemas";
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
import { persistContactSubmission } from "@/lib/server/submissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactSuccess = {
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
): Promise<NextResponse<ContactSuccess | ReturnType<typeof validationErrorBody>>> {
  if (!isFeatureEnabled("contactEnquiries")) {
    return errorResponse(503, "Contact enquiries are not active.");
  }

  if (!isSameOriginRequest(request)) {
    return errorResponse(403, "This request could not be accepted.");
  }

  const rateLimit = consumeRateLimit(
    requestFingerprint(request, "contact"),
    { limit: 6, windowMs: 10 * 60 * 1_000 },
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many enquiries were received. Please wait before trying again.",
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

    if (honeypotHasValue(body)) {
      return NextResponse.json(
        {
          ok: true,
          message: "Your enquiry has been received.",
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

    const parsed = contactInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(validationErrorBody(parsed.error), {
        status: 422,
        headers: {
          "Cache-Control": "no-store",
          ...rateLimitHeaders(rateLimit),
        },
      });
    }

    const enquiry = await persistContactSubmission(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        message: "Your enquiry has been received.",
        reference: enquiry.id,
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

    console.error("Contact enquiry failed.", error);
    return errorResponse(
      500,
      "The enquiry could not be saved. Please try again later.",
    );
  }
}
