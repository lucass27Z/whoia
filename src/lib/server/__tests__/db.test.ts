/**
 * @jest-environment node
 */
import { createConnection, createDb, listAudit, performAction, revokeConnection } from "../db";

describe("regras de negócio do banco em memória", () => {
  it("permite leitura em conexão somente leitura e registra na auditoria", () => {
    const db = createDb();
    const result = performAction(db, "con_stripe", "read");

    expect(result?.allowed).toBe(true);
    expect(listAudit(db, 1)[0]).toMatchObject({ app: "Stripe", action: "leitura", result: "allowed" });
  });

  it("nega escrita fora do escopo", () => {
    const db = createDb();
    const result = performAction(db, "con_stripe", "write");

    expect(result?.allowed).toBe(false);
    expect(result?.event.result).toBe("denied");
  });

  it("retorna null para conexão inexistente", () => {
    expect(performAction(createDb(), "nao-existe", "read")).toBeNull();
  });

  it("cria conexão com rótulo no padrão live::app::rotulo", () => {
    const db = createDb();
    const connection = createConnection(db, {
      integrationId: "slack",
      access: "read",
      agents: ["Lumen CRM"],
      label: "lumen",
    });

    expect(connection.label).toBe("live::slack::lumen");
    expect(db.connections).toContainEqual(connection);
    expect(listAudit(db, 1)[0].action).toBe("conexão criada");
  });

  it("revoga conexão existente e informa quando não existe", () => {
    const db = createDb();
    expect(revokeConnection(db, "con_gmail")).toBe(true);
    expect(db.connections.find((c) => c.id === "con_gmail")).toBeUndefined();
    expect(revokeConnection(db, "con_gmail")).toBe(false);
  });
});
