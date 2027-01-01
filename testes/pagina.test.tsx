import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Cobertura } from "../src/componentes/Cobertura.tsx";
import { Projetos } from "../src/componentes/Projetos.tsx";
import { renderizar } from "../src/entrada-servidor.tsx";

afterEach(cleanup);

describe("HTML gerado no build", () => {
  const html = renderizar();

  it("já traz os projetos, sem depender de JavaScript", () => {
    for (const nome of ["Maratonaí", "Agentrama", "Foxpectrum", "Magic Sand", "Bot Atas"]) expect(html).toContain(nome);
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

describe("detalhes dos projetos", () => {
  // O jsdom não tem estas partes do navegador.
  beforeAll(() => {
    vi.stubGlobal("matchMedia", () => new EventTarget());
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      disconnect() {}
    });
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
  });

  const irPara = (ancora: string) =>
    act(() => {
      history.replaceState(null, "", ancora);
      dispatchEvent(new HashChangeEvent("hashchange"));
    });

  it("abre o projeto que está no endereço e limpa o endereço ao fechar", async () => {
    irPara("#projeto-maratonai");
    render(<Projetos />);
    const janela = screen.getByRole("dialog", { name: "Maratonaí" });

    await userEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(janela).toHaveProperty("open", false);
    expect(location.hash).toBe("");
  });

  it("para o vídeo quando a janela fecha", () => {
    const pausar = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    irPara("#projeto-magic-sand");
    render(<Projetos />);

    fireEvent(screen.getByRole("dialog", { name: "Magic Sand" }), new Event("close"));
    expect(pausar).toHaveBeenCalledOnce();
    expect(location.hash).toBe("");
  });

  it("troca de projeto quando o endereço muda", () => {
    render(<Projetos />);
    irPara("#projeto-agentrama");
    expect(screen.getByRole("dialog", { name: "Agentrama" })).toBeDefined();
    irPara("#projetos");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
