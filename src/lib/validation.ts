import { findIntegration } from "./data/catalog";
import { isAccessLevel, isAgentAction } from "./scope";
import type { AgentAction, CreateConnectionInput } from "./types";

export type ParseResult<T> = { ok: true; data: T } | { ok: false; error: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function parseCreateConnection(body: unknown): ParseResult<CreateConnectionInput> {
  if (!isRecord(body)) return { ok: false, error: "Corpo da requisição inválido." };

  const { integrationId, access, agents, label } = body;

  if (typeof integrationId !== "string" || !findIntegration(integrationId)) {
    return { ok: false, error: "Integração desconhecida." };
  }
  if (!isAccessLevel(access)) {
    return { ok: false, error: "Nível de acesso inválido." };
  }
  if (
    !Array.isArray(agents) ||
    agents.length === 0 ||
    !agents.every((a) => typeof a === "string" && a.trim().length > 0)
  ) {
    return { ok: false, error: "Informe ao menos um agente." };
  }
  if (label !== undefined && (typeof label !== "string" || !/^[a-z0-9-]{1,24}$/.test(label))) {
    return { ok: false, error: "Rótulo deve ter até 24 caracteres (a-z, 0-9, -)." };
  }

  return {
    ok: true,
    data: { integrationId, access, agents: agents.map((a: string) => a.trim()), label },
  };
}

export function parseAction(
  body: unknown,
): ParseResult<{ connectionId: string; action: AgentAction }> {
  if (!isRecord(body)) return { ok: false, error: "Corpo da requisição inválido." };
  const { connectionId, action } = body;
  if (typeof connectionId !== "string" || !connectionId) {
    return { ok: false, error: "connectionId é obrigatório." };
  }
  if (!isAgentAction(action)) {
    return { ok: false, error: "Ação inválida." };
  }
  return { ok: true, data: { connectionId, action } };
}
