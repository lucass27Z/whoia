import { CATALOG } from "../data/catalog";
import { countTools, listCategories, normalize, searchIntegrations } from "../integrations";

describe("normalize", () => {
  it("remove acentos e ignora caixa", () => {
    expect(normalize("  Comunicação ")).toBe("comunicacao");
  });
});

describe("searchIntegrations", () => {
  it("busca por nome sem depender de acentos", () => {
    const result = searchIntegrations(CATALOG, { q: "agenda" });
    expect(result.map((i) => i.id)).toContain("google-calendar");
  });

  it("busca pela categoria no termo livre", () => {
    const result = searchIntegrations(CATALOG, { q: "comunicacao" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((i) => i.category === "Comunicação")).toBe(true);
  });

  it("filtra por categoria e ordena por número de ferramentas", () => {
    const result = searchIntegrations(CATALOG, { category: "CRM" });
    expect(result.map((i) => i.id)).toEqual(["salesforce", "hubspot", "pipedrive"]);
  });

  it("retorna lista vazia quando nada corresponde", () => {
    expect(searchIntegrations(CATALOG, { q: "xyz-inexistente" })).toEqual([]);
  });
});

describe("agregados do catálogo", () => {
  it("lista categorias únicas em ordem alfabética", () => {
    const categories = listCategories(CATALOG);
    expect(new Set(categories).size).toBe(categories.length);
    expect([...categories].sort((a, b) => a.localeCompare(b, "pt-BR"))).toEqual(categories);
  });

  it("soma o total de ferramentas", () => {
    expect(countTools([CATALOG[0], CATALOG[1]])).toBe(CATALOG[0].tools + CATALOG[1].tools);
  });
});
