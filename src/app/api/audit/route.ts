import { NextResponse, type NextRequest } from "next/server";
import { getDb, listAudit } from "@/lib/server/db";

export const dynamic = "force-dynamic";

/** GET /api/audit?limit=8 — trilha de auditoria mais recente. */
export function GET(request: NextRequest) {
  const raw = Number(request.nextUrl.searchParams.get("limit") ?? 8);
  const limit = Number.isFinite(raw) ? Math.min(Math.max(raw, 1), 50) : 8;
  return NextResponse.json(listAudit(getDb(), limit));
}
