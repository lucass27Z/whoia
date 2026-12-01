import { Arrow, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CODE = `import { ConnectButton } from "@who-ia/react";

export function Integracoes() {
  return (
    <ConnectButton
      clientId={process.env.NEXT_PUBLIC_WHO_CLIENT_ID}
      scopes={["gmail:read", "calendar:write"]}
      onConnected={(conexao) => salvar(conexao.id)}
    />
  );
}`;

const STEPS = [
  { title: "Um botão no front", body: "Componente React pronto, acessível e com o visual do seu produto." },
  { title: "Duas rotas no back", body: "Uma para iniciar o fluxo, outra para receber o callback." },
  { title: "OAuth 2.1 com PKCE", body: "Tokens, renovação e revogação ficam com a gente." },
];

export function Builders() {
  return (
    <section id="desenvolvedores" aria-labelledby="dev-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-page grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading id="dev-title" eyebrow="Para quem constrói" title="Coloque o Conectar no seu produto. De graça.">
            Seus usuários continuam donos das conexões; seu produto recebe só o escopo que eles aprovarem.
          </SectionHeading>

          <ol className="mt-10 space-y-6">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line font-mono text-xs">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#consentimento">
              Conectar para devs <Arrow />
            </ButtonLink>
            <ButtonLink href="#integracoes" variant="secondary">
              Ler o guia rápido
            </ButtonLink>
          </div>
        </div>

        <figure className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-ink shadow-xl shadow-ink/10">
            <div className="flex items-center justify-between border-b border-paper/10 px-5 py-3">
              <span className="font-mono text-xs text-paper/60">app/integracoes/page.tsx</span>
              <span className="rounded-full bg-paper/10 px-2 py-0.5 font-mono text-[0.65rem] text-paper/70">TSX</span>
            </div>
            <pre className="overflow-x-auto p-5 text-[0.8rem] leading-relaxed text-paper" tabIndex={0}>
              <code>{CODE}</code>
            </pre>
          </div>
          <figcaption className="mt-3 text-sm text-ink-soft">Exemplo ilustrativo do SDK de conexão.</figcaption>
        </figure>
      </div>
    </section>
  );
}
