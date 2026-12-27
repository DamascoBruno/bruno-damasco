export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  tags: string[];
  coreFocus: string;
  githubUrl: string;
  liveUrl?: string;
  image: string;
  featured: boolean;
}

export interface TechRegistryItem {
  name: string;
  iconKey: string;
  detail: string;
}

export interface TechTab {
  id: string;
  eyebrow: string;
  label: string;
  registryCode: string;
  title: string;
  subtitle: string;
  items: TechRegistryItem[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  domain: string;
  bullets: string[];
}

export const PROFILE = {
  firstName: "BRUNO",
  lastName: "DAMASCO",
  fullName: "Bruno Eduardo Damasco Sabriano da Silva",
  shortName: "Bruno Damasco",
  roleBadge: "Python · IA & Back-end Developer",
  tagline:
    "Construindo APIs assíncronas em Python e FastAPI, pipelines de IA com LLMs e validação determinística, e sistemas auditáveis preparados para produção.",
  location: "Sorocaba, SP · Brasil",
  coordinates: "Sorocaba // 23.50° S, 47.46° W",
  email: "brunodamasc03@gmail.com",
  phone: "(15) 98808-7284",
  githubUrl: "https://github.com/DamascoBruno",
  linkedinUrl: "https://www.linkedin.com/in/brunodamasco/",
  resumePath: "/Bruno_Damasco_Curriculo.pdf",
  resumeEnPath: "/Bruno_Damasco_Resume_EN.pdf",
  heroStats: [
    "Python & FastAPI",
    "IA + Structured Outputs",
    "4x Medalhista Olímpico",
    "Automação & Dados",
  ],
  aboutPillars: [
    {
      code: "01. IA APLICADA // AUDITORIA",
      title: "Extração Probabilística + Rigor Determinístico",
      description:
        "Arquitetura de pipelines com Google Gemini e Pydantic v2 onde a IA extrai dados complexos e regras em Python garantem conciliação matemática, validação de CNPJ e trilha de auditoria.",
    },
    {
      code: "02. BACK-END // AUTOMAÇÃO",
      title: "APIs Assíncronas, Filas & Telemetria",
      description:
        "Construção de back-ends resilientes com FastAPI, SQLAlchemy Async, filas ARQ + Redis, armazenamento S3/MinIO e simuladores de telemetria industrial em tempo real.",
    },
  ],
  featuredArchitecture: {
    badge: "AI_AUDIT_ENGINE",
    metricLeftLabel: "Eval_Accuracy",
    metricLeftValue: "100%",
    metricRightLabel: "Eval_Scenarios",
    metricRightValue: "7/7",
    title: "DocAudit AI: Arquitetura em 3 Camadas para Auditoria Fiscal com Gemini e Python",
    excerpt:
      "Sistemas financeiros com LLMs falham silenciosamente quando confiam apenas no modelo. O DocAudit AI separa a extração multimodal probabilística (Gemini + Structured Outputs) de um motor determinístico em Python (módulo 11 de CNPJ, conciliação e Evals) com revisão Human-in-the-Loop.",
    githubUrl: "https://github.com/DamascoBruno/docaudit-ai",
    liveUrl: "https://docauditai.vercel.app",
  },
  commitments: [
    {
      refCode: "Ref_Code // 01",
      title: "IA AUDITÁVEL",
      standard:
        "Recusamos pipelines 'caixa-preta' onde alucinações de LLMs chegam ao banco de dados sem verificação.",
      outcome:
        "Extração estruturada com Pydantic v2, score de confiança por campo, Evals automatizados e trilha AuditLog.",
      iconKey: "shield",
    },
    {
      refCode: "Ref_Code // 02",
      title: "BACK-END ASSÍNCRONO",
      standard:
        "Evitamos endpoints síncronos bloqueantes e acoplamento rígido de infraestrutura em tarefas pesadas.",
      outcome:
        "APIs FastAPI desacopladas com SQLAlchemy Async, filas ARQ + Redis, Docker Compose e storage S3/MinIO.",
      iconKey: "cpu",
    },
    {
      refCode: "Ref_Code // 03",
      title: "RIGOR ANALÍTICO",
      standard:
        "Trocamos código improvisado por modelagem matemática clara, tipagem estrita e testes reproduzíveis.",
      outcome:
        "Sistemas consistentes sob ruído — do espectro FFT industrial na OGASAI Engine aos testes Pytest e Ruff no CI.",
      iconKey: "terminal",
    },
  ],
};

export const TECH_TABS: TechTab[] = [
  {
    id: "backend",
    eyebrow: "APIs // Assíncrono",
    label: "BACK-END",
    registryCode: "Operational Registry // 01",
    title: "APIs de alta performance, persistência assíncrona e processamento em fila.",
    subtitle: "Stack principal para serviços escaláveis em Python moderno.",
    items: [
      { name: "Python 3.12+", iconKey: "python", detail: "Tipagem & Core" },
      { name: "FastAPI", iconKey: "fastapi", detail: "APIs Async REST" },
      { name: "Pydantic v2", iconKey: "pydantic", detail: "Schemas & Validação" },
      { name: "SQLAlchemy", iconKey: "sqlalchemy", detail: "ORM Assíncrono" },
      { name: "PostgreSQL", iconKey: "postgres", detail: "asyncpg & SQL" },
      { name: "ARQ + Redis", iconKey: "redis", detail: "Workers & Filas" },
    ],
  },
  {
    id: "ai",
    eyebrow: "LLMs // Validação",
    label: "IA & DADOS",
    registryCode: "Operational Registry // 02",
    title: "Engenharia de IA confiável com saída estruturada, evals e telemetria.",
    subtitle: "Modelos probabilísticos cercados por verificação determinística.",
    items: [
      { name: "Google Gemini", iconKey: "gemini", detail: "google-genai SDK" },
      { name: "Structured Out", iconKey: "structured", detail: "JSON Tipado" },
      { name: "AI Evals", iconKey: "evals", detail: "100% Routing Eval" },
      { name: "Human-in-Loop", iconKey: "hitl", detail: "Audit Workbench" },
      { name: "Telemetria FFT", iconKey: "fft", detail: "ISO 10816-3" },
      { name: "GraphQL / REST", iconKey: "api", detail: "Coleta de Dados" },
    ],
  },
  {
    id: "infra",
    eyebrow: "Cloud // Qualidade",
    label: "DEVOPS & WEB",
    registryCode: "Operational Registry // 03",
    title: "Entrega containerizada, armazenamento em nuvem, CI/CD e interfaces modernas.",
    subtitle: "Do Pytest e Docker Compose até interfaces em Next.js e TypeScript.",
    items: [
      { name: "Docker", iconKey: "docker", detail: "Multi-container" },
      { name: "S3 / MinIO", iconKey: "storage", detail: "boto3 Object Store" },
      { name: "Pytest + Ruff", iconKey: "pytest", detail: "Testes & Lint" },
      { name: "GitHub Actions", iconKey: "actions", detail: "CI/CD Pipelines" },
      { name: "Next.js + TS", iconKey: "nextjs", detail: "Interfaces Web" },
      { name: "Git & SQLite", iconKey: "git", detail: "aiosqlite & CLI" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "docaudit-ai",
    index: "PROJECT_01",
    title: "DocAudit AI",
    category: "IA & Auditoria Back-end",
    summary:
      "Plataforma full-stack de extração e auditoria fiscal com Google Gemini, motor determinístico em Python e revisão Human-in-the-Loop.",
    description:
      "Sistema em 3 camadas que separa a extração multimodal probabilística (Google Gemini + Pydantic v2 Structured Outputs com score de confiança e observabilidade de tokens/custo) de um motor determinístico em Python (validação de CNPJ módulo 11, conciliação matemática e consistência de datas). Inclui filas assíncronas ARQ + Redis, storage S3/MinIO, suíte de Evals automatizados (7/7 cenários) e trilha de auditoria imutável.",
    tags: ["Python", "FastAPI", "Google Gemini", "Pydantic v2", "ARQ + Redis", "Next.js"],
    coreFocus: "Separação entre extração probabilística por LLM e auditoria determinística de regras fiscais.",
    githubUrl: "https://github.com/DamascoBruno/docaudit-ai",
    liveUrl: "https://docauditai.vercel.app",
    image: "/images/proj-docaudit.png",
    featured: true,
  },
  {
    slug: "ogasai-engine",
    index: "PROJECT_02",
    title: "OGASAI Engine",
    category: "Python & Telemetria Industrial",
    summary:
      "Plataforma de telemetria preditiva offshore e descarbonização com FastAPI, simulador Physical Twin e espectro FFT.",
    description:
      "Back-end em FastAPI, Pydantic e SQLite acoplado a um simulador físico stateful de ativos rotativos (Turbocompressor TC-01 e Bomba BT-02). Sintetiza espectro de vibração FFT de 40 canais sob a norma ISO 10816-3, calcula emissões de CO₂ correlacionadas à eficiência termodinâmica e persiste ordens de serviço em banco relacional, exibido em HMI ISA 101 a 60 FPS.",
    tags: ["Python", "FastAPI", "SQLite", "Pydantic", "FFT / Telemetria", "HTML5 Canvas"],
    coreFocus: "Correlação em tempo real entre severidade de vibração mecânica (FFT) e emissões industriais.",
    githubUrl: "https://github.com/DamascoBruno/OgasaiEngine",
    image: "/images/proj-ogasai.png",
    featured: true,
  },
  {
    slug: "profile-engine",
    index: "PROJECT_03",
    title: "Profile Automation Engine",
    category: "Automação Python & GraphQL",
    summary:
      "Motor em Python puro integrado às APIs GraphQL e REST do GitHub via Actions para gerar painéis e SVGs dinâmicos.",
    description:
      "Pipeline automatizado escrito exclusivamente com a biblioteca padrão do Python (urllib, json, base64, pathlib) que consulta a API GraphQL do GitHub (com fallback automático para REST), consolida métricas de 52 semanas de contribuições e renderiza dinamicamente cards técnicos e gráficos vetoriais SVG.",
    tags: ["Python", "GitHub GraphQL", "REST API", "GitHub Actions", "SVG Engine"],
    coreFocus: "Zero dependências externas com fallback resiliente entre GraphQL e REST em CI agendado.",
    githubUrl: "https://github.com/DamascoBruno/DamascoBruno",
    image: "/images/proj-profile.png",
    featured: true,
  },
  {
    slug: "mymoney",
    index: "PROJECT_04",
    title: "MyMoney CLI",
    category: "Python CLI & Persistência",
    summary:
      "Gerenciador financeiro pessoal via terminal em Python com persistência estruturada em JSON e relatórios de fluxo.",
    description:
      "Aplicação CLI leve desenvolvida em Python puro para controle de receitas, despesas e balanço financeiro líquido. Estrutura operações CRUD em arquivo JSON persistente com validação de entradas e sumarização imediata no terminal.",
    tags: ["Python", "CLI", "JSON", "Clean Logic"],
    coreFocus: "Modelagem simples, previsível e livre de dependências para manipulação segura de registros locais.",
    githubUrl: "https://github.com/DamascoBruno/MyMoney",
    image: "/images/proj-mymoney.png",
    featured: false,
  },
  {
    slug: "techlearn",
    index: "PROJECT_05",
    title: "TechLearn Toyota",
    category: "Plataforma Educacional Industrial",
    summary:
      "Plataforma gamificada de treinamento técnico para aprendizes industriais com suporte offline, quizzes e painel supervisor.",
    description:
      "SPA zero-dependência desenvolvida para capacitação técnica em segurança industrial (NR-10/NR-12/LOTO), lógica Ladder, Programação C, CLP Toyota e Toyota Way. Conta com flashcards, ranking, banco de questões para supervisores, exportação CSV/PDF e funcionamento offline via Service Worker.",
    tags: ["JavaScript", "HTML5", "CSS3", "Service Worker", "LocalStorage"],
    coreFocus: "Arquitetura resiliente offline-first e gamificação aplicada ao treinamento técnico industrial.",
    githubUrl: "https://github.com/DamascoBruno/Projeto_TechLearn",
    liveUrl: "https://damascobruno.github.io/Projeto_TechLearn/",
    image: "/images/proj-techlearn.png",
    featured: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "toyota",
    period: "JAN/2026 – PRESENTE",
    company: "Toyota",
    role: "Aprendiz de Manutenção",
    location: "Sorocaba, SP",
    domain: "AUTOMAÇÃO // ROBÓTICA",
    bullets: [
      "Atuação na montagem, análise técnica e programação de robô e sensores para estação de trabalho industrial.",
      "Diagnóstico e resolução de problemas complexos em linha de produção, aplicando lógica de programação à mecatrônica e automação.",
    ],
  },
  {
    id: "schaeffler",
    period: "OUT/2025 – JAN/2026",
    company: "Schaeffler",
    role: "Aprendiz Industrial",
    location: "Sorocaba, SP",
    domain: "PRECISÃO // QUALIDADE",
    bullets: [
      "Execução de rotinas industriais de alta precisão e conformidade técnica ao longo de 4 meses.",
      "Fortalecimento de disciplina analítica, trabalho em equipe e processos de melhoria contínua.",
    ],
  },
  {
    id: "beem",
    period: "2025 · 10 MESES",
    company: "Programa BEEM",
    role: "Aluno Monitor de Matemática",
    location: "Sorocaba, SP",
    domain: "ENSINO // LÓGICA",
    bullets: [
      "Mentoria de aproximadamente 90 estudantes do Ensino Médio na preparação para as olimpíadas OMASP e OBMEP.",
      "Desenvolvimento de didática técnica e estruturação lógica passo a passo para resolução de problemas complexos.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    institution: "FATEC Sorocaba",
    period: "Jul/2026 – Jul/2029 (Previsão)",
    focus: "Engenharia de Software, Estruturas de Dados, Bancos de Dados e Desenvolvimento Back-end.",
  },
  {
    degree: "Técnico em Mecatrônica",
    institution: "SENAI Santa Rosália",
    period: "Jan/2026 – Dez/2027 (Em curso)",
    focus: "Automação Industrial, CLPs, Lógica de Programação, Eletrônica e Sistemas Ciberfísicos.",
  },
];

export const AWARDS = [
  { title: "2x Medalha de Prata", event: "OMASP — Olimpíada de Matemática do Estado de SP" },
  { title: "1x Medalha de Prata", event: "OLISP — Olimpíada Lógica do Estado de São Paulo" },
  { title: "1x Medalha de Bronze", event: "OBMEP — Olimpíada Brasileira de Matemática" },
];

export const CAPABILITY_MATRIX = [
  {
    title: "Back-end & APIs",
    summary: "Arquitetura de APIs assíncronas, tipagem forte e processamento resiliente em fila.",
    tags: ["Python", "FastAPI", "Pydantic v2", "SQLAlchemy Async", "ARQ + Redis"],
  },
  {
    title: "IA & Validação",
    summary: "Pipelines com LLMs controlados por regras determinísticas e métricas de avaliação.",
    tags: ["Google Gemini", "Structured Outputs", "Evals", "Human-in-the-Loop", "Observabilidade"],
  },
  {
    title: "Dados & Infra",
    summary: "Persistência relacional, object storage e ambientes containerizados prontos para CI/CD.",
    tags: ["PostgreSQL", "SQLite / SQL Server", "Docker Compose", "S3 / MinIO", "GitHub Actions"],
  },
  {
    title: "Qualidade & Web",
    summary: "Testes automatizados, linting estrito e interfaces focadas em operação e auditoria.",
    tags: ["Pytest", "Ruff", "Next.js", "TypeScript", "React / Tailwind"],
  },
];
