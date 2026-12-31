/** Simulação de um workflow que para e espera a decisão de uma pessoa. */
export type Fase = "parado" | "gatilho" | "agente" | "aprovacao" | "saida" | "entregue" | "recusado";
export type Acao = "executar" | "avancar" | "aprovar" | "recusar";

type Aparencia = "" | "indo" | "roda" | "ok" | "fim";
export interface No {
  nome: string;
  aparencia: Aparencia;
  situacao: string;
}

export function simular(fase: Fase, acao: Acao): Fase {
  if (acao === "executar") return "gatilho";
  if (acao === "avancar") {
    if (fase === "gatilho") return "agente";
    if (fase === "agente") return "aprovacao";
    if (fase === "saida") return "entregue";
    return fase;
  }
  // Aprovar e recusar só valem enquanto o fluxo espera a decisão.
  if (fase !== "aprovacao") return fase;
  return acao === "aprovar" ? "saida" : "recusado";
}

/** Quanto cada fase automática dura. As outras esperam uma pessoa. */
export const DURACAO: Partial<Record<Fase, number>> = { gatilho: 900, agente: 2000, saida: 700 };

export const FALA: Record<Fase, string> = {
  parado: "O fluxo para na aprovação e espera uma decisão sua.",
  gatilho: "Execução iniciada.",
  agente: "O agente está gerando uma resposta.",
  aprovacao: "Checkpoint salvo. Nada segue adiante sem a sua decisão.",
  saida: "Aprovado. A execução retomou do checkpoint.",
  entregue: "Fluxo concluído com a sua aprovação.",
  recusado: "Recusado. O fluxo termina aqui e a saída não é gerada.",
};

const NOMES = ["Gatilho manual", "Agente de IA", "Aprovação", "Saída"];
const espera: [Aparencia, string] = ["", "Aguardando"];
const feito: [Aparencia, string] = ["ok", "Concluído"];
const NOS: Record<Fase, [Aparencia, string][]> = {
  parado: [espera, espera, espera, espera],
  gatilho: [["roda", "Disparado"], espera, espera, espera],
  agente: [feito, ["roda", "Gerando resposta"], espera, espera],
  aprovacao: [feito, feito, ["roda", "Esperando você"], espera],
  saida: [feito, feito, ["ok", "Aprovado"], ["indo", "Aguardando"]],
  entregue: [feito, feito, ["ok", "Aprovado"], ["ok", "Entregue"]],
  recusado: [feito, feito, ["fim", "Recusado"], espera],
};

export const nosDa = (fase: Fase): No[] =>
  NOS[fase].map(([aparencia, situacao], i) => ({ nome: NOMES[i]!, aparencia, situacao }));
