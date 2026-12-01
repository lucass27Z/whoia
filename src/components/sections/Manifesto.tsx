import { Arrow, ButtonLink } from "@/components/ui/Button";

export function Manifesto() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="pb-24 sm:pb-32">
      <div className="container-page text-center">
        <p className="eyebrow">Manifesto</p>
        <h2 id="manifesto-title" className="mx-auto mt-4 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl">
          Entregue trabalho real aos agentes. <em className="text-moss">De olhos abertos.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
          Acreditamos que autonomia e controle não são opostos. Agentes melhores começam com acessos mais
          honestos.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="#consentimento">
            Começar agora <Arrow />
          </ButtonLink>
          <ButtonLink href="#produto" variant="secondary">
            No que acreditamos
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
