import type { CSSProperties } from "react";
import { TRAJETORIA, type Etapa } from "../dados/trajetoria.ts";
import { ANOS, barra, mesAtual, porcento } from "../dominio/escala.ts";
import { useNoNavegador } from "../ganchos/navegador.ts";

/** Depende do dia da visita, então só aparece no navegador, e não no HTML gerado no build. */
function Escala() {
  const noNavegador = useNoNavegador();
  const hoje = mesAtual(new Date());
  return (
    <div
      className="escala"
      role="img"
      aria-label="Linha do tempo em escala, de 2023 a 2028. Os períodos estão descritos logo abaixo."
    >
      <div className="anos">
        {ANOS.map((a) => (
          <span key={a}>{a}</span>
        ))}
      </div>
      <ul>
        {TRAJETORIA.toReversed().map((t) => {
          const b = noNavegador ? barra(t, hoje) : null;
          const estilo = b && { "--e": b.inicio, "--l": b.largura, "--f": b.feito };
          return (
            <li key={t.curto} className={`${t.tipo}${b?.emAndamento ? " atual" : ""}`} style={estilo as CSSProperties}>
              <span>{t.curto}</span>
              <i />
            </li>
          );
        })}
      </ul>
      {noNavegador && (
        <div className="hoje" style={{ "--h": porcento(hoje) } as CSSProperties}>
          <span>Hoje</span>
        </div>
      )}
    </div>
  );
}

const Etapas = ({ titulo, tipo }: { titulo: string; tipo: Etapa["tipo"] }) => (
  <div>
    <h3>{titulo}</h3>
    {TRAJETORIA.filter((t) => t.tipo === tipo).map((t) => (
      <article key={t.curto} className="item">
        <h4>{t.titulo}</h4>
        <span>{t.onde}</span>
        <span className="mut">{t.periodo}</span>
        <ul>
          {t.itens.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </article>
    ))}
  </div>
);

export const Trajetoria = () => (
  <section className="faixa b" id="trajetoria">
    <h2>Experiência e formação</h2>
    <Escala />
    <div className="cols">
      <Etapas titulo="Experiência" tipo="trabalho" />
      <Etapas titulo="Formação" tipo="estudo" />
    </div>
  </section>
);
