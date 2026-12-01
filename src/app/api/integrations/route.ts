import { NextResponse, type NextRequest } from "next/server";
import { CATALOG } from "@/lib/data/catalog";
import { countTools, listCategories, searchIntegrations } from "@/lib/integrations";
import type { IntegrationsResponse } from "@/lib/types";

/** GET /api/integrations?q=&category= */
export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const items = searchIntegrations(CATALOG, {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
  });

  const body: IntegrationsResponse = {
    items,
    total: items.length,
    catalogSize: CATALOG.length,
    totalTools: countTools(CATALOG),
    categories: listCategories(CATALOG),
  };

  return NextResponse.json(body);
}
