import { Arrow, ButtonLink } from "@/components/ui/Button";

const TERMINAL_LINES = [
  { label: "live::gmail::trabalho", scope: "ler/escrever", agents: "claude, chatgpt" },
  { label: "live::stripe::financeiro", scope: "só leitura", agents: "claude" },
  { label: "live::linear::produto", scope: "acesso total", agents: "codex" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Fundo decorativo: "terreno" em gradientes suaves */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-moss-soft blur-3xl" />
        <div className="absolute top-64 -left-40 size-[28rem] rounded-full bg-clay-soft/70 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-14 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
        <div>
          <p className="eyebrow">A camada de confiança para agentes de IA</p>
          <h1
            id="hero-title"
            className="mt-5 font-serif text-[3.25rem] leading-[0.98] tracking-tight text-balance sm:text-7xl lg:text-[5.25rem]"
          >
            Seus agentes trabalham. <em className="text-moss">Você decide</em> até onde.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty">
            Conecte suas ferramentas uma única vez, numa conta que é sua. Aponte qualquer agente para
            elas, defina o que cada um pode tocar e revogue tudo com um clique.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#consentimento">
              Conectar grátis <Arrow />
            </ButtonLink>
            <ButtonLink href="#conta" variant="secondary">
              Ver o escopo funcionando
            </ButtonLink>
          </div>
        </div>

        <figure className="rounded-2xl border border-ink/10 bg-ink p-5 font-mono text-[0.8rem] text-paper shadow-2xl shadow-ink/20 sm:p-6">
          <div aria-hidden className="mb-4 flex gap-1.5">
            <span className="size-2.5 rounded-full bg-clay" />
            <span className="size-2.5 rounded-full bg-paper/30" />
            <span className="size-2.5 rounded-full bg-paper/30" />
          </div>
          <p className="text-paper/60">$ who conexoes listar</p>
          <p className="mt-3">who::conta ─ você</p>
          <ul className="mt-1 space-y-2">
            {TERMINAL_LINES.map((line, index) => (
              <li key={line.label} className="grid grid-cols-[auto_1fr] gap-x-2">
                <span aria-hidden className="text-paper/40">
                  {index === TERMINAL_LINES.length - 1 ? "└─" : "├─"}
                </span>
                <span>
                  <span className="text-moss-soft">{line.label}</span>
                  <span className="block text-paper/60">
                    {line.scope} · {line.agents}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-paper/60">$ who revogar live::stripe::financeiro</p>
          <p className="text-clay-soft">✓ acesso revogado em 112 ms · registrado na auditoria</p>
          <figcaption className="sr-only">
            Exemplo de terminal listando três conexões com escopos diferentes e uma revogação.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
