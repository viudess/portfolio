import { Competencias } from "./Competencias.tsx";
import { FICHA, SOBRE } from "../dados/perfil.ts";

export const Sobre = () => (
  <section className="faixa b" id="sobre">
    <h2>Sobre mim</h2>
    <div className="txt">
      {SOBRE.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
    <dl className="ficha">
      {FICHA.map((f) => (
        <div key={f.termo}>
          <dt>{f.termo}</dt>
          <dd>{f.valor}</dd>
        </div>
      ))}
    </dl>
    <Competencias />
  </section>
);
