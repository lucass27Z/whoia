import { NextResponse } from "next/server";
import { getDb, performAction } from "@/lib/server/db";
import { parseAction } from "@/lib/validation";

/**
 * POST /api/actions — simula um agente chamando um app.
 * O escopo é verificado no servidor: fora do concedido, responde 403.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = parseAction(body);

  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const result = performAction(getDb(), parsed.data.connectionId, parsed.data.action);

  if (!result) {
    return NextResponse.json({ error: "Conexão não encontrada." }, { status: 404 });
  }

  return NextResponse.json(result, { status: result.allowed ? 200 : 403 });
}
