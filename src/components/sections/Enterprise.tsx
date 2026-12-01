import { Arrow, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURES = [
  "SSO e provisionamento via SCIM",
  "Políticas de escopo por equipe",
  "Retenção de auditoria configurável",
  "Hospedagem em região brasileira",
];

export function Enterprise() {
  return (
    <section id="empresas" aria-labelledby="empresas-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-moss px-6 py-14 text-paper sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-paper/5" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <SectionHeading id="empresas-title" eyebrow="Para empresas" title="Todos os agentes da empresa. Uma conexão sob controle." tone="light">
                Para times de segurança e compliance que precisam liberar agentes sem perder visibilidade.
              </SectionHeading>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#empresas" variant="light">
                  Falar com vendas <Arrow />
                </ButtonLink>
                <ButtonLink href="#seguranca" className="border border-paper/30 text-paper hover:bg-paper/10" variant="ghost">
                  who.ia.br para Empresas
                </ButtonLink>
              </div>
            </div>
            <ul className="space-y-3 text-sm">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex gap-3 border-b border-paper/15 pb-3">
                  <span aria-hidden className="text-clay-soft">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
