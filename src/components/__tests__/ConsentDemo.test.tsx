import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { act } from "react";
import { useConsentStore } from "@/store/consent-store";
import { jsonResponse, renderWithQuery } from "@/test/utils";
import { ConsentDemo } from "../sections/ConsentDemo";

describe("ConsentDemo", () => {
  beforeAll(() => {
    global.fetch ??= jest.fn();
  });
  beforeEach(() => act(() => useConsentStore.getState().reset()));
  afterEach(() => jest.restoreAllMocks());

  it("atualiza o resumo ao selecionar apps", async () => {
    const user = userEvent.setup();
    renderWithQuery(<ConsentDemo />);

    expect(screen.getByText(/liberando 3 apps/)).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: /Stripe/ }));
    expect(screen.getByText(/liberando 4 apps/)).toBeInTheDocument();
  });

  it("envia um POST por app selecionado com o escopo escolhido", async () => {
    const fetchSpy = jest
      .spyOn(global, "fetch")
      .mockImplementation(async (_url, init) => jsonResponse({ id: "x", ...JSON.parse(String(init?.body)) }, 201));
    const user = userEvent.setup();
    renderWithQuery(<ConsentDemo />);

    const slackGroup = screen.getByRole("group", { name: "Nível de acesso para Slack" });
    await user.click(screen.getAllByRole("radio", { name: "Acesso total" }).find((r) => slackGroup.contains(r))!);
    await user.click(screen.getByRole("button", { name: "Autorizar acesso" }));

    expect(await screen.findByText(/3 conexões criadas/)).toBeInTheDocument();
    const bodies = fetchSpy.mock.calls.map(([, init]) => JSON.parse(String(init?.body)));
    expect(bodies).toContainEqual(expect.objectContaining({ integrationId: "slack", access: "full" }));
    expect(fetchSpy).toHaveBeenCalledTimes(3);
  });

  it("desabilita o botão quando nenhum app está selecionado", async () => {
    const user = userEvent.setup();
    renderWithQuery(<ConsentDemo />);

    for (const name of [/Gmail/, /Google Agenda/, /Slack/]) {
      await user.click(screen.getByRole("checkbox", { name }));
    }

    expect(screen.getByRole("button", { name: "Autorizar acesso" })).toBeDisabled();
    expect(screen.getByText("Nenhum app selecionado.")).toBeInTheDocument();
  });
});
