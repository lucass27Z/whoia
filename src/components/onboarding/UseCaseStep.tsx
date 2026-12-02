"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { Arrow, Button, ButtonLink } from "@/components/ui/Button";
import { useCreateConnections } from "@/hooks/queries";
import { findIntegration } from "@/lib/data/catalog";

const STEPS = ["Seus apps", "Veja funcionando"] as const;

const GUARANTEES = [
  "Controle o acesso até o nível de cada ação",
  "Revogue o acesso quando quiser",
  "Leva uns 30 segundos",
];

const STARTER_APPS = [
  {
    id: "gmail",
    description: "Organize a caixa de entrada, ache qualquer conversa, rascunhe respostas",
    prompts: [
      "Quais e-mails precisam da minha atenção hoje?",
      "Ache minha última conversa com a Priya.",
      "Rascunhe respostas para os e-mails que estão esperando retorno.",
    ],
  },
  {
    id: "github",
    description: "Acompanhe mudanças nos repositórios, issues e pull requests",
    prompts: [
      "O que mudou no repositório desde ontem?",
      "Quais PRs estão esperando minha revisão?",
      "Resuma as issues abertas com o rótulo bug.",
    ],
  },
  {
    id: "google-calendar",
    description: "Veja seu dia, encontre horários livres, marque reuniões",
    prompts: [
      "Como está minha agenda hoje?",
      "Ache 30 minutos livres com o time na quinta.",
      "Marque uma reunião com a Ana amanhã às 10h.",
    ],
  },
] as const;

type StarterId = (typeof STARTER_APPS)[number]["id"];

function StepIndicator() {
  return (
    <ol aria-label="Etapas" className="flex items-center justify-center gap-5 text-sm">
      {STEPS.map((step, index) => {
        const current = index === 0;
        return (
          <li key={step} aria-current={current ? "step" : undefined} className="flex items-center gap-2">
            <span
              aria-hidden
              className={clsx("size-2 rounded-full", current ? "bg-moss" : "border border-line bg-transparent")}
            />
            <span className={current ? "text-ink" : "text-ink-soft"}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={clsx("size-4 shrink-0 text-ink-soft transition-transform", open && "rotate-180")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UseCaseStep() {
  const [openId, setOpenId] = useState<StarterId>("gmail");
  const [connected, setConnected] = useState<StarterId[]>([]);
  const [error, setError] = useState<string | null>(null);
  const createConnections = useCreateConnections();

  const handleConnect = (id: StarterId) => {
    setError(null);
    createConnections.mutate([{ integrationId: id, access: "read_write", agents: ["claude"], label: "pessoal" }], {
      onSuccess: () => setConnected((current) => (current.includes(id) ? current : [...current, id])),
      onError: (mutationError) => setError(mutationError.message),
    });
  };

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
        <div className="border-b border-line px-6 py-4">
          <StepIndicator />
        </div>

        <div className="border-b border-line px-6 py-6 sm:px-8">
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            <span aria-hidden>←</span> Voltar ao início
          </Link>
          <p className="eyebrow mt-3">Passo 1 de 2</p>
          <h1 className="mt-1 font-serif text-4xl tracking-tight">Conecte seu primeiro app</h1>
        </div>

        <div className="grid md:grid-cols-[17rem_1fr]">
          <ul className="space-y-3 border-b border-line px-6 py-6 text-sm text-ink-soft sm:px-8 md:border-r md:border-b-0">
            {GUARANTEES.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="text-moss">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="bg-paper/60 px-6 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-mono text-xs tracking-[0.08em] text-ink-soft uppercase">
                A maioria começa por um destes
              </h2>
              <ButtonLink href="/#integracoes" variant="secondary" size="sm">
                Ver todos os apps <Arrow />
              </ButtonLink>
            </div>

            <ul className="mt-5 space-y-3">
              {STARTER_APPS.map((app) => {
                const integration = findIntegration(app.id);
                const name = integration?.name ?? app.id;
                const open = openId === app.id;
                const isConnected = connected.includes(app.id);
                const panelId = `app-${app.id}-detalhes`;
                const pending = createConnections.isPending && createConnections.variables?.[0]?.integrationId === app.id;

                return (
                  <li
                    key={app.id}
                    className={clsx(
                      "rounded-xl border bg-card transition-colors",
                      open ? "border-ink/20 shadow-sm" : "border-line hover:border-ink/20",
                    )}
                  >
                    <div className="flex items-center gap-3 p-4 sm:p-5">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenId(app.id)}
                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                      >
                        <AppIcon name={name} color={integration?.color ?? "#55574f"} />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{name}</span>
                          <span className="block text-sm text-ink-soft">{app.description}</span>
                        </span>
                        {!open && <Chevron open={false} />}
                      </button>

                      {open &&
                        (isConnected ? (
                          <span className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-moss-soft px-4 text-sm font-medium text-moss">
                            ✓ Conectado
                          </span>
                        ) : (
                          <Button
                            size="sm"
                            className="shrink-0 bg-moss hover:bg-ink"
                            disabled={pending}
                            onClick={() => handleConnect(app.id)}
                          >
                            {pending ? "Conectando…" : `Conectar ${name}`}
                          </Button>
                        ))}
                    </div>

                    <div id={panelId} hidden={!open} className="px-4 pb-5 sm:px-5 sm:pl-[4.75rem]">
                      <p className="text-sm font-medium">Depois de conectar, seu agente consegue:</p>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
                        {app.prompts.map((prompt) => (
                          <li key={prompt} className="flex gap-2">
                            <span aria-hidden>→</span>“{prompt}”
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div aria-live="polite" className="mt-4 min-h-6 text-sm">
              {error && <p className="text-clay">{error}</p>}
              {!error && connected.length > 0 && (
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-moss">
                    {connected.length} {connected.length === 1 ? "app conectado" : "apps conectados"}.
                  </span>
                  <ButtonLink href="/#conta" size="sm">
                    Continuar <Arrow />
                  </ButtonLink>
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4 text-xs text-ink-soft sm:flex-row sm:justify-between">
              <p>Credenciais criptografadas, isoladas por workspace e revogáveis a qualquer momento.</p>
              <p className="font-mono">1.000+ plataformas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
