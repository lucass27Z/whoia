import { Logo } from "@/components/ui/Logo";

const COLUMNS = [
  {
    title: "Produto",
    links: [
      { href: "#produto", label: "Como funciona" },
      { href: "#integracoes", label: "Integrações" },
      { href: "#seguranca", label: "Segurança" },
    ],
  },
  {
    title: "Desenvolvedores",
    links: [
      { href: "#desenvolvedores", label: "Guia rápido" },
      { href: "#desenvolvedores", label: "SDK do Conectar" },
      { href: "#integracoes", label: "Catálogo aberto" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { href: "#manifesto", label: "Manifesto" },
      { href: "#empresas", label: "Para empresas" },
      { href: "#empresas", label: "Fale com vendas" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2/60">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            A camada de confiança entre pessoas, agentes de IA e os apps que eles usam.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-mono text-xs tracking-wider text-ink uppercase">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ink-soft sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} who.ia.br. Projeto de demonstração.</p>
          <p className="font-mono">feito por <a href="https://github.com/lucass27Z" target="_blank" rel="noopener noreferrer">Luis Lucas</a></p>
        </div>
      </div>
    </footer>
  );
}
