import { useRef, useState } from "react";
import { FATOS, PERFIL } from "../dados/perfil.ts";
import { usePilha } from "../peca/usePilha.ts";
import { Externo } from "./Externo.tsx";

const CAMADAS = [
  ["Interface", "Angular e React"],
  ["APIs", "C# e .NET"],
  ["IA generativa", "Agentes e guardrails"],
  ["Dados", "SQL Server"],
] as const;

export function Heroi() {
  const [foco, setFoco] = useState(-1);
  const canvas = useRef<HTMLCanvasElement>(null);
  const peca = useRef<HTMLDivElement>(null);
  usePilha(canvas, { vao: 5.6, giro: 0.62, foco, rotulos: peca });
  const soltar = () => setFoco(-1);

  return (
    <section id="inicio" aria-label="Apresentação">
      <div className="heroi">
        <div className="quem">
          <h1>{PERFIL.nome}</h1>
          <p>{PERFIL.cargo}</p>
          <p>{PERFIL.frase}</p>
          <div className="bts">
            <a className="bt pr" href="#projetos">Ver projetos</a>
            <Externo className="bt" href={PERFIL.linkedin}>LinkedIn</Externo>
            <Externo className="bt" href={PERFIL.github}>GitHub</Externo>
          </div>
        </div>
        <div className="peca" ref={peca}>
          <canvas
            ref={canvas}
            role="img"
            aria-label="Modelo 3D de um sistema aberto em quatro camadas, com uma requisição que desce da interface até os dados e volta"
          />
          {CAMADAS.map(([nome, detalhe], i) => (
            <a
              key={nome}
              href={`#c-${i}`}
              onPointerEnter={() => setFoco(i)}
              onFocus={() => setFoco(i)}
              onPointerLeave={soltar}
              onBlur={soltar}
            >
              <b>{nome}</b>
              <span>{detalhe}</span>
            </a>
          ))}
        </div>
      </div>
      <dl className="fatos">
        {FATOS.map((f) => (
          <div key={f.termo}>
            <dt>{f.termo}</dt>
            <dd>{f.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
