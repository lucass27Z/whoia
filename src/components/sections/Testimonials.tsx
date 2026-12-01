import { SectionHeading } from "@/components/ui/SectionHeading";

/** Depoimentos fictícios, apenas para demonstração do layout. */
const QUOTES = [
  {
    quote: "Paramos de espalhar tokens pelos agentes. Hoje cada um tem só o que precisa, e a revogação leva um clique.",
    name: "Marina Couto",
    role: "CTO, Ventura Labs",
  },
  {
    quote: "A trilha de auditoria fechou a conversa com o jurídico. Dá para mostrar exatamente o que o agente fez.",
    name: "Rafael Antunes",
    role: "Head de Segurança, Porto Dados",
  },
  {
    quote: "Integrar o Conectar levou uma tarde. O fluxo de consentimento já vem pronto e acessível.",
    name: "Júlia Martins",
    role: "Dev front-end, Arara Apps",
  },
  {
    quote: "O catálogo verificado reduziu muito as chamadas erradas dos nossos agentes de atendimento.",
    name: "Pedro Lins",
    role: "Eng. de IA, Cerrado Tech",
  },
];

export function Testimonials() {
  return (
    <section aria-labelledby="depoimentos-title" className="bg-paper-2/50 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="depoimentos-title" eyebrow="Quem já usa" title="Entregar as chaves do jeito certo." align="center" />

        <figure className="mx-auto mt-12 max-w-3xl text-center">
          <blockquote className="font-serif text-3xl leading-snug text-balance sm:text-4xl">
            “Antes, cada agente novo era uma reunião de segurança. Agora é uma concessão com escopo e prazo.”
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink-soft">
            <span className="font-medium text-ink">Bianca Rocha</span> · Diretora de Engenharia, Ipê Software
          </figcaption>
        </figure>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {QUOTES.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-card p-6">
                <blockquote className="flex-1 text-sm leading-relaxed">“{item.quote}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="block font-medium">{item.name}</span>
                  <span className="text-ink-soft">{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-ink-soft">Depoimentos ilustrativos, para fins de demonstração.</p>
      </div>
    </section>
  );
}
