export interface Etapa {
  tipo: "trabalho" | "estudo";
  /** Nome usado na linha do tempo. */
  curto: string;
  /** Ano e mês, como "2025-09". Sem `ate`, vai até hoje. */
  de: string;
  ate?: string;
  periodo: string;
  titulo: string;
  onde: string;
  itens: string[];
}

/** Da mais recente para a mais antiga. */
export const TRAJETORIA: Etapa[] = [
  {
    "tipo": "trabalho",
    "curto": "Banco Daycoval",
    "de": "2025-09",
    "periodo": "set. 2025 – hoje",
    "titulo": "Desenvolvedor, IA e Inovação",
    "onde": "Banco Daycoval, estágio",
    "itens": [
      "Desenvolvo e mantenho APIs REST e microsserviços em C# e .NET, e telas em Angular.",
      "Crio prompts e guardrails para agentes de IA integrados aos sistemas do banco.",
      "Atendo casos de uso de Jurídico, Atendimento, Segurança da Informação e HelpDesk.",
      "Levanto requisitos com as áreas e cuido da documentação e das GMUDs até a produção."
    ]
  },
  {
    "tipo": "trabalho",
    "curto": "FIAP, infraestrutura",
    "de": "2025-07",
    "ate": "2025-09",
    "periodo": "jul. – set. 2025",
    "titulo": "Monitor de Infraestrutura",
    "onde": "FIAP, estágio",
    "itens": [
      "Dei suporte a professores e alunos nos laboratórios.",
      "Usei o Prompt de Comando para gerir IPs, acessos e distribuição de arquivos.",
      "Conduzi demonstrações de tecnologia em escolas parceiras."
    ]
  },
  {
    "tipo": "estudo",
    "curto": "Engenharia de Software",
    "de": "2025-02",
    "ate": "2028-12",
    "periodo": "fev. 2025 – dez. 2028, em andamento",
    "titulo": "Bacharelado em Engenharia de Software",
    "onde": "FIAP",
    "itens": [
      "Desenvolvimento, arquitetura de soluções e metodologias ágeis, em projetos práticos."
    ]
  },
  {
    "tipo": "estudo",
    "curto": "Técnico em TI",
    "de": "2023-02",
    "ate": "2024-11",
    "periodo": "fev. 2023 – nov. 2024",
    "titulo": "Ensino médio técnico em Tecnologia da Informação",
    "onde": "FIAP, Lins de Vasconcelos",
    "itens": [
      "Primeiro contato com programação e origem da escolha pela carreira."
    ]
  }
];
