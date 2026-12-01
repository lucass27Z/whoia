import type {
  ActionResult,
  AgentAction,
  AuditEvent,
  Connection,
  CreateConnectionInput,
  IntegrationsResponse,
} from "./types";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (response.status === 204) return undefined as T;

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body && typeof body.error === "string"
        ? body.error
        : "Não foi possível completar a requisição.";
    throw new ApiError(response.status, message, body);
  }

  return body as T;
}

export const api = {
  getIntegrations({ q = "", category = "" }: { q?: string; category?: string }) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    const qs = params.toString();
    return request<IntegrationsResponse>(`/api/integrations${qs ? `?${qs}` : ""}`);
  },

  getConnections() {
    return request<Connection[]>("/api/connections");
  },

  createConnection(input: CreateConnectionInput) {
    return request<Connection>("/api/connections", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  revokeConnection(id: string) {
    return request<void>(`/api/connections/${encodeURIComponent(id)}`, { method: "DELETE" });
  },

  getAudit(limit = 8) {
    return request<AuditEvent[]>(`/api/audit?limit=${limit}`);
  },

  /** 403 não é erro de transporte aqui: é o resultado esperado de uma ação fora do escopo. */
  async performAction(connectionId: string, action: AgentAction): Promise<ActionResult> {
    try {
      return await request<ActionResult>("/api/actions", {
        method: "POST",
        body: JSON.stringify({ connectionId, action }),
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 403) return error.body as ActionResult;
      throw error;
    }
  },
};
