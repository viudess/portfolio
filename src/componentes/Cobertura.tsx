import { useState } from "react";
import { calcularCobertura, type Servico } from "../dominio/cobertura.ts";

const LISTA = [1, 2, 3, 4, 5, 6, 7, 8];
const SERVICOS: Servico[] = [
  { nome: "Serviço A", titulos: [1, 2, 3, 4, 5] },
  { nome: "Serviço B", titulos: [1, 2, 3, 4, 6] },
  { nome: "Serviço C", titulos: [6, 7, 8] },
  { nome: "Serviço D", titulos: [5, 8] },
];

const plural = (n: number) => `${n} ${n === 1 ? "título" : "títulos"}`;

/** Demonstração da regra do Maratonaí, com uma lista fictícia de oito títulos. */
export function Cobertura() {
  const [assinados, setAssinados] = useState<ReadonlySet<string>>(new Set(["Serviço A"]));
  const { cobertos, linhas, melhor } = calcularCobertura(SERVICOS, assinados);

  const alternar = (nome: string) => {
    const novos = new Set(assinados);
    if (!novos.delete(nome)) novos.add(nome);
    setAssinados(novos);
  };

  // O caso que a regra existe para evitar: um catálogo maior que acrescenta menos.
  const engana =
    melhor && linhas.find((l) => !l.jaAssina && l.titulos.length > melhor.titulos.length && l.novos.length < melhor.novos.length);

  return (
    <div className="demo cobertura">
      <div className="cob-topo">
        <h4>Qual assinatura vale a pena?</h4>
        <p className="mut">Marque o que você já assina. Cada quadrado é um título da sua lista.</p>
      </div>
      <ul>
        {linhas.map((l) => (
          <li key={l.nome} className={l === melhor ? "melhor" : undefined}>
            <button className="bt" type="button" aria-pressed={l.jaAssina} onClick={() => alternar(l.nome)}>
              {l.nome}
              <small>{l.jaAssina ? "Já assino" : "Não assino"}</small>
            </button>
            <span className="quadros" aria-hidden="true">
              {LISTA.map((t) => (
                <i key={t} className={!l.titulos.includes(t) ? undefined : l.novos.includes(t) ? "novo" : "tem"} />
              ))}
            </span>
            <span className="saldo">
              <b>{l.jaAssina ? plural(l.titulos.length) : `+${l.novos.length}`}</b>
              <small className="mut">{l.jaAssina ? "que você já vê" : `de ${plural(l.titulos.length)} da lista`}</small>
            </span>
          </li>
        ))}
      </ul>
      <p className="veredito" role="status">
        {melhor ? (
          <>
            <b>{melhor.nome} acrescenta mais: {plural(melhor.novos.length)}.</b>{" "}
            {engana && `O ${engana.nome} tem mais da sua lista, mas só acrescentaria ${engana.novos.length}, porque repete o que você já vê.`}
          </>
        ) : (
          <b>Você já consegue ver os {cobertos.size} títulos. Nenhuma assinatura nova vale a pena.</b>
        )}
      </p>
    </div>
  );
}
