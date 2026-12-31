import { describe, expect, it } from "vitest";
import { calcularCobertura } from "../src/dominio/cobertura.ts";
import { barra, mesAtual } from "../src/dominio/escala.ts";
import { nosDa, simular, type Acao, type Fase } from "../src/dominio/simulacao.ts";

describe("cobertura", () => {
  const servicos = [
    { nome: "A", titulos: [1, 2, 3, 4, 5] },
    { nome: "B", titulos: [1, 2, 3, 4, 6] },
    { nome: "C", titulos: [6, 7, 8] },
  ];

  it("prefere o que acrescenta mais, e não o catálogo maior", () => {
    const { melhor } = calcularCobertura(servicos, new Set(["A"]));
    expect(melhor?.nome).toBe("C");
    expect(melhor?.novos).toEqual([6, 7, 8]);
  });

  it("não conta como novo o que a pessoa já vê", () => {
    const { linhas } = calcularCobertura(servicos, new Set(["A"]));
    expect(linhas.map((l) => l.novos.length)).toEqual([0, 1, 3]);
  });

  it("não indica nada quando a lista já está coberta", () => {
    const { melhor, cobertos } = calcularCobertura(servicos, new Set(["A", "C"]));
    expect(melhor).toBeNull();
    expect(cobertos.size).toBe(8);
  });
});

describe("escala", () => {
  it("coloca a barra no mês certo e inclui o último mês", () => {
    const b = barra({ de: "2023-01", ate: "2023-12" }, 48);
    expect(b).toMatchObject({ inicio: "0.00%", largura: "16.67%", emAndamento: false });
  });

  it("marca o que ainda está em andamento", () => {
    expect(barra({ de: "2025-01", ate: "2026-12" }, 36)).toMatchObject({ emAndamento: true, feito: "50.0%" });
  });

  it("não passa do fim da escala", () => {
    expect(mesAtual(new Date(2040, 0, 1))).toBe(72);
  });
});

describe("simulação do workflow", () => {
  const percorrer = (...acoes: Acao[]) => acoes.reduce<Fase>(simular, "parado");

  it("para na aprovação e não segue sozinha", () => {
    expect(percorrer("executar", "avancar", "avancar", "avancar")).toBe("aprovacao");
  });

  it("entrega só depois de aprovada", () => {
    expect(percorrer("executar", "avancar", "avancar", "aprovar", "avancar")).toBe("entregue");
  });

  it("não gera a saída quando é recusada", () => {
    const fase = percorrer("executar", "avancar", "avancar", "recusar", "avancar");
    expect(fase).toBe("recusado");
    expect(nosDa(fase)[3]?.situacao).toBe("Aguardando");
  });

  it("ignora uma aprovação fora de hora", () => {
    expect(percorrer("executar", "aprovar")).toBe("gatilho");
  });
});
