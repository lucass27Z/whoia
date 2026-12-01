import { SectionHeading } from "@/components/ui/SectionHeading";

const CARDS = [
  {
    tag: "dados",
    title: "Conteúdo não fica guardado",
    body: "A who.ia.br intermedeia a chamada e entrega a resposta ao agente. O conteúdo dos seus apps não é armazenado por nós.",
  },
  {
    tag: "runtime",
    title: "Escopo aplicado a cada chamada",
    body: "A permissão é verificada no servidor, em tempo de execução. Não depende do agente se comportar bem.",
  },
  {
    tag: "auditoria",
    title: "Trilha completa e exportável",
    body: "Consulte por agente, app e período, ou envie os eventos para o seu SIEM.",
  },
];

export function Trust() {
  return (
    <section id="seguranca" aria-labelledby="seguranca-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="seguranca-title" eyebrow="Segurança" title="Confiança vem da arquitetura, não de promessas." />

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {CARDS.map((card) => (
            <li key={card.title} className="rounded-2xl border border-line bg-card p-7">
              <span className="font-mono text-xs text-moss">[{card.tag}]</span>
              <h3 className="mt-5 font-serif text-2xl leading-tight">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-ink-soft">
          <span>✓ Pensado para a LGPD</span>
          <span>✓ Criptografia em trânsito e em repouso</span>
          <span>✓ Princípio do menor privilégio</span>
        </p>
      </div>
    </section>
  );
}
