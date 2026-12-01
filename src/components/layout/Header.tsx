"use client";

import { useEffect, useId, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NAV_ITEMS } from "./nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Acessibilidade: Esc fecha o menu mobile; navegar para outra âncora
  // (ex.: botão voltar do navegador) também fecha.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm text-ink-soft">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href="#conta" variant="ghost" size="sm">
            Entrar
          </ButtonLink>
          <ButtonLink href="#consentimento" size="sm">
            Conectar grátis
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <nav id={menuId} aria-label="Principal (mobile)" hidden={!open} className="border-t border-line md:hidden">
        <ul className="container-page flex flex-col py-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block py-3 text-lg">
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3 pb-2">
            <ButtonLink href="#consentimento" className="w-full" onClick={() => setOpen(false)}>
              Conectar grátis
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
