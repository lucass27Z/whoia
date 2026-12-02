"use client";

import clsx from "clsx";
import { useState } from "react";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { AppIcon } from "@/components/ui/AppIcon";

const AGENTS = ["Claude Code", "ChatGPT", "Cursor", "Gemini CLI"] as const;
type Agent = (typeof AGENTS)[number];

const INBOX = [
  { subject: "Re: Nota fiscal do 3º tri", from: "Sara", time: "9:12" },
  { subject: "Notas da daily", from: "Dev", time: "8:47" },
  { subject: "Fatura da nuvem", from: "financeiro@", time: "7:30" },
];

const CONNECT_APPS = [
  { name: "Gmail", color: "#b9442f" },
  { name: "Slack", color: "#5b2d5e" },
  { name: "Notion", color: "#2b2b2b" },
  { name: "Stripe", color: "#5146b8" },
];

function AgentPreview() {
  const [agent, setAgent] = useState<Agent>("Claude Code");

  return (
    <div className="rounded-xl border border-ink/10 bg-ink p-4 font-mono text-[0.72rem] text-paper">
      <div className="flex items-center justify-between gap-2">
        <span className="text-paper/50">{agent} · MCP</span>
        <span aria-hidden className="text-paper/40">&gt;_</span>
      </div>
      <p className="mt-3 text-paper/90">“O que tem na minha caixa de entrada hoje?”</p>
      <p className="mt-2">
        <span className="rounded bg-moss-soft px-1.5 py-0.5 text-moss">GET</span>{" "}
        <span className="text-paper/70">gmail/messages?maxResults=3</span>
      </p>
      <ul className="mt-2 space-y-1 border-l border-paper/15 pl-3">
        {INBOX.map((message) => (
          <li key={message.subject} className="flex justify-between gap-3">
            <span className="truncate">{message.subject}</span>
            <span className="shrink-0 text-paper/50">
              {message.from} · {message.time}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-clay-soft">Você tem 3 mensagens novas. A da nota fiscal parece urgente.</p>

      <div role="group" aria-label="Escolher agente de exemplo" className="mt-4 flex flex-wrap gap-1.5">
        {AGENTS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={agent === name}
            onClick={() => setAgent(name)}
            className={clsx(
              "rounded-full border px-2.5 py-1 font-sans text-[0.7rem] transition-colors",
              agent === name
                ? "border-paper bg-paper text-ink"
                : "border-paper/20 text-paper/70 hover:border-paper/50 hover:text-paper",
            )}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="rounded-xl border border-line bg-paper p-4">
      <div className="rounded-lg border border-line bg-card p-3">
        <p className="text-sm font-medium">Conecte seus apps</p>
        <ul className="mt-3 flex gap-2">
          {CONNECT_APPS.map((app) => (
            <li key={app.name}>
              <AppIcon name={app.name} color={app.color} size="sm" />
              <span className="sr-only">{app.name}</span>
            </li>
          ))}
          <li className="flex size-7 items-center justify-center rounded-lg border border-dashed border-line font-mono text-[0.6rem] text-ink-soft">
            +1k
          </li>
        </ul>
      </div>
      <p className="mt-3 font-mono text-[0.72rem] text-ink-soft">
        &lt;ConnectButton /&gt; · @who-ia/react
      </p>
      <ol className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
        {["Clique", "Escolha os apps", "Você age por eles"].map((step, index, steps) => (
          <li key={step} className="flex items-center gap-1.5">
            <span className="rounded-full bg-moss-soft px-2.5 py-1 text-moss">{step}</span>
            {index < steps.length - 1 && (
              <span aria-hidden className="text-ink-soft">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

interface OptionCardProps {
  id: string;
  title: string;
  description: string;
  preview: React.ReactNode;
  footnote: string;
  href: string;
}

function OptionCard({ id, title, description, preview, footnote, href }: OptionCardProps) {
  return (
    <article
      aria-labelledby={id}
      className="flex flex-col rounded-2xl border border-line bg-card p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-ink/5 sm:p-7"
    >
      <h2 id={id} className="font-serif text-3xl leading-tight tracking-tight text-balance">
        {title}
      </h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft text-pretty">{description}</p>
      <div className="mt-6 flex-1">{preview}</div>
      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-ink-soft">{footnote}</p>
        <ButtonLink href={href} aria-describedby={id}>
          Começar <Arrow />
        </ButtonLink>
      </div>
    </article>
  );
}

export function OnboardingChoice() {
  return (
    <div className="container-page py-14 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Uma camada de conexão. Todo agente, toda ferramenta.</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl">
          Boas-vindas ao who. <em className="text-moss">O que você veio fazer?</em>
        </h1>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <OptionCard
          id="opcao-agente"
          title="Conectar meu agente de IA às minhas ferramentas"
          description="Dê ao Claude, ChatGPT, Cursor ou qualquer agente acesso seguro ao Gmail, Agenda, Notion e mais de 1.000 apps."
          preview={<AgentPreview />}
          footnote="2 minutos · você controla cada permissão"
          href="/onboarding?step=use-case"
        />
        <OptionCard
          id="opcao-produto"
          title="Deixar meus usuários conectarem as ferramentas deles ao meu produto"
          description="Coloque um botão Conectar no seu produto para seus usuários ligarem os próprios apps. Seu produto age neles, dentro das permissões que cada usuário aprovar."
          preview={<ProductPreview />}
          footnote="1 componente · 1.000+ apps · sem OAuth para construir"
          href="/#desenvolvedores"
        />
      </div>
    </div>
  );
}
