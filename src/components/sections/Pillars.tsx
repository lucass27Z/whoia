import { SectionHeading } from "@/components/ui/SectionHeading";

const PILLARS = [
  {
    title: "A conexão é sua",
    body: "As credenciais ficam na sua conta — não no agente, nem no app. Troque de agente sem reconectar nada.",
    href: "#conta",
    cta: "Ver a conta",
  },
  {
    title: "Escopo por ação",
    body: "Permissões por agente, por app e por ação. Qualquer chamada fora do que foi concedido recebe 403.",
    href: "#conta",
    cta: "Testar uma chamada",
  },
  {
    title: "Tudo fica registrado",
    body: "Cada ação gera um registro: qual agente, em qual app, o que tentou fazer e qual foi o resultado.",
    href: "#seguranca",
    cta: "Como auditamos",
  },
  {
    title: "Conhecimento verificado",
    body: "Um catálogo aberto de ferramentas testadas, para o agente parar de adivinhar endpoints.",
    href: "#integracoes",
    cta: "Explorar catálogo",
  },
];

export function Pillars() {
  return (
    <section id="produto" aria-labelledby="produto-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="produto-title" eyebrow="Como funciona" title="Quatro garantias de uma conexão que é sua." />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => (
            <li key={pillar.title} className="flex flex-col bg-card p-6 sm:p-7">
              <span className="font-mono text-xs text-clay">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-serif text-2xl leading-tight">{pillar.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{pillar.body}</p>
              <a href={pillar.href} className="mt-6 text-sm font-medium text-moss underline-offset-4 hover:underline">
                {pillar.cta} →
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
