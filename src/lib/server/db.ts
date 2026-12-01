import { findIntegration } from "@/lib/data/catalog";
import { ACTION_LABELS, canPerform } from "@/lib/scope";
import type {
  ActionResult,
  AgentAction,
  AuditEvent,
  AuditResult,
  Connection,
  CreateConnectionInput,
} from "@/lib/types";

/**
 * "Banco" em memória para a demo. Em produção isso seria um banco real;
 * aqui as regras de negócio ficam isoladas em funções puras e testáveis.
 */
export interface Db {
  connections: Connection[];
  audit: AuditEvent[];
}

const MAX_AUDIT = 50;

const minutesAgo = (min: number) => new Date(Date.now() - min * 60_000).toISOString();

export function createDb(): Db {
  return {
    connections: [
      {
        id: "con_gmail",
        integrationId: "gmail",
        name: "Gmail",
        label: "live::gmail::trabalho",
        access: "read_write",
        agents: ["Claude", "ChatGPT"],
        createdAt: minutesAgo(60 * 24 * 12),
      },
      {
        id: "con_stripe",
        integrationId: "stripe",
        name: "Stripe",
        label: "live::stripe::financeiro",
        access: "read",
        agents: ["Claude"],
        createdAt: minutesAgo(60 * 24 * 5),
      },
      {
        id: "con_linear",
        integrationId: "linear",
        name: "Linear",
        label: "live::linear::produto",
        access: "full",
        agents: ["Codex"],
        createdAt: minutesAgo(60 * 24 * 2),
      },
    ],
    audit: [
      { id: "evt_3", at: minutesAgo(3), agent: "Claude", app: "Stripe", action: "escrita", result: "denied" },
      { id: "evt_2", at: minutesAgo(9), agent: "Codex", app: "Linear", action: "escrita", result: "allowed" },
      { id: "evt_1", at: minutesAgo(14), agent: "ChatGPT", app: "Gmail", action: "leitura", result: "allowed" },
    ],
  };
}

const globalForDb = globalThis as typeof globalThis & { __whoDb?: Db };

/** Mantém o estado entre hot reloads no ambiente de desenvolvimento. */
export function getDb(): Db {
  globalForDb.__whoDb ??= createDb();
  return globalForDb.__whoDb;
}

function logEvent(db: Db, event: Omit<AuditEvent, "id" | "at">): AuditEvent {
  const full: AuditEvent = { id: `evt_${crypto.randomUUID()}`, at: new Date().toISOString(), ...event };
  db.audit.unshift(full);
  db.audit.length = Math.min(db.audit.length, MAX_AUDIT);
  return full;
}

export function listConnections(db: Db): Connection[] {
  return [...db.connections].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function listAudit(db: Db, limit = 8): AuditEvent[] {
  return db.audit.slice(0, limit);
}

export function createConnection(db: Db, input: CreateConnectionInput): Connection {
  const integration = findIntegration(input.integrationId);
  if (!integration) throw new Error(`Integração desconhecida: ${input.integrationId}`);

  const connection: Connection = {
    id: `con_${crypto.randomUUID()}`,
    integrationId: integration.id,
    name: integration.name,
    label: `live::${integration.id}::${input.label ?? "padrao"}`,
    access: input.access,
    agents: input.agents,
    createdAt: new Date().toISOString(),
  };

  db.connections.push(connection);
  logEvent(db, { agent: input.agents.join(", "), app: integration.name, action: "conexão criada", result: "system" });
  return connection;
}

export function revokeConnection(db: Db, id: string): boolean {
  const index = db.connections.findIndex((c) => c.id === id);
  if (index === -1) return false;
  const [removed] = db.connections.splice(index, 1);
  logEvent(db, { agent: removed.agents.join(", "), app: removed.name, action: "acesso revogado", result: "system" });
  return true;
}

export function performAction(db: Db, connectionId: string, action: AgentAction): ActionResult | null {
  const connection = db.connections.find((c) => c.id === connectionId);
  if (!connection) return null;

  const allowed = canPerform(connection.access, action);
  const result: AuditResult = allowed ? "allowed" : "denied";
  const event = logEvent(db, {
    agent: connection.agents[0],
    app: connection.name,
    action: ACTION_LABELS[action],
    result,
  });
  return { allowed, event };
}
