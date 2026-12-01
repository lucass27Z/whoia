import { NextResponse } from "next/server";
import { getDb, revokeConnection } from "@/lib/server/db";

/** DELETE /api/connections/:id — revoga o acesso em um clique. */
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!revokeConnection(getDb(), id)) {
    return NextResponse.json({ error: "Conexão não encontrada." }, { status: 404 });
  }

  return new NextResponse(null, { status: 204 });
}
