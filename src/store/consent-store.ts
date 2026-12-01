import { create } from "zustand";
import type { AccessLevel } from "@/lib/types";

export const CONSENT_APPS = [
  { integrationId: "gmail", name: "Gmail", purpose: "Ler e responder emails de clientes" },
  { integrationId: "google-calendar", name: "Google Agenda", purpose: "Marcar reuniões de follow-up" },
  { integrationId: "slack", name: "Slack", purpose: "Avisar o time sobre novos negócios" },
  { integrationId: "stripe", name: "Stripe", purpose: "Consultar faturas e pagamentos" },
] as const;

export type ConsentAppId = (typeof CONSENT_APPS)[number]["integrationId"];

export interface Grant {
  enabled: boolean;
  access: AccessLevel;
}

interface ConsentState {
  grants: Record<ConsentAppId, Grant>;
  toggle: (id: ConsentAppId) => void;
  setAccess: (id: ConsentAppId, access: AccessLevel) => void;
  reset: () => void;
}

export const initialGrants = (): Record<ConsentAppId, Grant> => ({
  gmail: { enabled: true, access: "read_write" },
  "google-calendar": { enabled: true, access: "read_write" },
  slack: { enabled: true, access: "read" },
  stripe: { enabled: false, access: "read" },
});

export const useConsentStore = create<ConsentState>()((set) => ({
  grants: initialGrants(),
  toggle: (id) =>
    set((state) => ({
      grants: { ...state.grants, [id]: { ...state.grants[id], enabled: !state.grants[id].enabled } },
    })),
  setAccess: (id, access) =>
    set((state) => ({
      grants: { ...state.grants, [id]: { ...state.grants[id], access, enabled: true } },
    })),
  reset: () => set({ grants: initialGrants() }),
}));

/** Função pura (fora do hook) para não criar arrays novos a cada render. */
export function enabledGrants(grants: Record<ConsentAppId, Grant>) {
  return (Object.entries(grants) as [ConsentAppId, Grant][])
    .filter(([, grant]) => grant.enabled)
    .map(([integrationId, grant]) => ({ integrationId, access: grant.access }));
}
