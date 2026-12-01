import { SectionHeading } from "@/components/ui/SectionHeading";

const AGENTS = ["Claude", "ChatGPT", "Codex", "Agente interno"];
const APPS = [
  { name: "Gmail", scope: "ler/escrever" },
  { name: "Stripe", scope: "só leitura" },
  { name: "Linear", scope: "acesso total" },
];
const PROBLEMS = [
  "Senha compartilhada no chat do time",
  "Token colado no .env de cada agente",
  "Permissão total por padrão",
  "Nenhum registro do que foi feito",
];

function Chip({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "danger" | "ok" }) {
  const tones = {
    neutral: "border-line bg-card text-ink",
    danger: "border-clay/40 bg-clay-soft text-clay",
    ok: "border-moss/30 bg-moss-soft text-moss",
  };
  return <span className={`rounded-full border px-3 py-1 font-mono text-xs ${tones[tone]}`}>{children}</span>;
}

export function Problem() {
  return (
    <section aria-labelledby="problema-title" className="border-y border-line bg-paper-2/50 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="problema-title" eyebrow="O jeito antigo" title="Todo agente precisa de acesso. O problema é como ele recebe.">
          Hoje, entregar trabalho a um agente costuma significar entregar as chaves de tudo — sem limite,
          sem prazo e sem histórico.
        </SectionHeading>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <h3 className="font-mono text-xs tracking-wider text-clay uppercase">Antes</h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {AGENTS.map((agent) => (
                <Chip key={agent}>{agent}</Chip>
              ))}
            </div>
            <div aria-hidden className="my-5 h-10 border-l-2 border-dashed border-clay/50 ml-6" />
            <Chip tone="danger">token mestre · sem escopo</Chip>
            <div aria-hidden className="my-5 h-10 border-l-2 border-dashed border-clay/50 ml-6" />
            <div className="flex flex-wrap gap-2">
              {APPS.map((app) => (
                <Chip key={app.name}>{app.name} · tudo</Chip>
              ))}
            </div>
            <ul className="mt-8 space-y-2 text-sm text-ink-soft">
              {PROBLEMS.map((problem) => (
                <li key={problem} className="flex gap-2">
                  <span aria-hidden className="text-clay">✕</span>
                  {problem}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-moss/25 bg-card p-6 sm:p-8">
            <h3 className="font-mono text-xs tracking-wider text-moss uppercase">Com who.ia.br</h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {AGENTS.map((agent) => (
                <Chip key={agent}>{agent}</Chip>
              ))}
            </div>
            <div aria-hidden className="my-5 h-10 border-l-2 border-moss/50 ml-6" />
            <Chip tone="ok">sua conta who · concessões por agente</Chip>
            <div aria-hidden className="my-5 h-10 border-l-2 border-moss/50 ml-6" />
            <div className="flex flex-wrap gap-2">
              {APPS.map((app) => (
                <Chip key={app.name} tone="ok">
                  {app.name} · {app.scope}
                </Chip>
              ))}
            </div>
            <ul className="mt-8 space-y-2 text-sm text-ink-soft">
              {[
                "Credenciais ficam na sua conta",
                "Cada agente recebe só o necessário",
                "Revogação instantânea, por agente",
                "Toda ação registrada na auditoria",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="text-moss">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
