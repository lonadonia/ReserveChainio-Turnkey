import { NextResponse } from "next/server";

import {
  getCanonicalAssetBundle,
  getPassportById,
} from "@/lib/data/canonical";

type DownloadRouteProps = {
  params: Promise<{ passportId: string }>;
};

export async function GET(
  _request: Request,
  { params }: DownloadRouteProps,
) {
  const { passportId } = await params;
  const passport = getPassportById(passportId);

  if (!passport) {
    return NextResponse.json(
      { error: "Illustrative Passport record not found." },
      { status: 404 },
    );
  }

  const bundle = getCanonicalAssetBundle(passport.assetId);
  const payload = {
    notice:
      "ILLUSTRATIVE / DEMO DATA. This download is not a certificate, title record, live blockchain reference or evidence of ownership, verification, custody, insurance, reserves, tokenization or availability.",
    generatedFrom: "ReserveChain public working draft",
    passport,
    registryRecord: bundle?.registryRecord ?? null,
    documents: bundle?.documents ?? [],
    reserveSnapshot: bundle?.reserveSnapshot ?? null,
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${passport.passportId.toLowerCase()}-illustrative.json"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
