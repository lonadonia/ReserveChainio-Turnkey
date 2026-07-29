import { NextResponse, type NextRequest } from "next/server";

import { isFeatureEnabled } from "@/lib/config/features";
import {
  applyAdminWorkflowAction,
  getAdminWorkflow,
  WorkflowIntegrityError,
  WorkflowTransitionError,
} from "@/lib/server/admin-workflow";
import {
  ApiRequestError,
  isSameOriginRequest,
  parseJsonRequest,
  rateLimitHeaders,
  requestFingerprint,
  validationErrorBody,
} from "@/lib/server/api-security";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { adminWorkflowActionSchema } from "@/lib/workflow/admin-schema";
import type { AdminWorkflowApiResponse } from "@/lib/workflow/admin-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESPONSE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-ReserveChain-Demo": "illustrative-only",
} as const;

export async function GET(): Promise<
  NextResponse<AdminWorkflowApiResponse>
> {
  if (!isFeatureEnabled("adminDemo")) {
    return NextResponse.json(
      { ok: false, message: "The CMS preview is not active." },
      { status: 503, headers: RESPONSE_HEADERS },
    );
  }

  try {
    const workflow = await getAdminWorkflow();
    return NextResponse.json(
      { ok: true, workflow },
      { headers: RESPONSE_HEADERS },
    );
  } catch (error) {
    console.error("Admin workflow read failed.", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof WorkflowIntegrityError
            ? error.message
            : "The CMS preview could not be loaded.",
      },
      { status: 500, headers: RESPONSE_HEADERS },
    );
  }
}

export async function POST(
  request: NextRequest,
): Promise<NextResponse<AdminWorkflowApiResponse>> {
  if (!isFeatureEnabled("adminDemo")) {
    return NextResponse.json(
      { ok: false, message: "The CMS preview is not active." },
      { status: 503, headers: RESPONSE_HEADERS },
    );
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, message: "This request could not be accepted." },
      { status: 403, headers: RESPONSE_HEADERS },
    );
  }

  const rateLimit = consumeRateLimit(
    requestFingerprint(request, "admin-workflow"),
    { limit: 40, windowMs: 15 * 60 * 1_000 },
  );

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "The interactive preview has received too many actions. Please wait and try again.",
      },
      {
        status: 429,
        headers: {
          ...RESPONSE_HEADERS,
          ...rateLimitHeaders(rateLimit),
        },
      },
    );
  }

  try {
    const body = await parseJsonRequest(request);
    const parsed = adminWorkflowActionSchema.safeParse(body);

    if (!parsed.success) {
      const validation = validationErrorBody(parsed.error);
      return NextResponse.json(
        {
          ok: false,
          message: validation.message,
          fieldErrors: validation.fieldErrors,
        },
        {
          status: 422,
          headers: {
            ...RESPONSE_HEADERS,
            ...rateLimitHeaders(rateLimit),
          },
        },
      );
    }

    const workflow = await applyAdminWorkflowAction(parsed.data);
    return NextResponse.json(
      {
        ok: true,
        workflow,
        message: "The illustrative workflow state was updated.",
      },
      {
        headers: {
          ...RESPONSE_HEADERS,
          ...rateLimitHeaders(rateLimit),
        },
      },
    );
  } catch (error) {
    if (error instanceof ApiRequestError) {
      return NextResponse.json(
        { ok: false, message: error.message },
        { status: error.status, headers: RESPONSE_HEADERS },
      );
    }

    if (error instanceof WorkflowTransitionError) {
      return NextResponse.json(
        { ok: false, message: error.message },
        { status: 409, headers: RESPONSE_HEADERS },
      );
    }

    if (error instanceof WorkflowIntegrityError) {
      return NextResponse.json(
        { ok: false, message: error.message },
        { status: 409, headers: RESPONSE_HEADERS },
      );
    }

    console.error("Admin workflow action failed.", error);
    return NextResponse.json(
      { ok: false, message: "The CMS preview could not be updated." },
      { status: 500, headers: RESPONSE_HEADERS },
    );
  }
}
