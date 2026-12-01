import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CATALOG } from "@/lib/data/catalog";
import { countTools, listCategories, searchIntegrations } from "@/lib/integrations";
import { jsonResponse, renderWithQuery } from "@/test/utils";
import { Catalog } from "../sections/Catalog";

/** Simula a API REST usando as mesmas funções puras do servidor. */
function mockApi() {
  return jest.spyOn(global, "fetch").mockImplementation(async (input) => {
    const url = new URL(String(input), "http://localhost");
    const items = searchIntegrations(CATALOG, {
      q: url.searchParams.get("q") ?? "",
      category: url.searchParams.get("category") ?? "",
    });
    return jsonResponse({
      items,
      total: items.length,
      catalogSize: CATALOG.length,
      totalTools: countTools(CATALOG),
      categories: listCategories(CATALOG),
    });
  });
}

describe("Catalog", () => {
  beforeAll(() => {
    // jsdom não implementa fetch; criamos o stub para o spy.
    global.fetch ??= jest.fn();
  });
  afterEach(() => jest.restoreAllMocks());

  it("carrega integrações da API e mostra o total", async () => {
    mockApi();
    renderWithQuery(<Catalog />);

    expect(await screen.findByText("Salesforce")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(`${CATALOG.length} integrações encontradas`);
  });

  it("busca com debounce e consulta a API com o termo", async () => {
    const fetchSpy = mockApi();
    const user = userEvent.setup();
    renderWithQuery(<Catalog />);
    await screen.findByText("Salesforce");

    await user.type(screen.getByLabelText("Buscar integração"), "hubspot");

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("1 integração encontrada"));
    expect(screen.queryByText("Salesforce")).not.toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining("q=hubspot"), expect.anything());
  });

  it("filtra por categoria com aria-pressed", async () => {
    mockApi();
    const user = userEvent.setup();
    renderWithQuery(<Catalog />);

    const crm = await screen.findByRole("button", { name: "CRM" });
    await user.click(crm);

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("3 integrações encontradas"));
    expect(crm).toHaveAttribute("aria-pressed", "true");
  });

  it("mostra estado de erro quando a API falha", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue(jsonResponse({ error: "falhou" }, 500));
    renderWithQuery(<Catalog />);

    expect(await screen.findByText("Não foi possível carregar o catálogo.")).toBeInTheDocument();
  });
});
