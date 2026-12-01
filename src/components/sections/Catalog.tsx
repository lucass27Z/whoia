"use client";

import clsx from "clsx";
import { useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useIntegrations } from "@/hooks/queries";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { formatNumber } from "@/lib/integrations";

export function Catalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 250);
  const { data, isPending, isError, isFetching, refetch } = useIntegrations(debouncedSearch, category);

  return (
    <section id="integracoes" aria-labelledby="catalogo-title" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="catalogo-title" eyebrow="Conhecimento verificado" title="Agentes param de chutar.">
            Um catálogo aberto de ferramentas verificadas: cada ação documentada, testada e versionada.
          </SectionHeading>

          <dl className="grid grid-cols-2 gap-6 lg:text-right">
            <div>
              <dt className="text-sm text-ink-soft">ferramentas verificadas</dt>
              <dd className="font-serif text-4xl">{data ? formatNumber(data.totalTools) : "—"}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">plataformas</dt>
              <dd className="font-serif text-4xl">{data ? formatNumber(data.catalogSize) : "—"}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          <div className="relative max-w-md">
            <label htmlFor="busca-integracao" className="sr-only">
              Buscar integração
            </label>
            <input
              id="busca-integracao"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar: HubSpot, pagamentos, agenda…"
              className="h-12 w-full rounded-full border border-line bg-card px-5 pr-12 text-[0.95rem] placeholder:text-ink-soft/70 focus:border-ink focus:outline-none"
              autoComplete="off"
            />
            {isFetching && (
              <span aria-hidden className="absolute top-1/2 right-5 size-4 -translate-y-1/2 animate-spin rounded-full border-2 border-line border-t-moss" />
            )}
          </div>

          <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
            {["", ...(data?.categories ?? [])].map((cat) => (
              <button
                key={cat || "todas"}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={clsx(
                  "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                  category === cat ? "border-ink bg-ink text-paper" : "border-line bg-card hover:border-ink/50",
                )}
              >
                {cat || "Todas"}
              </button>
            ))}
          </div>
        </div>

        <p role="status" aria-live="polite" className="mt-6 text-sm text-ink-soft">
          {data && `${data.total} ${data.total === 1 ? "integração encontrada" : "integrações encontradas"}`}
        </p>

        {isPending && (
          <ul aria-hidden className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <li key={i} className="h-[4.5rem] animate-pulse rounded-xl bg-paper-2" />
            ))}
          </ul>
        )}

        {isError && (
          <div className="mt-4 text-sm">
            <p>Não foi possível carregar o catálogo.</p>
            <button type="button" onClick={() => refetch()} className="mt-2 font-medium text-moss underline">
              Tentar novamente
            </button>
          </div>
        )}

        {data && data.items.length === 0 && (
          <p className="mt-4 rounded-xl border border-dashed border-line p-6 text-center text-ink-soft">
            Nada encontrado para “{debouncedSearch}”. Tente outro termo.
          </p>
        )}

        {data && data.items.length > 0 && (
          <ul className={clsx("mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4", isFetching && "opacity-70")}>
            {data.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 rounded-xl border border-line bg-card p-3.5">
                <AppIcon name={item.name} color={item.color} />
                <div className="min-w-0">
                  <p className="truncate font-medium">{item.name}</p>
                  <p className="text-xs text-ink-soft">
                    {formatNumber(item.tools)} ferramentas · {item.category}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
