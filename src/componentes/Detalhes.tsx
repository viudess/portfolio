import { AGENTRAMA, BOT_ATAS, MAGIC_SAND, MARATONAI, type OutroProjeto, type Topico } from "../dados/projetos.ts";
import botAtas from "../imagens/bot-atas.webp";
import chaveiros from "../imagens/bot-atas-chaveiros.webp";
import equipeBotAtas from "../imagens/bot-atas-equipe.webp";
import areia from "../imagens/magic-sand.webp";
import equipe from "../imagens/magic-sand-equipe.webp";
import video from "../imagens/magic-sand.mp4";
import quadro from "../imagens/magic-sand-video.webp";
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

const Tecnologias = ({ itens, nota }: { itens: string[]; nota?: string }) => (
  <div className="tec">
    <span className="mono">{itens.join(", ")}</span>
    {nota && <span className="mut">{nota}</span>}
  </div>
);

interface CabecalhoProps {
  projeto: { nome: string; resumo: string; situacao?: string; site?: string; codigo?: string };
  icone?: string;
}

const Cabecalho = ({ projeto: p, icone }: CabecalhoProps) => (
  <>
    <div className="cab">
      <div>
        <h3>
          {icone && <img src={icone} alt="" width="42" height="42" />}
          {p.nome}
        </h3>
        <p>{p.resumo}</p>
      </div>
      {p.situacao && <span className="sit">{p.situacao}</span>}
    </div>
    {p.site && (
      <div className="bts">
        <Externo className="bt pr" href={p.site}>Abrir o site</Externo>
        <Externo className="bt" href={p.codigo}>Ver código</Externo>
      </div>
    )}
  </>
);

export const DetalhesMaratonai = () => (
  <article className="caso">
    <Cabecalho projeto={MARATONAI} icone={icone} />

    <div className="telas">
      <img
        src={inicio}
        loading="lazy"
        width="1232"
        height="656"
        alt="Página inicial do Maratonaí: um carrossel em forma de pastas, aberto em um filme, com o streaming em que ele está"
      />
      <img
        src={celular}
        loading="lazy"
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

export const DetalhesAgentrama = () => (
  <article className="caso">
    <Cabecalho projeto={AGENTRAMA} />
    <Simulacao />
    <Topicos classe="det" itens={AGENTRAMA.visao} />
    <Tecnologias itens={AGENTRAMA.tecnologias} nota="Código: repositório privado por enquanto" />
  </article>
);

export const DetalhesBotAtas = () => (
  <article className="caso">
    <Cabecalho projeto={BOT_ATAS} />
    <div className="galeria mista">
      <img
        src={botAtas}
        width="720"
        height="720"
        loading="lazy"
        alt="Emblema do Bot Atas: um robô com uma onda de áudio no peito escreve um documento"
      />
      <img
        src={chaveiros}
        width="640"
        height="640"
        loading="lazy"
        alt="Dois chaveiros do projeto: um com o robô do Bot Atas e outro com a Botata, uma batata de gravata e fone"
      />
      <img
        src={equipeBotAtas}
        width="800"
        height="600"
        loading="lazy"
        alt="Os quatro integrantes da equipe do Bot Atas à mesa de um restaurante"
      />
    </div>
    <Topicos classe="det" itens={BOT_ATAS.visao} />
    <Topicos classe="det dois" itens={BOT_ATAS.bastidores} />
    <p className="mut nota">Projeto feito para o banco: aqui aparece só o conceito, sem o código.</p>
  </article>
);

export const DetalhesMagicSand = () => (
  <article className="caso">
    <Cabecalho projeto={MAGIC_SAND} />
    <div className="galeria">
      <img
        src={areia}
        width="800"
        height="1000"
        loading="lazy"
        alt="Mão moldando a areia do Magic Sand, com ilhas verdes e mares azuis projetados sobre ela"
      />
      <video
        src={video}
        poster={quadro}
        width="464"
        height="832"
        controls
        playsInline
        preload="none"
        aria-label="Vídeo do Magic Sand: mãos moldam a areia e as cores do relevo mudam na hora"
      />
      <img
        src={equipe}
        width="480"
        height="640"
        loading="lazy"
        alt="Equipe do Magic Sand no NEXT 2025, com medalhas e shapes de skate da premiação"
      />
    </div>
    <Topicos classe="det" itens={MAGIC_SAND.visao} />
    <Topicos classe="det dois" itens={MAGIC_SAND.bastidores} />
  </article>
);

export const DetalhesOutro = ({ projeto: p }: { projeto: OutroProjeto }) => (
  <article className="caso">
    <Cabecalho projeto={p} />
    <div className="resumido">
      <img
        src={p.imagem.src}
        width={p.imagem.largura}
        height={p.imagem.altura}
        loading="lazy"
        alt={p.imagem.alt}
        className={p.imagem.altura > p.imagem.largura ? "alta" : undefined}
      />
      <Topicos classe="pilhado" itens={p.visao} />
    </div>
    <Tecnologias itens={p.tecnologias} />
  </article>
);
