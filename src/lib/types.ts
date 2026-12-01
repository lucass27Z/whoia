export type AccessLevel = "full" | "read_write" | "read";

export type AgentAction = "read" | "write" | "delete";

export interface Integration {
  id: string;
  name: string;
  category: string;
  tools: number;
  color: string;
}

export interface Connection {
  id: string;
  integrationId: string;
  name: string;
  label: string;
  access: AccessLevel;
  agents: string[];
  createdAt: string;
}

export type AuditResult = "allowed" | "denied" | "system";

export interface AuditEvent {
  id: string;
  at: string;
  agent: string;
  app: string;
  action: string;
  result: AuditResult;
}

export interface IntegrationsResponse {
  items: Integration[];
  total: number;
  catalogSize: number;
  totalTools: number;
  categories: string[];
}

export interface CreateConnectionInput {
  integrationId: string;
  access: AccessLevel;
  agents: string[];
  label?: string;
}

export interface ActionResult {
  allowed: boolean;
  event: AuditEvent;
}
