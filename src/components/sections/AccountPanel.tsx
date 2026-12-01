"use client";

import clsx from "clsx";
import { useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useAudit, useConnections, usePerformAction, useRevokeConnection } from "@/hooks/queries";
import { findIntegration } from "@/lib/data/catalog";
import { ACCESS_LEVELS, ACTION_LABELS } from "@/lib/scope";
import type { AgentAction, AuditEvent, Connection } from "@/lib/types";

const ACTIONS: AgentAction[] = ["read", "write", "delete"];

const RESULT_STYLES: Record<AuditEvent["result"], { label: string; className: string }> = {
  allowed: { label: "200 permitido", className: "bg-moss-soft text-moss" },
  denied: { label: "403 negado", className: "bg-clay-soft text-clay" },
  system: { label: "sistema", className: "bg-paper-2 text-ink-soft" },
};

const timeFormatter = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

function ConnectionRow({ connection, onResult }: { connection: Connection; onResult: (message: string) => void }) {
  const integration = findIntegration(connection.integrationId);
  const perform = usePerformAction();
  const revoke = useRevokeConnection();
  const agent = connection.agents[0];

  const handleAction = (action: AgentAction) =>
    perform.mutate(
      { connectionId: connection.id, action },
      {
        onSuccess: ({ allowed }) =>
          onResult(
            `${agent} tentou ${ACTION_LABELS[action]} em ${connection.name}: ${allowed ? "permitido (200)" : "negado (403)"}.`,
          ),
        onError: (error) => onResult(error.message),
      },
    );

  const handleRevoke = () =>
    revoke.mutate(connection.id, {
      onSuccess: () => onResult(`Acesso de ${connection.name} revogado.`),
      onError: (error) => onResult(error.message),
    });

  return (
    <li className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <AppIcon name={connection.name} color={integration?.color ?? "#55574f"} />
        <div className="min-w-0">
          <p className="font-medium">{connection.name}</p>
          <p className="truncate font-mono text-xs text-ink-soft">{connection.label}</p>
          <p className="mt-1 text-xs text-ink-soft">
            <span className="font-medium text-ink">{ACCESS_LEVELS[connection.access].label}</span> · usado por{" "}
            {connection.agents.join(", ")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Simular chamadas em ${connection.name}`}>
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => handleAction(action)}
            disabled={perform.isPending}
            className="rounded-full border border-line px-3 py-1.5 font-mono text-xs hover:border-ink disabled:opacity-50"
          >
            {ACTION_LABELS[action]}
          </button>
        ))}
        <button
          type="button"
          onClick={handleRevoke}
          disabled={revoke.isPending}
          className="rounded-full bg-clay px-3 py-1.5 font-mono text-xs text-white hover:bg-ink disabled:opacity-50"
          aria-label={`Revogar acesso de ${connection.name}`}
        >
          revogar
        </button>
      </div>
    </li>
  );
}

function AuditLog() {
  const { data, isPending, isError } = useAudit();

  return (
    <section aria-labelledby="auditoria-title" className="rounded-2xl border border-line bg-ink p-5 text-paper sm:p-6">
      <h3 id="auditoria-title" className="font-mono text-xs tracking-wider text-paper/70 uppercase">
        Trilha de auditoria
      </h3>
      {isPending && <p className="mt-4 text-sm text-paper/60">Carregando eventos…</p>}
      {isError && <p className="mt-4 text-sm text-clay-soft">Não foi possível carregar a auditoria.</p>}
      {data && (
        <ol className="mt-4 space-y-3">
          {data.map((event) => {
            const style = RESULT_STYLES[event.result];
            return (
              <li key={event.id} className="flex items-start justify-between gap-3 border-b border-paper/10 pb-3 text-sm last:border-0">
                <div>
                  <p>
                    <span className="font-medium">{event.agent}</span>
                    <span className="text-paper/60"> → {event.app}</span>
                  </p>
                  <p className="font-mono text-xs text-paper/60">
                    {event.action} · <time dateTime={event.at}>{timeFormatter.format(new Date(event.at))}</time>
                  </p>
                </div>
                <span className={clsx("shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.7rem]", style.className)}>
                  {style.label}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export function AccountPanel() {
  const { data: connections, isPending, isError, refetch } = useConnections();
  const [message, setMessage] = useState("");

  return (
    <section id="conta" aria-labelledby="conta-title" className="pb-20 sm:pb-28">
      <div className="container-page">
        <SectionHeading id="conta-title" eyebrow="Demonstração ao vivo" title="Uma conta. Todos os agentes. Nenhuma chave solta.">
          Este painel conversa com uma API REST de verdade (rotas do Next.js). Simule chamadas dos agentes
          e veja o escopo sendo aplicado e registrado.
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h3 className="font-medium">Sua conta who.ia.br</h3>
              <span className="font-mono text-xs text-ink-soft">
                {connections ? `${connections.length} conexões` : "…"}
              </span>
            </div>

            {isPending && (
              <ul aria-hidden className="divide-y divide-line">
                {[0, 1, 2].map((i) => (
                  <li key={i} className="flex items-center gap-3 p-5">
                    <span className="size-10 animate-pulse rounded-lg bg-paper-2" />
                    <span className="h-4 w-40 animate-pulse rounded bg-paper-2" />
                  </li>
                ))}
              </ul>
            )}

            {isError && (
              <div className="p-5 text-sm">
                <p>Não foi possível carregar suas conexões.</p>
                <button type="button" onClick={() => refetch()} className="mt-2 font-medium text-moss underline">
                  Tentar novamente
                </button>
              </div>
            )}

            {connections && connections.length === 0 && (
              <p className="p-5 text-sm text-ink-soft">
                Nenhuma conexão ativa. Use o <a href="#consentimento" className="text-moss underline">fluxo de consentimento</a> para criar uma.
              </p>
            )}

            {connections && connections.length > 0 && (
              <ul className="divide-y divide-line">
                {connections.map((connection) => (
                  <ConnectionRow key={connection.id} connection={connection} onResult={setMessage} />
                ))}
              </ul>
            )}

            <p role="status" aria-live="polite" className="min-h-12 border-t border-line bg-paper-2/60 px-5 py-3.5 font-mono text-xs text-ink-soft">
              {message || "Clique em leitura, escrita ou exclusão para simular um agente."}
            </p>
          </div>

          <AuditLog />
        </div>
      </div>
    </section>
  );
}
