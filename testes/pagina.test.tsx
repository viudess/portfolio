import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Cobertura } from "../src/componentes/Cobertura.tsx";
import { renderizar } from "../src/entrada-servidor.tsx";

afterEach(cleanup);

describe("HTML gerado no build", () => {
  const html = renderizar();

  it("já traz os projetos, sem depender de JavaScript", () => {
    for (const nome of ["Maratonaí", "Agentrama", "Foxpectrum", "Psymosaic"]) expect(html).toContain(nome);
    expect(html).toContain("https://maratonai.vercel.app/");
  });

  it("não publica texto por preencher", () => {
    expect(html).not.toContain("PREENCHER");
  });

  it("tem destino para todos os links internos", () => {
    const pagina = new DOMParser().parseFromString(html, "text/html");
    const internos = [...pagina.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")!);
    expect(internos.length).toBeGreaterThan(0);
    for (const destino of internos) expect(pagina.querySelector(destino), destino).not.toBeNull();
  });
});

describe("demonstração da cobertura", () => {
  it("muda a indicação quando a pessoa marca outra assinatura", async () => {
    render(<Cobertura />);
    expect(screen.getByRole("status").textContent).toContain("Serviço C acrescenta mais: 3 títulos");

    await userEvent.click(screen.getByRole("button", { name: /Serviço C/ }));
    expect(screen.getByRole("status").textContent).toContain("Você já consegue ver os 8 títulos");
  });
});
