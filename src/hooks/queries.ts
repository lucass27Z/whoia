"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { AgentAction, CreateConnectionInput } from "@/lib/types";

export const queryKeys = {
  integrations: (q: string, category: string) => ["integrations", { q, category }] as const,
  connections: ["connections"] as const,
  audit: ["audit"] as const,
};

export function useIntegrations(q: string, category: string) {
  return useQuery({
    queryKey: queryKeys.integrations(q, category),
    queryFn: () => api.getIntegrations({ q, category }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
  });
}

export function useConnections() {
  return useQuery({ queryKey: queryKeys.connections, queryFn: api.getConnections });
}

export function useAudit() {
  return useQuery({ queryKey: queryKeys.audit, queryFn: () => api.getAudit(8) });
}

/** Toda mutação muda conexões e/ou auditoria: invalidamos os dois caches. */
function useInvalidateAccount() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.connections }),
      queryClient.invalidateQueries({ queryKey: queryKeys.audit }),
    ]);
}

export function useRevokeConnection() {
  const invalidate = useInvalidateAccount();
  return useMutation({ mutationFn: api.revokeConnection, onSettled: invalidate });
}

export function usePerformAction() {
  const invalidate = useInvalidateAccount();
  return useMutation({
    mutationFn: ({ connectionId, action }: { connectionId: string; action: AgentAction }) =>
      api.performAction(connectionId, action),
    onSettled: invalidate,
  });
}

export function useCreateConnections() {
  const invalidate = useInvalidateAccount();
  return useMutation({
    mutationFn: (inputs: CreateConnectionInput[]) => Promise.all(inputs.map(api.createConnection)),
    onSettled: invalidate,
  });
}
