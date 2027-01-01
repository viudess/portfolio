import foxpectrumApp from "../imagens/foxpectrum-app.webp";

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
  situacao?: string;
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

export const BOT_ATAS = {
  id: "bot-atas",
  nome: "Bot Atas",
  resumo: "IA que participa da reunião com você: transcreve, organiza os pontos principais e entrega a ata pronta.",
  situacao: "Hackathon InovaDay",
  visao: [
    {
      titulo: "Ideia",
      texto: "E se uma IA pudesse participar da reunião com você? O Bot Atas nasceu dessa pergunta, no InovaDay, o hackathon do Banco Daycoval.",
    },
    {
      titulo: "Durante a reunião",
      texto: "Acompanha em tempo real, transcreve tudo e identifica responsáveis e prazos. Também pesquisa e contextualiza dúvidas na hora.",
    },
    {
      titulo: "Depois da reunião",
      texto: "Entrega a ata pronta e gera planilhas e documentos a partir do que foi discutido, para a conversa virar ação.",
    },
  ] satisfies Topico[],
  bastidores: [
    {
      titulo: "Valor para o negócio",
      texto: "Mais produtividade e organização, com menos retrabalho depois de cada reunião.",
    },
    {
      titulo: "Equipe",
      texto: "Eduardo Viudes Chorro, Mirela Queiroz, Gustavo Figueiredo e Manoela Procópio.",
    },
  ] satisfies Topico[],
};

export const MAGIC_SAND = {
  id: "magic-sand",
  nome: "Magic Sand",
  resumo: "Caixa de areia interativa que ensina topografia: a pessoa molda o terreno e a projeção responde na hora.",
  situacao: "2º lugar no NEXT 2025",
  visao: [
    {
      titulo: "Objetivo",
      texto: "Ensinar topografia, relevo e meio ambiente de forma prática e imersiva, com a mão na areia.",
    },
    {
      titulo: "Solução",
      texto: "A areia vira ilhas, mares e montanhas em tempo real, conforme a mão molda o terreno. Jogos como pescaria, proteção de animais e desafios de memória completam a experiência.",
    },
    {
      titulo: "Resultado",
      texto: "2º lugar em Iniciação Científica no NEXT 2025, o evento de inovação da FIAP, entre 33 projetos da categoria.",
    },
  ] satisfies Topico[],
  bastidores: [
    {
      titulo: "Equipe",
      texto: "Eduardo Viudes Chorro, Pedro Araújo, Giovanna Luiza Bento, Gabriel José Spioni Estevão e Luana Gomes da Silva, com orientação de Mauricio Neto.",
    },
    {
      titulo: "Próximo passo",
      texto: "Levar a ideia para áreas grandes, com drones, sensores e visão computacional, para monitorar regiões rurais e ajudar a prevenir riscos como queimadas.",
    },
  ] satisfies Topico[],
};

export const OUTROS_PROJETOS: OutroProjeto[] = [
  {
    id: "foxpectrum",
    nome: "Foxpectrum",
    resumo: "Organizador de rotina familiar que apoia pessoas neurodivergentes e quem as acompanha.",
    situacao: "2º lugar na Future Fest 2024",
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
      {
        titulo: "Resultado",
        texto: "O projeto do grupo ficou em 2º lugar na Future Fest 2024, da FIAP.",
      },
    ],
    tecnologias: ["Angular", "TypeScript"],
    site: "https://fox-app-beta.vercel.app/",
    codigo: "https://github.com/viudess/fox-app",
  },
];
