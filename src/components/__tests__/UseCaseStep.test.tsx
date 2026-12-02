import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { jsonResponse, renderWithQuery } from "@/test/utils";
import { UseCaseStep } from "../onboarding/UseCaseStep";

describe("UseCaseStep", () => {
  beforeAll(() => {
    global.fetch ??= jest.fn();
  });
  afterEach(() => jest.restoreAllMocks());

  it("começa com o Gmail aberto e troca o app aberto ao clicar", async () => {
    const user = userEvent.setup();
    renderWithQuery(<UseCaseStep />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Conecte seu primeiro app");
    expect(screen.getByRole("button", { name: /^Gmail/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Conectar Gmail" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^GitHub/ }));

    expect(screen.getByRole("button", { name: /^GitHub/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /^Gmail/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: "Conectar GitHub" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Conectar Gmail" })).not.toBeInTheDocument();
  });

  it("cria a conexão via API e mostra o próximo passo", async () => {
    const fetchSpy = jest
      .spyOn(global, "fetch")
      .mockImplementation(async (_url, init) => jsonResponse({ id: "x", ...JSON.parse(String(init?.body)) }, 201));
    const user = userEvent.setup();
    renderWithQuery(<UseCaseStep />);

    await user.click(screen.getByRole("button", { name: "Conectar Gmail" }));

    expect(await screen.findByText("✓ Conectado")).toBeInTheDocument();
    expect(screen.getByText("1 app conectado.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Continuar/ })).toHaveAttribute("href", "/#conta");
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("/api/connections");
    expect(JSON.parse(String(init?.body))).toMatchObject({ integrationId: "gmail", agents: ["claude"] });
  });

  it("mostra o erro da API", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue(jsonResponse({ error: "Integração desconhecida." }, 400));
    const user = userEvent.setup();
    renderWithQuery(<UseCaseStep />);

    await user.click(screen.getByRole("button", { name: "Conectar Gmail" }));

    expect(await screen.findByText("Integração desconhecida.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Conectar Gmail" })).toBeEnabled();
  });
});
