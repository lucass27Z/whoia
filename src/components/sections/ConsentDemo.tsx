"use client";

import clsx from "clsx";
import { useMemo, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCreateConnections } from "@/hooks/queries";
import { findIntegration } from "@/lib/data/catalog";
import { ACCESS_LEVELS, ACCESS_ORDER } from "@/lib/scope";
import { CONSENT_APPS, enabledGrants, useConsentStore } from "@/store/consent-store";

const CLIENT_APP = "Lumen CRM";

export function ConsentDemo() {
  const grants = useConsentStore((state) => state.grants);
  const toggle = useConsentStore((state) => state.toggle);
  const setAccess = useConsentStore((state) => state.setAccess);
  const reset = useConsentStore((state) => state.reset);

  const selected = useMemo(() => enabledGrants(grants), [grants]);
  const createConnections = useCreateConnections();
  const [feedback, setFeedback] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const handleAuthorize = () => {
    setFeedback(null);
    createConnections.mutate(
      selected.map((grant) => ({ ...grant, agents: [CLIENT_APP], label: "lumen" })),
      {
        onSuccess: (created) => {
          setFeedback({
            tone: "ok",
            text: `${created.length} ${created.length === 1 ? "conexão criada" : "conexões criadas"}. Veja no painel da sua conta.`,
          });
          reset();
        },
        onError: (error) => setFeedback({ tone: "error", text: error.message }),
      },
    );
  };

  return (
    <section id="consentimento" aria-labelledby="consent-title" className="bg-paper-2/50 py-20 sm:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading id="consent-title" eyebrow="O que seu usuário vê" title="Consentimento claro, escopo por app.">
          Cada app pode ganhar um nível de acesso diferente. Ao autorizar, as conexões são criadas via
          <span className="font-mono text-base"> POST /api/connections</span> e aparecem no painel acima.
        </SectionHeading>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleAuthorize();
          }}
          className="rounded-3xl border border-line bg-card p-5 shadow-xl shadow-ink/5 sm:p-7"
          aria-describedby="consent-summary"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-ink-soft">Etapa 4 de 4</span>
            <span aria-hidden className="flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="h-1 w-6 rounded-full bg-moss" />
              ))}
            </span>
          </div>
          <h3 className="mt-4 font-serif text-3xl leading-tight">
            {CLIENT_APP} quer acessar suas ferramentas
          </h3>
          <p className="mt-2 text-sm text-ink-soft">Escolha o que liberar. Você pode mudar ou revogar depois.</p>

          <ul className="mt-6 space-y-3">
            {CONSENT_APPS.map((app) => {
              const grant = grants[app.integrationId];
              const integration = findIntegration(app.integrationId);
              const checkboxId = `consent-${app.integrationId}`;

              return (
                <li
                  key={app.integrationId}
                  className={clsx(
                    "rounded-2xl border p-4 transition-colors",
                    grant.enabled ? "border-moss/40 bg-moss-soft/40" : "border-line",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <AppIcon name={app.name} color={integration?.color ?? "#55574f"} size="sm" />
                    <label htmlFor={checkboxId} className="flex-1 cursor-pointer">
                      <span className="block font-medium">{app.name}</span>
                      <span className="block text-xs text-ink-soft">{app.purpose}</span>
                    </label>
                    <input
                      id={checkboxId}
                      type="checkbox"
                      checked={grant.enabled}
                      onChange={() => toggle(app.integrationId)}
                      className="size-5 accent-moss"
                    />
                  </div>

                  <fieldset disabled={!grant.enabled} className="mt-3 disabled:opacity-50">
                    <legend className="sr-only">Nível de acesso para {app.name}</legend>
                    <div className="flex flex-wrap gap-1.5">
                      {ACCESS_ORDER.map((level) => (
                        <label
                          key={level}
                          className={clsx(
                            "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-clay",
                            grant.access === level
                              ? "border-ink bg-ink text-paper"
                              : "border-line bg-card hover:border-ink/50",
                          )}
                        >
                          <input
                            type="radio"
                            name={`access-${app.integrationId}`}
                            value={level}
                            checked={grant.access === level}
                            onChange={() => setAccess(app.integrationId, level)}
                            className="sr-only"
                          />
                          {ACCESS_LEVELS[level].label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </li>
              );
            })}
          </ul>

          <p id="consent-summary" className="mt-5 text-sm text-ink-soft">
            {selected.length === 0
              ? "Nenhum app selecionado."
              : `Você está liberando ${selected.length} ${selected.length === 1 ? "app" : "apps"} para ${CLIENT_APP}.`}
          </p>

          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={reset}>
              Restaurar
            </Button>
            <Button type="submit" disabled={selected.length === 0 || createConnections.isPending}>
              {createConnections.isPending ? "Autorizando…" : "Autorizar acesso"}
            </Button>
          </div>

          <p
            role="status"
            aria-live="polite"
            className={clsx("mt-4 min-h-5 text-sm", feedback?.tone === "error" ? "text-clay" : "text-moss")}
          >
            {feedback?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
