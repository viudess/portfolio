import { CERTIFICADOS, FEITOS, PREMIO } from "../dados/conquistas.ts";
import { Externo } from "./Externo.tsx";

export const Conquistas = () => (
  <section className="faixa" id="conquistas">
    <h2>Conquistas</h2>
    <article className="premio">
      <b aria-hidden="true">{PREMIO.selo}</b>
      <div>
        <h3>{PREMIO.titulo}</h3>
        <p>{PREMIO.texto}</p>
      </div>
    </article>
    <div className="feitos">
      {FEITOS.map((f) => (
        <div key={f.titulo}>
          <h3>{f.titulo}</h3>
          <p>{f.texto}</p>
          <span className="mut">{f.quando}</span>
        </div>
      ))}
    </div>
    <div className="certs">
      <h3>Certificados</h3>
      <ul>
        {CERTIFICADOS.map((c) => (
          <li key={c.nome}>
            <Externo href={c.url}>{c.nome}</Externo>
            <span className="mut">{c.quem}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
