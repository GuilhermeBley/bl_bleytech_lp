/*
 * Static site content. Everything a visitor reads lives here, so copy changes
 * never require touching components.
 */

export const company = {
  name: "BleyTech",
  legalName: "Guilherme Camargo Bley LTDA",
  cnpj: "66.248.053/0001-34",
  city: "Sorocaba - SP",
  foundedYear: 2026,
  email: "guilhermecbley@gmail.com",
  whatsappNumber: "5515996688685",
  phoneDisplay: "(15) 99668-8685",
  linkedinUrl: "https://www.linkedin.com/in/guilhermebley/",
  githubUrl: "https://github.com/GuilhermeBley",
} as const

const defaultWhatsappMessage = "Olá, BleyTech! Gostaria de conversar sobre um projeto."

export function buildWhatsappUrl(message: string = defaultWhatsappMessage): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const sectionIds = {
  services: "servicos",
  differentials: "diferenciais",
  process: "como-trabalhamos",
  stack: "tecnologias",
  about: "sobre",
  faq: "duvidas",
  contact: "contato",
} as const

export const navItems = [
  { label: "Serviços", href: `#${sectionIds.services}` },
  { label: "Diferenciais", href: `#${sectionIds.differentials}` },
  { label: "Como trabalhamos", href: `#${sectionIds.process}` },
  { label: "Tecnologias", href: `#${sectionIds.stack}` },
  { label: "Sobre", href: `#${sectionIds.about}` },
  { label: "Dúvidas", href: `#${sectionIds.faq}` },
] as const

export const hero = {
  eyebrow: "Desenvolvimento de software · Cloud · Suporte em TI",
  titleLead: "Software sob medida,",
  titleHighlight: "do código à nuvem.",
  description:
    "A BleyTech desenvolve sistemas web, APIs, integrações e automações para empresas que precisam de tecnologia confiável — com engenharia de qualidade, nuvem bem configurada e suporte de quem construiu.",
  primaryCta: "Solicitar orçamento",
  secondaryCta: "Conhecer serviços",
  highlights: ["Certificações Microsoft Azure", "Atendimento em todo o Brasil", "Empresa formalizada (CNPJ)"],
} as const

export const marqueeTechnologies = [
  ".NET",
  "C#",
  "ASP.NET Core",
  "React",
  "TypeScript",
  "Blazor",
  "Python",
  "Microsoft Azure",
  "Google Cloud",
  "AWS",
  "SQL Server",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Azure Service Bus",
  "RabbitMQ",
  "GitHub Actions",
  "Azure DevOps",
] as const

export type ServiceIcon = "web" | "integration" | "cloud" | "automation" | "ai" | "support"

export interface Service {
  icon: ServiceIcon
  title: string
  description: string
  tags: readonly string[]
}

export const services: readonly Service[] = [
  {
    icon: "web",
    title: "Sistemas web sob medida",
    description:
      "Portais, painéis administrativos e aplicações de negócio construídos em torno do seu processo — não o contrário.",
    tags: ["React", "Blazor", "ASP.NET Core"],
  },
  {
    icon: "integration",
    title: "APIs e integrações",
    description:
      "Conectamos seus sistemas a ERPs, gateways de pagamento, marketplaces e parceiros com APIs REST, SOAP e webhooks seguros e documentados.",
    tags: ["REST", "SOAP", "Webhooks"],
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    description:
      "Arquitetura, migração e otimização de custos em Azure, Google Cloud e AWS, com pipelines de CI/CD que tornam cada entrega previsível.",
    tags: ["Azure", "CI/CD", "Docker"],
  },
  {
    icon: "automation",
    title: "Automação e dados",
    description:
      "Robôs de coleta de dados (crawlers), processamento assíncrono com filas e rotinas que eliminam trabalho manual e repetitivo.",
    tags: ["Crawlers", "Filas", "Functions"],
  },
  {
    icon: "ai",
    title: "IA aplicada ao negócio",
    description:
      "Modelos de linguagem integrados aos seus sistemas: atendimento, classificação de documentos, extração de dados e assistentes internos.",
    tags: ["LLMs", "Azure OpenAI", "RAG"],
  },
  {
    icon: "support",
    title: "Suporte e modernização",
    description:
      "Sustentação de sistemas existentes, correção de falhas, ganho de performance e modernização de aplicações legadas em .NET Framework.",
    tags: ["Sustentação", "Performance", "Legado"],
  },
]

export type DifferentialIcon = "architecture" | "performance" | "direct" | "transparency"

