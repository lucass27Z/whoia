import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OnboardingChoice } from "../onboarding/OnboardingChoice";
import { Header } from "../layout/Header";

describe("OnboardingChoice", () => {
  it("mostra as duas opções com seus links de Começar", () => {
    render(<OnboardingChoice />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("O que você veio fazer?");
    const starts = screen.getAllByRole("link", { name: /Começar/ });
    expect(starts.map((link) => link.getAttribute("href"))).toEqual(["/onboarding?step=use-case", "/#desenvolvedores"]);
  });

  it("troca o agente de exemplo", async () => {
    const user = userEvent.setup();
    render(<OnboardingChoice />);

    await user.click(screen.getByRole("button", { name: "Cursor" }));

    expect(screen.getByRole("button", { name: "Cursor" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Claude Code" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Cursor · MCP")).toBeInTheDocument();
  });
});

describe("Header → onboarding", () => {
  it("Entrar e Conectar grátis levam para /onboarding", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute("href", "/onboarding");
    expect(screen.getByRole("link", { name: "Conectar grátis" })).toHaveAttribute("href", "/onboarding");
  });
});
