import { AGENTRAMA, MARATONAI, OUTROS_PROJETOS, type Topico } from "../dados/projetos.ts";
import celular from "../imagens/maratonai-celular.webp";
import icone from "../imagens/maratonai-icone.svg";
import inicio from "../imagens/maratonai-inicio.webp";
import selecao from "../imagens/maratonai-selecao.webp";
import { Cobertura } from "./Cobertura.tsx";
import { Externo } from "./Externo.tsx";
import { Simulacao } from "./Simulacao.tsx";

const Topicos = ({ itens, classe }: { itens: Topico[]; classe: string }) => (
  <div className={classe}>
    {itens.map((t) => (
      <div key={t.titulo}>
        <h4>{t.titulo}</h4>
        <p>{t.texto}</p>
      </div>
    ))}
  </div>
);

const Tecnologias = ({ itens, children }: { itens: string[]; children?: React.ReactNode }) => (
  <div className="tec">
    <span className="mono">{itens.join(", ")}</span>
    {children && <span className="mut">{children}</span>}
  </div>
);

const Maratonai = () => (
  <article className="caso">
    <div className="cab">
      <div>
        <h3>
          <img src={icone} alt="" width="42" height="42" />
          {MARATONAI.nome}
        </h3>
        <p>{MARATONAI.resumo}</p>
      </div>
      <span className="sit">{MARATONAI.situacao}</span>
    </div>
    <div className="bts">
      <Externo className="bt pr" href={MARATONAI.site}>Abrir o Maratonaí</Externo>
      <Externo className="bt" href={MARATONAI.codigo}>Ver código</Externo>
    </div>

    <div className="telas">
      <img
        src={inicio}
        width="1232"
        height="656"
        alt="Página inicial do Maratonaí: um carrossel em forma de pastas, aberto em um filme, com o streaming em que ele está"
      />
      <img
        src={celular}
        width="750"
        height="1518"
        alt="Maratonaí no celular, com três jeitos de escolher: questionário, seleção e em grupo"
      />
    </div>
    <Topicos classe="det" itens={MARATONAI.visao} />

    <h4 className="sub">Decisões de produto</h4>
    <p className="mut guia">
      Uma assinatura se mede pelo que acrescenta, e não pelo tamanho do catálogo. Experimente a regra que o site usa:
    </p>
    <Cobertura />
    <p className="mut nota">Lista fictícia. No site, o preço informado pela pessoa também entra na conta.</p>
    <Topicos classe="det dois" itens={MARATONAI.decisoes} />

    <h4 className="sub">Como foi feito</h4>
    <div className="feito">
      <Topicos classe="pilhado" itens={MARATONAI.tecnica} />
      <img
        src={selecao}
        width="1232"
        height="891"
        loading="lazy"
        alt="Página Seleção do Maratonaí: uma carta com sinopse, nota e streamings, e os botões passar, comparar e quero ver"
      />
    </div>
    <Tecnologias itens={MARATONAI.tecnologias} />
  </article>
);

const Agentrama = () => (
  <article className="caso">
    <div className="cab">
      <div>
        <h3>{AGENTRAMA.nome}</h3>
        <p>{AGENTRAMA.resumo}</p>
      </div>
      <span className="sit">{AGENTRAMA.situacao}</span>
    </div>
    <Simulacao />
    <Topicos classe="det" itens={AGENTRAMA.visao} />
    <Tecnologias itens={AGENTRAMA.tecnologias}>Código: repositório privado por enquanto</Tecnologias>
  </article>
);

export const Projetos = () => (
  <section className="faixa b" id="projetos">
    <h2>Projetos</h2>
    <Maratonai />
    <Agentrama />
    <div className="prox">
      <h3>Outros projetos</h3>
      <ul>
        {OUTROS_PROJETOS.map((p) => (
          <li key={p.nome}>
            <b>{p.nome}</b>
            <span>
              {p.resumo}
              <span className="mono">{p.tecnologias.join(", ")}</span>
            </span>
            <span className="elos">
              <Externo href={p.site} aria-label={`Abrir ${p.nome}`}>Abrir</Externo>
              <Externo href={p.codigo} aria-label={`Ver código de ${p.nome}`}>Ver código</Externo>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
