/**
 * Conteúdo do portfólio centralizado em um único arquivo.
 * Para personalizar o site, edite apenas este arquivo.
 * Itens marcados com "EDITAR" são espaços reservados para dados que ainda precisam ser preenchidos.
 */

export const profile = {
  name: "Pedro Henrique Bispo de Oliveira",
  shortName: "Pedro Henrique",
  role: "TI · Engenharia · Automação",
  headline:
    "Conecto Tecnologia da Informação, Engenharia e Automação para desenvolver soluções inteligentes e eficientes.",
  objective:
    "Profissional em formação construindo carreira em Engenharia de Controle e Automação, com a experiência em TI como diferencial.",
  // EDITAR: substitua pelos seus links reais
  links: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    email: "seu-email@exemplo.com",
    // EDITAR: coloque o PDF em /public/curriculo.pdf
    resume: "/curriculo.pdf",
  },
};

export const about = {
  paragraphs: [
    "Minha trajetória começou na formação técnica no SENAI, onde descobri que o que mais me motiva não é apenas escrever código, mas entender como sistemas, equipamentos e processos se conectam.",
    "Desenvolvi aplicações web completas, participei por cerca de dois anos da Olimpíada Brasileira de Robótica e atuei em Governança de TI na JSL. Cada experiência reforçou o mesmo direcionamento: a Engenharia de Controle e Automação.",
    "Busco aplicar pensamento lógico, organização de processos e tecnologia para resolver problemas reais — do software ao hardware.",
  ],
  traits: [
    "Curiosidade técnica",
    "Pensamento lógico",
    "Adaptabilidade",
    "Iniciativa",
    "Pragmatismo",
    "Foco em soluções",
  ],
  intersections: [
    "Engenharia de Controle e Automação",
    "Tecnologia da Informação",
    "Desenvolvimento de software",
    "Sistemas embarcados e robótica",
    "Automação de processos",
    "Governança de TI",
    "Análise de dados",
  ],
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  goal: string;
  contribution: string[];
  stack: string[];
  results: string[];
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: "obr",
    tag: "Robótica · Hardware + Software",
    title: "Olimpíada Brasileira de Robótica — OBR",
    summary:
      "Cerca de dois anos programando, construindo e mantendo robôs autônomos em competição nacional.",
    highlight: "10º lugar entre 174 equipes",
    problem:
      "Construir um robô autônomo capaz de cumprir desafios de percurso e resgate, com tempo e recursos limitados.",
    goal:
      "Integrar sensores, atuadores e lógica de controle em um sistema confiável sob condições reais de competição.",
    contribution: [
      "Programação da lógica de controle do robô",
      "Construção e manutenção de componentes mecânicos e eletrônicos",
      "Uso de Arduino e Raspberry Pi na integração hardware–software",
      "Testes, diagnóstico de falhas e ajustes iterativos em equipe",
    ],
    stack: ["Arduino", "Raspberry Pi", "Sensores", "Lógica de programação"],
    results: [
      "10º lugar entre 174 equipes",
      "Base prática em robótica, integração de sistemas e trabalho em equipe",
    ],
  },
  {
    id: "filazero",
    tag: "Sistema · Integração full stack",
    title: "FilaZero — Autoatendimento para cantina",
    summary:
      "Sistema de pedidos inspirado em totens comerciais, integrando interface, API e banco de dados.",
    problem:
      "Filas e processos manuais tornavam lentos os pedidos na cantina escolar.",
    goal:
      "Modernizar o fluxo de pedidos com autoatendimento e dar à administração controle sobre estoque e registros.",
    contribution: [
      "Interface de autoatendimento e estruturação dos fluxos de navegação",
      "API REST com Node.js e Express",
      "Integração com banco de dados MySQL",
      "Autenticação e controle de permissões",
      "Painel administrativo e gerenciamento de estoque",
      "Registro de pedidos integrando frontend, backend e banco",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js", "Express", "MySQL"],
    results: [
      "Fluxo de pedidos de ponta a ponta, do totem ao registro no banco",
      "Aplicação de conceitos de segurança e arquitetura de software",
    ],
  },
];

export type Experience = {
  period: string;
  title: string;
  org: string;
  description: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    period: "Programa de férias", // EDITAR: adicione o período (ex.: Jan–Fev 2026)
    title: "Governança de TI",
    org: "JSL",
    description:
      "Uso de dados e ferramentas corporativas para apoiar decisões e melhorar a eficiência operacional.",
    points: [
      "Dashboards no FreshService",
      "Acompanhamento de indicadores de atendimento e SLA",
      "Análise de chamados abertos, resolvidos e pendentes",
      "Organização de informações e permissões",
      "Apoio à resolução de chamados",
    ],
  },
  {
    period: "~2 anos", // EDITAR: adicione os anos de participação
    title: "Equipe de robótica",
    org: "Olimpíada Brasileira de Robótica",
    description: "Programação, construção e manutenção de robôs autônomos.",
    points: ["Arduino e Raspberry Pi", "10º lugar entre 174 equipes"],
  },
  {
    period: "Formação técnica", // EDITAR: adicione o período
    title: "Atividades acadêmicas e workshops",
    org: "SENAI",
    description:
      "Projetos acadêmicos, experimentos e workshops de tecnologia ao longo da formação.",
    points: ["Workshops de tecnologia", "Projetos acadêmicos e experimentais"],
  },
  {
    period: "Voluntariado",
    title: "Atividades educacionais de programação",
    org: "Voluntário", // EDITAR: nome da instituição
    description: "Apoio voluntário no ensino de programação.",
    points: ["Compartilhamento de conhecimento em lógica e programação"],
  },
];

export const skillGroups = [
  {
    title: "Automação & Embarcados",
    items: ["Arduino", "Raspberry Pi", "Robótica", "Integração hardware–software", "Python (básico)"],
  },
  {
    title: "Desenvolvimento",
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js", "Express", "MySQL", "PHP (básico)", "Java (básico)", "Git"],
  },
  {
    title: "Dados & Processos",
    items: ["Power BI", "Office", "Scrum", "Kanban", "Melhoria de processos"],
  },
  {
    title: "Governança & Segurança",
    items: ["FreshService", "Indicadores e SLA", "Gestão de permissões", "Cibersegurança"],
  },
];

export const education = [
  { title: "Formação técnica", org: "SENAI", detail: "EDITAR: nome do curso e período" },
  { title: "Formação complementar em cibersegurança", org: "Cursos de tecnologia", detail: "EDITAR: instituição e carga horária" },
  { title: "Cursos Fortinet", org: "Fortinet", detail: "EDITAR: nomes dos cursos concluídos" },
];

/** Itens da navegação; o id corresponde ao id de cada seção */
export const navItems = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "competencias", label: "Competências" },
  { id: "formacao", label: "Formação" },
  { id: "contato", label: "Contato" },
];
