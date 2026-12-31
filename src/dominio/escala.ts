import type { Etapa } from "../dados/trajetoria.ts";

export const ANOS = [2023, 2024, 2025, 2026, 2027, 2028];
const MESES = ANOS.length * 12;

const mesDe = (data: string) => {
  const [ano = 0, mes = 1] = data.split("-").map(Number);
  return (ano - ANOS[0]!) * 12 + mes - 1;
};

/** Posição de um dia na escala, em meses desde o começo, sem passar do fim. */
export function mesAtual(dia: Date) {
  const mes = (dia.getFullYear() - ANOS[0]!) * 12 + dia.getMonth() + dia.getDate() / 31;
  return Math.min(MESES, mes);
}

export const porcento = (meses: number) => `${((meses / MESES) * 100).toFixed(2)}%`;

/** Onde a barra começa, quanto mede e quanto já passou dela. */
export function barra(etapa: Pick<Etapa, "de" | "ate">, hoje: number) {
  const inicio = mesDe(etapa.de);
  const fim = etapa.ate ? mesDe(etapa.ate) + 1 : hoje;
  return {
    inicio: porcento(inicio),
    largura: porcento(fim - inicio),
    emAndamento: fim > hoje,
    feito: `${(((hoje - inicio) / (fim - inicio)) * 100).toFixed(1)}%`,
  };
}
