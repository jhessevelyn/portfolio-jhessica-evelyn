export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Frontend" | "Full Stack";
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  gradient: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  name: "Jhéssica Evelyn",
  brand: "jhessica.dev",
  role: "Desenvolvedora Full Stack",
  availability: "Disponível para novos projetos",
  headline:
    "Construindo interfaces modernas, rápidas e experiências digitais memoráveis.",
  about: [
    "Sou desenvolvedora apaixonada por transformar ideias em produtos digitais bem estruturados, combinando código limpo, design cuidadoso e foco em performance.",
    "Tenho experiência criando aplicações web completas com React, Next.js, TypeScript e Node.js — da prototipação de interfaces responsivas até o deploy em produção na Vercel.",
  ],
  highlights: [
    { label: "Foco Principal", value: "Full Stack & UI" },
    { label: "Stack Base", value: "Next.js & TS" },
    { label: "Deploy & Cloud", value: "Vercel & CI/CD" },
  ],
  contact: {
    email: "contato@jhessicaevelyn.dev",
    github: "https://github.com/jhessicaevelyn",
    linkedin: "https://linkedin.com/in/jhessicaevelyn",
    location: "Brasil",
  },
  skills: [
    {
      category: "Frontend & UI",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML5 & CSS3",
        "Framer Motion",
      ],
    },
    {
      category: "Backend & Dados",
      items: [
        "Node.js",
        "REST APIs",
        "PostgreSQL",
        "Prisma",
        "Next.js API Routes",
        "Autenticação JWT/OAuth",
      ],
    },
    {
      category: "Infra & Ferramentas",
      items: [
        "Vercel",
        "Git & GitHub",
        "Docker",
        "CI/CD",
        "Figma",
        "Testes Automatizados",
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "taskflow-saas",
      title: "TaskFlow — Gestão de Projetos",
      description:
        "Aplicação Full Stack para gerenciamento de tarefas em equipe com quadros Kanban, filtros em tempo real e autenticação segura.",
      category: "Full Stack",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      githubUrl: "https://github.com/jhessicaevelyn",
      liveUrl: "https://vercel.com",
      gradient: "from-violet-600/30 via-fuchsia-600/20 to-zinc-900",
    },
    {
      id: "devmetrics-dashboard",
      title: "DevMetrics — Analytics Dashboard",
      description:
        "Painel interativo de métricas para acompanhamento de deploys, performance web (Core Web Vitals) e saúde de APIs.",
      category: "Frontend",
      tags: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
      githubUrl: "https://github.com/jhessicaevelyn",
      liveUrl: "https://vercel.com",
      gradient: "from-cyan-500/30 via-blue-600/20 to-zinc-900",
    },
    {
      id: "fintrack-api",
      title: "FinTrack — Controle Financeiro",
      description:
        "Plataforma responsiva para organização de finanças pessoais com categorização automática, metas mensais e relatórios.",
      category: "Full Stack",
      tags: ["Next.js", "Node.js", "Prisma", "Tailwind CSS"],
      githubUrl: "https://github.com/jhessicaevelyn",
      liveUrl: "https://vercel.com",
      gradient: "from-emerald-500/30 via-teal-600/20 to-zinc-900",
    },
  ] satisfies Project[],
  experience: [
    {
      period: "2024 — Presente",
      role: "Desenvolvedora Full Stack",
      company: "Projetos Independentes & Freelance",
      description:
        "Desenvolvimento de aplicações web sob medida com Next.js, TypeScript e Tailwind CSS, integrando APIs, bancos de dados e deploy contínuo na Vercel.",
    },
    {
      period: "2022 — 2024",
      role: "Desenvolvedora Frontend",
      company: "Produtos Digitais",
      description:
        "Criação de interfaces acessíveis, componentização em React, otimização de performance e colaboração direta com equipes de design.",
    },
  ] satisfies ExperienceItem[],
};
