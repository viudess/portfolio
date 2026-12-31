import foxpectrumApp from "../imagens/foxpectrum-app.webp";
import foxpectrumPagina from "../imagens/foxpectrum-pagina.webp";
import psymosaic from "../imagens/psymosaic.webp";

export interface Topico {
  titulo: string;
  texto: string;
}

/** Projeto com página de detalhes simples: capa, tópicos e links. */
export interface OutroProjeto {
  /** Vai no endereço: #projeto-<id>. */
  id: string;
  nome: string;
  resumo: string;
  imagem: { src: string; largura: number; altura: number; alt: string };
  visao: Topico[];
  tecnologias: string[];
  site: string;
  codigo: string;
}

export const MARATONAI = {
  id: "maratonai",
  nome: "Maratonaí",
  resumo: "Ajuda quem não sabe o que assistir e mostra em qual streaming está, com os catálogos do Brasil.",
  situacao: "Publicado",
  site: "https://maratonai.vercel.app/",
  codigo: "https://github.com/viudess/maratonai",
  visao: [
    {
      titulo: "Problema",
      texto: "Quem assina vários streamings perde tempo para decidir o que ver e para descobrir onde está. E paga por serviços sem saber se eles têm o que quer assistir.",
    },
    {
      titulo: "Solução",
      texto: "Quiz de quatro perguntas, cartas para arrastar, votação em grupo e busca com filtros. Cada título mostra onde está: assinatura, grátis, aluguel ou compra.",
    },
    {
      titulo: "Resultado até aqui",
      texto: "No ar, com o catálogo real do TMDB. O site conta quantas visitas terminam o quiz e chegam a “Onde assistir”, e guarda só o total do dia.",
    },
  ] satisfies Topico[],
  decisoes: [
    {
      titulo: "O preço é informado por quem usa",
      texto: "Mensalidades mudam o tempo todo, e um valor desatualizado levaria a uma decisão errada.",
    },
    {
      titulo: "Poucos votos não vencem muitos",
      texto: "A nota usada nas sugestões é uma média bayesiana.",
    },
    {
      titulo: "Com crianças, o que falta conta contra",
      texto: "Título sem classificação indicativa informada não é sugerido.",
    },
    {
      titulo: "Sem cadastro",
      texto: "Lista, notas e streamings ficam no navegador. O grupo só pede um apelido e é apagado 7 dias depois do último voto.",
    },
  ] satisfies Topico[],
  tecnica: [
    {
      titulo: "Regras separadas da tela",
      texto: "O domínio é feito de funções puras, com testes de unidade. As jornadas completas rodam no Playwright.",
    },
    {
      titulo: "Testes sem internet",
      texto: "Servidores que imitam o TMDB e o Redis deixam os testes de ponta a ponta rodar sem rede e sem chave.",
    },
    {
      titulo: "Votos ao mesmo tempo não se perdem",
      texto: "No Redis, cada voto do grupo é um campo separado. As telas param de consultar quando a página está escondida.",
    },
    {
      titulo: "Chave protegida, resposta rápida",
      texto: "Só o servidor fala com o TMDB, com cache de horas. As rotas de API validam a entrada com Zod.",
    },
  ] satisfies Topico[],
  tecnologias: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Redis", "Zod", "Vitest", "Playwright"],
};

export const AGENTRAMA = {
  id: "agentrama",
  nome: "Agentrama",
  resumo: "Editor visual para montar workflows de agentes de IA, com aprovação humana no meio do caminho.",
  situacao: "Em construção",
  visao: [
    {
      titulo: "Problema",
      texto: "Os workflows em YAML do Microsoft Agent Framework não guardam o layout do canvas, e o esquema pertence à Microsoft.",
    },
    {
      titulo: "Solução",
      texto: "O editor salva um JSON próprio e versionado. O motor compila esse JSON em um workflow a cada execução.",
    },
    {
      titulo: "Resultado até aqui",
      texto: "A API já valida o grafo, compila os quatro tipos de nó da simulação e salva checkpoints no PostgreSQL. As telas, o login e a fila de execução são os próximos passos.",
    },
  ] satisfies Topico[],
  tecnologias: ["C#", ".NET 10", "Microsoft Agent Framework", "Aspire", "PostgreSQL", "Redis", "Angular 22", "SignalR"],
};

export const OUTROS_PROJETOS: OutroProjeto[] = [
  {
    id: "foxpectrum",
    nome: "Foxpectrum",
    resumo: "Organizador de rotina familiar que apoia pessoas neurodivergentes e quem as acompanha.",
    imagem: {
      src: foxpectrumApp,
      largura: 358,
      altura: 739,
      alt: "Início do aplicativo Foxpectrum no celular, com botão de crise, histórias sociais, medicações e eventos da semana",
    },
    visao: [
      {
        titulo: "Problema",
        texto: "A rotina de uma pessoa neurodivergente envolve a família inteira, e o acompanhamento costuma ficar espalhado.",
      },
      {
        titulo: "Solução",
        texto: "Um só aplicativo reúne medicações, eventos da semana, histórias sociais e um guia de direitos. O botão de crise avisa a família e pede ajuda.",
      },
    ],
    tecnologias: ["Angular", "TypeScript"],
    site: "https://fox-app-beta.vercel.app/",
    codigo: "https://github.com/viudess/fox-app",
  },
  {
    id: "pagina-foxpectrum",
    nome: "Página da Foxpectrum",
    resumo: "Apresenta o aplicativo e a proposta da startup Rapoitech a novos usuários.",
    imagem: {
      src: foxpectrumPagina,
      largura: 1220,
      altura: 914,
      alt: "Página da Foxpectrum, com a raposa roxa da marca e o convite para conhecer o projeto",
    },
    visao: [
      {
        titulo: "Problema",
        texto: "Quem ainda não conhece o aplicativo precisa entender rápido para quem ele é e no que ajuda.",
      },
      {
        titulo: "Solução",
        texto: "Uma página responsiva mostra os benefícios do produto e chama para a ação em pontos estratégicos.",
      },
    ],
    tecnologias: ["React", "Tailwind CSS"],
    site: "https://viudess.github.io/fox-site/",
    codigo: "https://github.com/viudess/fox-site",
  },
  {
    id: "psymosaic",
    nome: "Psymosaic",
    resumo: "Promove o autoconhecimento e facilita o acesso a serviços psicológicos.",
    imagem: {
      src: psymosaic,
      largura: 1220,
      altura: 912,
      alt: "Página inicial da Psymosaic, com serviços como terapia em grupo e consulta com psicólogo",
    },
    visao: [
      {
        titulo: "Problema",
        texto: "Encontrar apoio psicológico pode ser difícil para quem não sabe por onde começar.",
      },
      {
        titulo: "Solução",
        texto: "O site reúne serviços como terapia em grupo e consulta com psicólogo, e recebe voluntários.",
      },
    ],
    tecnologias: ["JavaScript", "Bootstrap"],
    site: "https://viudess.github.io/psymosaic/",
    codigo: "https://github.com/viudess/psymosaic",
  },
];
