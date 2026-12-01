import { act } from "@testing-library/react";
import { enabledGrants, initialGrants, useConsentStore } from "../consent-store";

describe("useConsentStore", () => {
  beforeEach(() => act(() => useConsentStore.getState().reset()));

  it("alterna a seleção de um app", () => {
    act(() => useConsentStore.getState().toggle("stripe"));
    expect(useConsentStore.getState().grants.stripe.enabled).toBe(true);
  });

  it("ao mudar o nível de acesso, habilita o app", () => {
    act(() => useConsentStore.getState().setAccess("stripe", "full"));
    expect(useConsentStore.getState().grants.stripe).toEqual({ enabled: true, access: "full" });
  });

  it("reset volta ao estado inicial", () => {
    act(() => useConsentStore.getState().toggle("gmail"));
    act(() => useConsentStore.getState().reset());
    expect(useConsentStore.getState().grants).toEqual(initialGrants());
  });

  it("enabledGrants retorna apenas os apps habilitados", () => {
    expect(enabledGrants(initialGrants()).map((g) => g.integrationId)).toEqual([
      "gmail",
      "google-calendar",
      "slack",
    ]);
  });
});
