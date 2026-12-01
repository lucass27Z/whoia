import type { Integration } from "./types";

/** Remove acentos e normaliza caixa para busca ("Comunicacao" encontra "Comunicação"). */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export interface SearchParams {
  q?: string;
  category?: string;
}

export function searchIntegrations(
  list: Integration[],
  { q = "", category = "" }: SearchParams,
): Integration[] {
  const term = normalize(q);
  const cat = normalize(category);

  return list
    .filter((item) => !cat || normalize(item.category) === cat)
    .filter(
      (item) =>
        !term ||
        normalize(item.name).includes(term) ||
        normalize(item.category).includes(term),
    )
    .sort((a, b) => b.tools - a.tools);
}

export function listCategories(list: Integration[]): string[] {
  return Array.from(new Set(list.map((item) => item.category))).sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export function countTools(list: Integration[]): number {
  return list.reduce((sum, item) => sum + item.tools, 0);
}

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("pt-BR").format(value);
