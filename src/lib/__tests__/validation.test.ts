import { parseAction, parseCreateConnection } from "../validation";

describe("parseCreateConnection", () => {
  const valid = { integrationId: "gmail", access: "read", agents: ["Claude"] };

  it("aceita um corpo válido e limpa espaços dos agentes", () => {
    const result = parseCreateConnection({ ...valid, agents: ["  Claude "] });
    expect(result).toEqual({ ok: true, data: { ...valid, label: undefined } });
  });

  it.each([
    [null, "Corpo da requisição inválido."],
    [{ ...valid, integrationId: "nao-existe" }, "Integração desconhecida."],
    [{ ...valid, access: "root" }, "Nível de acesso inválido."],
    [{ ...valid, agents: [] }, "Informe ao menos um agente."],
    [{ ...valid, label: "Com Espaço" }, "Rótulo deve ter até 24 caracteres (a-z, 0-9, -)."],
  ])("rejeita %p", (body, error) => {
    expect(parseCreateConnection(body)).toEqual({ ok: false, error });
  });
});

describe("parseAction", () => {
  it("aceita ação válida", () => {
    expect(parseAction({ connectionId: "con_1", action: "write" })).toEqual({
      ok: true,
      data: { connectionId: "con_1", action: "write" },
    });
  });

  it("rejeita ação desconhecida", () => {
    expect(parseAction({ connectionId: "con_1", action: "drop" })).toMatchObject({ ok: false });
  });
});
