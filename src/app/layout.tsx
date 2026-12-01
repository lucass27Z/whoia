import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://who.ia.br"),
  title: {
    default: "who.ia.br | A camada de confiança para agentes de IA",
    template: "%s | who.ia.br",
  },
  description:
    "Conecte suas ferramentas uma vez, numa conta que é sua. Dê a cada agente de IA só o acesso necessário, audite cada ação e revogue em um clique.",
  openGraph: {
    title: "who.ia.br — Seus agentes trabalham. Você decide até onde.",
    description: "Conexões com escopo, auditoria completa e revogação instantânea para agentes de IA.",
    url: "https://who.ia.br",
    siteName: "who.ia.br",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f2eb",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Pular para o conteúdo
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
