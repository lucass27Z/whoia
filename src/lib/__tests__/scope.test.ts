import { canPerform, isAccessLevel, isAgentAction } from "../scope";

describe("canPerform", () => {
  it.each([
    ["read", "read", true],
    ["read", "write", false],
    ["read", "delete", false],
    ["read_write", "read", true],
    ["read_write", "write", true],
    ["read_write", "delete", false],
    ["full", "delete", true],
  ] as const)("acesso %s + ação %s => %s", (access, action, expected) => {
    expect(canPerform(access, action)).toBe(expected);
  });
});

describe("type guards", () => {
  it("reconhece níveis de acesso válidos", () => {
    expect(isAccessLevel("full")).toBe(true);
    expect(isAccessLevel("admin")).toBe(false);
    expect(isAccessLevel(42)).toBe(false);
  });

  it("reconhece ações válidas", () => {
    expect(isAgentAction("delete")).toBe(true);
    expect(isAgentAction("drop")).toBe(false);
  });
});
