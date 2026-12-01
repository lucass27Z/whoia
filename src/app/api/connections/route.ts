import { NextResponse } from "next/server";
import { createConnection, getDb, listConnections } from "@/lib/server/db";
import { parseCreateConnection } from "@/lib/validation";

export const dynamic = "force-dynamic";

/** GET /api/connections — lista as conexões da conta. */
export function GET() {
  return NextResponse.json(listConnections(getDb()));
}

/** POST /api/connections — cria uma conexão com escopo definido. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = parseCreateConnection(body);

  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const connection = createConnection(getDb(), parsed.data);
  return NextResponse.json(connection, { status: 201 });
}