export const differentials = {
  eyebrow: "Por que a BleyTech",
  title: "Tecnologia feita para durar e para crescer com você.",
  description:
    "Software barato que vira problema sai caro. Por isso, cada projeto é tratado como produto: bem arquitetado, testado e pronto para evoluir.",
  items: [
    {
      icon: "architecture",
      title: "Engenharia, não improviso",
      description:
        "Boas práticas como TDD, DDD, Clean Architecture e CQRS para que o seu sistema continue fácil de manter e evoluir.",
    },
    {
      icon: "performance",
      title: "Performance como requisito",
      description:
        "Consultas otimizadas, cache e processamento assíncrono. Experiência em reduzir pela metade o tempo de espera de aplicações em produção.",
    },
    {
      icon: "direct",
      title: "Fale direto com quem desenvolve",
      description:
        "Sem intermediários: você conversa com o engenheiro responsável pelo seu projeto, do primeiro contato ao suporte.",
    },
    {
      icon: "transparency",
      title: "Transparência em cada etapa",
      description:
        "Entregas incrementais, demonstrações frequentes e documentação de código e processos. Você sabe sempre onde o projeto está.",
    },
  ] satisfies { icon: DifferentialIcon; title: string; description: string }[],
  stats: [
    { value: "5+", label: "anos construindo software" },
    { value: "3", label: "nuvens: Azure, Google Cloud e AWS" },
    { value: "3", label: "certificações Microsoft Azure" },
    { value: "90+", label: "projetos open source no GitHub" },
  ],
} as const

export const processSteps = [
  {
    title: "Conversa inicial",
    description: "Entendemos o seu negócio, o problema e onde a tecnologia pode gerar resultado. Sem compromisso.",
  },
  {
    title: "Proposta clara",
    description: "Escopo, prazos e investimento definidos por escrito, divididos em etapas com entregáveis objetivos.",
  },
  {
    title: "Desenvolvimento em ciclos",
    description: "Entregas incrementais com demonstrações frequentes, para você acompanhar e ajustar a rota a tempo.",
  },
  {
    title: "Entrega e suporte",
    description: "Publicação na nuvem, documentação e acompanhamento pós-entrega com planos de sustentação.",
  },
] as const

export const stackGroups = [
  { title: "Back-end", items: [".NET / C#", "ASP.NET Core", "Python", "Node.js", "REST & SOAP"] },
  { title: "Front-end", items: ["React", "TypeScript", "Blazor", "Angular", "Tailwind CSS"] },
  { title: "Dados", items: ["SQL Server", "PostgreSQL", "MySQL", "Oracle", "Azure Storage"] },
  { title: "Cloud & DevOps", items: ["Microsoft Azure", "Google Cloud", "AWS", "Docker", "CI/CD"] },
  { title: "Mensageria & observabilidade", items: ["Azure Service Bus", "RabbitMQ", "Azure Functions", "OpenTelemetry"] },
  { title: "Arquitetura & qualidade", items: ["Clean Architecture", "DDD", "CQRS", "TDD"] },
] as const

export const about = {
  eyebrow: "Sobre a BleyTech",
  title: "Uma empresa de engenharia, com atendimento de perto.",
  paragraphs: [
    "A BleyTech nasceu em 2026, em Sorocaba-SP, para levar a empresas de todos os portes o mesmo padrão de engenharia usado em sistemas corporativos: código testado, arquitetura pensada para crescer e nuvem configurada do jeito certo.",
    "À frente da empresa está Guilherme Bley, desenvolvedor full-stack que constrói software desde 2021, com atuação em aplicações web de alta demanda, integrações, filas, crawlers e arquitetura de dados — e que também atua como monitor de Cloud, ajudando novos profissionais a dar os primeiros passos em Azure e Google Cloud.",
  ],
  founder: {
    name: "Guilherme Bley",
    role: "Fundador & engenheiro de software",
    initials: "GB",
    education: "Análise e Desenvolvimento de Sistemas — Fatec Sorocaba",
    certifications: [
      { code: "AZ-204", name: "Azure Developer Associate" },
      { code: "DP-900", name: "Azure Data Fundamentals" },
      { code: "AZ-900", name: "Azure Fundamentals" },
    ],
  },
} as const

export const faqItems = [
  {
    question: "A BleyTech atende empresas de qualquer porte?",
    answer:
      "Sim. Atendemos desde pequenos negócios que precisam do primeiro sistema até empresas que buscam reforço técnico para projetos, integrações ou sustentação de sistemas existentes.",
  },
  {
    question: "Vocês atendem fora de Sorocaba?",
    answer:
      "Sim. A empresa fica em Sorocaba-SP, mas o trabalho é feito de forma remota para todo o Brasil, com reuniões por vídeo e acompanhamento contínuo.",
  },
  {
    question: "Como funciona o orçamento?",
    answer:
      "Tudo começa com uma conversa para entender a necessidade. Em seguida enviamos uma proposta com escopo, etapas, prazos e investimento. Projetos podem ser fechados por escopo ou por horas mensais, conforme o caso.",
  },
  {
    question: "Posso contratar apenas manutenção de um sistema que já existe?",
    answer:
      "Pode. Fazemos diagnóstico, correção de falhas, melhoria de performance e evolução de sistemas existentes, inclusive aplicações legadas em .NET Framework.",
  },
  {
    question: "Vocês oferecem suporte depois da entrega?",
    answer:
      "Sim. Após a publicação há um período de acompanhamento e, se fizer sentido, um plano de sustentação mensal com monitoramento, correções e pequenas evoluções.",
  },
  {
    question: "A BleyTech emite nota fiscal?",
    answer: `Sim. A BleyTech é uma empresa formalizada (${company.legalName}, CNPJ ${company.cnpj}) e emite nota fiscal de serviços.`,
  },
] as const

export const projectTypes = [
  "Sistema web",
  "API / integração",
  "Cloud / DevOps",
  "Automação",
  "IA",
  "Suporte / manutenção",
  "Outro",
] as const
