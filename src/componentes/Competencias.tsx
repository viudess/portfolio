import { useEffect, useRef, useState } from "react";
import { COMPETENCIAS } from "../dados/competencias.ts";
import { usePilha } from "../peca/usePilha.ts";

/** Índice do grupo mais próximo da linha de leitura. */
function useGrupoLido(lista: React.RefObject<HTMLDivElement | null>) {
  const [lido, setLido] = useState(0);
  useEffect(() => {
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const linha = innerHeight * (innerWidth <= 820 ? 0.62 : 0.45);
      const distancias = [...(lista.current?.children ?? [])].map((grupo) => {
        const r = grupo.getBoundingClientRect();
        return Math.max(r.top - linha, linha - r.bottom, 0);
      });
      setLido(Math.max(0, distancias.indexOf(Math.min(...distancias))));
    };
    const pedir = () => {
      pedido ||= requestAnimationFrame(medir);
    };
    pedir();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(pedido);
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
    };
  }, [lista]);
  return lido;
}

export function Competencias() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const lido = useGrupoLido(lista);
  usePilha(canvas, { vao: 3.1, abertura: 2.6, giro: 0.4, foco: COMPETENCIAS[lido]?.camada ?? -1 });

  return (
    <section className="faixa b" id="competencias">
      <h2>Competências</h2>
      <div className="camadas">
        <div className="fixo">
          <canvas ref={canvas} aria-hidden="true" />
        </div>
        <div ref={lista}>
          {COMPETENCIAS.map((c, i) => (
            <article key={c.area} className={i === lido ? "grupo on" : "grupo"} id={c.camada === undefined ? undefined : `c-${c.camada}`}>
              <h3>{c.area}</h3>
              <p>{c.nota}</p>
              <ul>
                {c.itens.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
