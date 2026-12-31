import { useEffect, useReducer, useRef } from "react";
import { DURACAO, FALA, nosDa, simular } from "../dominio/simulacao.ts";
import { useMenosMovimento } from "../ganchos/navegador.ts";

/** Workflow de agentes que para na aprovação e espera a decisão de quem visita. */
export function Simulacao() {
  const [fase, agir] = useReducer(simular, "parado");
  const parado = useMenosMovimento();
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const duracao = DURACAO[fase];
    if (duracao === undefined) return;
    const relogio = setTimeout(() => agir("avancar"), parado ? 0 : duracao);
    return () => clearTimeout(relogio);
  }, [fase, parado]);

  // Começa sozinha na primeira vez que aparece inteira.
  useEffect(() => {
    if (!caixa.current) return;
    const olho = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        olho.disconnect();
        agir("executar");
      },
      { threshold: 0.7 },
    );
    olho.observe(caixa.current);
    return () => olho.disconnect();
  }, []);

  const decidir = (acao: "aprovar" | "recusar") => {
    agir(acao);
    // Os botões somem depois da decisão: sem isto, quem usa teclado perderia o lugar.
    caixa.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="demo" ref={caixa} tabIndex={-1} role="group" aria-label="Simulação de um workflow de agentes">
        <ol className="nos">
          {nosDa(fase).map((no) => (
            <li key={no.nome} className={no.aparencia || undefined}>
              <b>{no.nome}</b>
              <span>{no.situacao}</span>
            </li>
          ))}
        </ol>
        <div className="ctl">
          <p role="status">{FALA[fase]}</p>
          <div className="bts">
            {fase === "aprovacao" ? (
              <>
                <button className="bt pr" type="button" onClick={() => decidir("aprovar")}>Aprovar</button>
                <button className="bt" type="button" onClick={() => decidir("recusar")}>Recusar</button>
              </>
            ) : (
              DURACAO[fase] === undefined && (
                <button className="bt pr" type="button" onClick={() => agir("executar")}>
                  {fase === "parado" ? "Executar" : "Executar de novo"}
                </button>
              )
            )}
          </div>
        </div>
      </div>
      <p className="mut nota">Simulação do fluxo no navegador, sem chamar um modelo de IA.</p>
    </>
  );
}
