/**
 * Regra do Maratonaí para dizer qual assinatura vale a pena: conta o que cada
 * serviço acrescenta à lista da pessoa, e não o tamanho do catálogo.
 */
export interface Servico {
  nome: string;
  /** Títulos da lista da pessoa que estão neste serviço. */
  titulos: readonly number[];
}

export interface LinhaCobertura extends Servico {
  jaAssina: boolean;
  /** Títulos que a pessoa ainda não consegue ver com o que já assina. */
  novos: number[];
}

export function calcularCobertura(servicos: readonly Servico[], assinados: ReadonlySet<string>) {
  const cobertos = new Set(servicos.filter((s) => assinados.has(s.nome)).flatMap((s) => s.titulos));
  const linhas = servicos.map(
    (s): LinhaCobertura => ({
      ...s,
      jaAssina: assinados.has(s.nome),
      novos: s.titulos.filter((t) => !cobertos.has(t)),
    }),
  );
  const melhor =
    linhas
      .filter((l) => l.novos.length > 0)
      .sort((a, b) => b.novos.length - a.novos.length || b.titulos.length - a.titulos.length)[0] ?? null;
  return { cobertos, linhas, melhor };
}
