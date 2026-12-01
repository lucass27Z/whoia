import type { AccessLevel, AgentAction } from "./types";

export const ACCESS_LEVELS: Record<
  AccessLevel,
  { label: string; description: string; actions: AgentAction[] }
> = {
  full: {
    label: "Acesso total",
    description: "Ler, escrever e excluir",
    actions: ["read", "write", "delete"],
  },
  read_write: {
    label: "Ler e escrever",
    description: "Sem permissão para excluir",
    actions: ["read", "write"],
  },
  read: {
    label: "Somente leitura",
    description: "Apenas consultar dados",
    actions: ["read"],
  },
};

export const ACCESS_ORDER: AccessLevel[] = ["full", "read_write", "read"];

export const ACTION_LABELS: Record<AgentAction, string> = {
  read: "leitura",
  write: "escrita",
  delete: "exclusão",
};

export function isAccessLevel(value: unknown): value is AccessLevel {
  return typeof value === "string" && value in ACCESS_LEVELS;
}

export function isAgentAction(value: unknown): value is AgentAction {
  return typeof value === "string" && value in ACTION_LABELS;
}

/** Regra central: a ação só é permitida se estiver dentro do escopo concedido. */
export function canPerform(access: AccessLevel, action: AgentAction): boolean {
  return ACCESS_LEVELS[access].actions.includes(action);
}
