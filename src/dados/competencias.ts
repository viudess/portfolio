export interface Competencia {
  area: string;
  /** Placa da peça 3D: 0 interface, 1 APIs, 2 IA, 3 dados. Sem camada, vale para todas. */
  camada?: number;
  nota: string;
  itens: string[];
}

export const COMPETENCIAS: Competencia[] = [
  {
    "area": "Front-end",
    "camada": 0,
    "nota": "Angular no estágio; as demais em projetos no GitHub.",
    "itens": [
      "Angular",
      "TypeScript",
      "JavaScript",
      "React",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap"
    ]
  },
  {
    "area": "Back-end",
    "camada": 1,
    "nota": "C# e .NET no dia a dia do estágio, em APIs, microsserviços e regras de negócio.",
    "itens": [
      "C#",
      ".NET Core",
      ".NET Framework",
      "APIs REST",
      "Microsserviços",
      "Node.js"
    ]
  },
  {
    "area": "IA generativa",
    "camada": 2,
    "nota": "Conexão de plataformas de IA a sistemas legados, com travas de segurança.",
    "itens": [
      "Engenharia de prompts",
      "Guardrails",
      "Agentes",
      "Segurança de LLMs",
      "Cursor"
    ]
  },
  {
    "area": "Dados",
    "camada": 3,
    "nota": "Modelagem, integração e consultas em bancos relacionais.",
    "itens": [
      "SQL Server",
      "Modelagem",
      "Queries otimizadas"
    ]
  },
  {
    "area": "Entrega e operação",
    "nota": "Do levantamento de requisitos à publicação em produção.",
    "itens": [
      "Git e GitHub",
      "CI/CD",
      "GMUD",
      "Documentação técnica",
      "Análise de causa raiz",
      "Levantamento de requisitos"
    ]
  },
  {
    "area": "Design",
    "nota": "Gosto de interfaces claras e acessíveis.",
    "itens": [
      "Figma"
    ]
  }
];
