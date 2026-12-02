import type { Metadata } from "next";
import { OnboardingChoice } from "@/components/onboarding/OnboardingChoice";
import { UseCaseStep } from "@/components/onboarding/UseCaseStep";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Comece agora",
  description: "Escolha como usar o who.ia.br: conectar seu agente de IA às suas ferramentas ou oferecer conexões aos usuários do seu produto.",
};

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string | string[] }>;
}) {
  const { step } = await searchParams;

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-moss-soft blur-3xl" />
        <div className="absolute bottom-0 -left-40 size-[28rem] rounded-full bg-clay-soft/70 blur-3xl" />
      </div>

      <header className="border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between">
          <Logo />
          <Link href="/" className="text-sm text-ink-soft transition-colors hover:text-ink">
            Voltar ao site
          </Link>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="outline-none">
        {step === "use-case" ? <UseCaseStep /> : <OnboardingChoice />}
      </main>
    </div>
  );
}
