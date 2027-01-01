import type { ReactNode } from "react";
import { AGENTRAMA, BOT_ATAS, MAGIC_SAND, MARATONAI, OUTROS_PROJETOS } from "../dados/projetos.ts";
import capaBotAtas from "../imagens/bot-atas-capa.webp";
import capaMagicSand from "../imagens/magic-sand-capa.webp";
import capaMaratonai from "../imagens/maratonai-capa.webp";
import { DetalhesAgentrama, DetalhesBotAtas, DetalhesMagicSand, DetalhesMaratonai, DetalhesOutro } from "./Detalhes.tsx";
import { JanelaProjeto } from "./JanelaProjeto.tsx";

interface Item {
  id: string;
  nome: string;
  resumo: string;
  situacao?: string;
  /** Só as principais: o cartão é um resumo. */
  tecnologias?: string[];
  capa: ReactNode;
  detalhes: ReactNode;
}

/** `inteira` mostra a imagem sem cortar as laterais. */
const Capa = ({ src, inteira }: { src: string; inteira?: boolean }) => (
  <img src={src} alt="" loading="lazy" className={inteira ? "inteira" : undefined} />
);

const MiniFluxo = () => (
  <div className="mini">
    <i />
    <i />
    <i />
    <i />
  </div>
);

const ITENS: Item[] = [
  {
    ...MARATONAI,
    tecnologias: ["Next.js", "TypeScript", "Redis"],
    capa: <Capa src={capaMaratonai} inteira />,
    detalhes: <DetalhesMaratonai />,
  },
  {
    ...AGENTRAMA,
    tecnologias: ["C#", ".NET", "Angular", "PostgreSQL"],
    capa: <MiniFluxo />,
    detalhes: <DetalhesAgentrama />,
  },
  {
    ...BOT_ATAS,
    capa: <Capa src={capaBotAtas} />,
    detalhes: <DetalhesBotAtas />,
  },
  {
    ...MAGIC_SAND,
    capa: <Capa src={capaMagicSand} />,
    detalhes: <DetalhesMagicSand />,
  },
  ...OUTROS_PROJETOS.map((p) => ({
    ...p,
    capa: <Capa src={p.imagem.src} />,
    detalhes: <DetalhesOutro projeto={p} />,
  })),
];

export const Projetos = () => (
  <section className="faixa" id="projetos">
    <h2>Projetos</h2>
    <ul className="cartoes">
      {ITENS.map((p) => (
        <li key={p.id}>
          <a className="cartao" href={`#projeto-${p.id}`}>
            <div className="capa" aria-hidden="true">
              {p.capa}
            </div>
            <div>
              <h3>
                {p.nome}
                {p.situacao && <span className="sit">{p.situacao}</span>}
              </h3>
              <p className="mut">{p.resumo}</p>
              {p.tecnologias && <span className="mono">{p.tecnologias.join(", ")}</span>}
              <span className="abrir">Ver detalhes</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
    {ITENS.map((p) => (
      <JanelaProjeto key={p.id} id={`projeto-${p.id}`} nome={p.nome}>
        {p.detalhes}
      </JanelaProjeto>
    ))}
  </section>
);
