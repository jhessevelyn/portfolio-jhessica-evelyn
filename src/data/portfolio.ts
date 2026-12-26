export type Locale = "pt" | "en";

export interface ProjectItem {
  id: string;
  featured?: boolean;
  title: string;
  titleItalicPart?: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
  githubUrl?: string;
  tags: string[];
  pokeballDecoration?: boolean;
}

export interface StackCategory {
  title: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  current?: boolean;
}

export interface InfoStripItem {
  label: string;
  value: string;
}

export interface PortfolioContent {
  nav: {
    projects: string;
    stack: string;
    education: string;
    contact: string;
  };
  hero: {
    locationBadge: string;
    firstName: string;
    lastName: string;
    role: string;
    bio: string;
    featuredNotePrefix: string;
    featuredNoteText: string;
    playerLabel: string;
    playerRole: string;
    archTitle: string;
    archSubtitle: string;
    archInterface: string;
    archApi: string;
    archRag: string;
    archData: string;
    archCaption: string;
  };
  infoStrip: InfoStripItem[];
  projectsSection: {
    number: string;
    title: string;
    featuredBadge: string;
    githubLabel: string;
    items: ProjectItem[];
  };
  stackSection: {
    number: string;
    title: string;
    categories: StackCategory[];
  };
  educationSection: {
    number: string;
    title: string;
    items: EducationItem[];
  };
  contactSection: {
    title: string;
    subtitle: string;
    footerRight: string;
  };
}

export const contactLinks = {
  email: "tech.jhess@gmail.com",
  github: "https://github.com/jhessevelyn",
  linkedin: "https://www.linkedin.com/in/jhessica-evelyn-42669818a/",
  name: "Jhessica Evelyn",
};

export const portfolioContent: Record<Locale, PortfolioContent> = {
  pt: {
    nav: {
      projects: "Projetos",
      stack: "Stack",
      education: "Formação",
      contact: "Contato",
    },
    hero: {
      locationBadge: "Brasília, DF, Brasil · Disponível para trabalho remoto",
      firstName: "Jhessica",
      lastName: "Evelyn",
      role: "Desenvolvedora Backend/Full-Stack | Python · FastAPI · React | IA Generativa — RAG, LangChain, OpenAI",
      bio: "Experiência em projetos freelancer e autônomos desde 2019, desde a faculdade. Trabalho com backend, full-stack e IA Generativa — de APIs em Python a assistentes com RAG e respostas com fontes citadas.",
      featuredNotePrefix: "Em destaque:",
      featuredNoteText: "Sócio Digital e Pokédex full-stack",
      playerLabel: "PLAYER 01",
      playerRole: "Backend / Full-Stack · IA Generativa",
      archTitle: "Sócio Digital",
      archSubtitle: "arquitetura",
      archInterface: "interface",
      archApi: "API",
      archRag: "RAG",
      archData: "dados",
      archCaption:
        "Respostas com fontes citadas, a partir de trechos de normas recuperados via RAG.",
    },
    infoStrip: [
      { label: "Base", value: "Brasília, DF, Brasil" },
      { label: "Modalidade", value: "Remoto — disponível" },
      {
        label: "Trajetória",
        value: "Projetos freelancer/autônomos desde 2019",
      },
      {
        label: "Idiomas",
        value: "Português nativo · Inglês avançado (C1) · Espanhol avançado",
      },
    ],
    projectsSection: {
      number: "01",
      title: "Projetos em destaque",
      featuredBadge: "Projeto em destaque",
      githubLabel: "Ver no GitHub",
      items: [
        {
          id: "socio-digital",
          featured: true,
          title: "Sócio",
          titleItalicPart: "Digital",
          subtitle:
            "Challenge 2 da Residência em IA (RES-IA — UnB + Instituto Eldorado) · Frente: cientista de dados",
          description:
            "Assistente fiscal para MEIs e pequenos negócios brasileiros. As respostas são construídas a partir de trechos de normas recuperados com RAG no Qdrant e apresentam as fontes citadas, com modelo DeepSeek em produção.",
          bullets: [
            "Embeddings e reranker locais",
            "Recuperação de trechos de normas com Qdrant (RAG)",
            "Respostas com fontes citadas",
          ],
          githubUrl: "https://github.com/jhessevelyn",
          tags: [
            "React",
            "TypeScript",
            "FastAPI",
            "PostgreSQL",
            "Redis",
            "Qdrant",
            "RAG",
            "DeepSeek",
          ],
        },
        {
          id: "pokedex-fullstack",
          featured: true,
          title: "Pokédex full-stack",
          subtitle: "Aplicação full-stack · API REST + interface web",
          description:
            "Aplicação full-stack com API REST em FastAPI e interface em React + Vite — do backend em Python à tela, construída de ponta a ponta.",
          bullets: [
            "Backend em Python com FastAPI, expondo API REST",
            "Interface em React + Vite consumindo a API",
            "Projeto full-stack de ponta a ponta",
          ],
          tags: ["Python", "FastAPI", "APIs REST", "React", "Vite"],
          pokeballDecoration: true,
        },
        {
          id: "chatbot-whatsapp-ifb",
          title: "Chatbot de WhatsApp — IFB Campus São Sebastião",
          description:
            "Chatbot que atendeu a população interessada no edital do processo seletivo de ADS. Construído com n8n e WAHA, hospedado no Railway, com controle de estado das conversas em Google Sheets.",
          tags: ["n8n", "WAHA", "WhatsApp", "Railway", "Google Sheets"],
        },
        {
          id: "pulseflow",
          title: "PulseFlow",
          description: "Projeto da Residência em IA (UnB).",
          tags: ["Residência em IA", "UnB"],
        },
      ],
    },
    stackSection: {
      number: "02",
      title: "Stack",
      categories: [
        {
          title: "Backend e APIs",
          items: ["Python", "Django", "FastAPI", "APIs REST", "SQL"],
        },
        {
          title: "Frontend e mobile",
          items: [
            "JavaScript",
            "TypeScript",
            "React.js / Vite",
            "Swift — experiência e certificação",
          ],
        },
        {
          title: "IA Generativa",
          items: [
            "LangChain",
            "RAG",
            "Banco vetorial",
            "APIs da OpenAI",
            "Embeddings e busca semântica",
            "Prompt engineering",
            "Data Masking prático em projetos com LLM",
          ],
        },
        {
          title: "Dados, cloud e automação",
          items: [
            "Docker",
            "Testes automatizados",
            "Microsoft Azure",
            "Power BI — integração a fontes via API",
            "n8n",
            "WAHA / WhatsApp",
            "Google Sheets",
            "Railway",
            "Git / GitHub",
            "Práticas Ágeis",
          ],
        },
      ],
    },
    educationSection: {
      number: "03",
      title: "Formação",
      items: [
        {
          period: "Em andamento",
          title: "Residência em Inteligência Artificial",
          institution: "UnB + Instituto Eldorado",
          current: true,
        },
        {
          period: "2025",
          title: "Residência Tecnológica em Desenvolvimento Back-end",
          institution: "IFB Campus São Sebastião",
        },
        {
          period: "2022",
          title: "Tecnologia em Análise e Desenvolvimento de Sistemas",
          institution: "IESB",
        },
      ],
    },
    contactSection: {
      title: "Vamos conversar",
      subtitle:
        "Disponível para trabalho remoto, a partir de Brasília, DF, Brasil. Português nativo, inglês avançado (C1) e espanhol avançado.",
      footerRight: "Brasília, DF, Brasil · Remoto",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      stack: "Stack",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      locationBadge: "Brasília, DF, Brazil · Available for remote work",
      firstName: "Jhessica",
      lastName: "Evelyn",
      role: "Backend/Full-Stack Developer | Python · FastAPI · React | Generative AI — RAG, LangChain, OpenAI",
      bio: "Freelance and independent project experience since 2019, starting in college. Working across backend, full-stack, and Generative AI — from Python APIs to RAG assistants with cited sources.",
      featuredNotePrefix: "Featured:",
      featuredNoteText: "Sócio Digital & Full-stack Pokédex",
      playerLabel: "PLAYER 01",
      playerRole: "Backend / Full-Stack · Generative AI",
      archTitle: "Sócio Digital",
      archSubtitle: "architecture",
      archInterface: "interface",
      archApi: "API",
      archRag: "RAG",
      archData: "data",
      archCaption:
        "Answers with cited sources, built from regulation excerpts retrieved via RAG.",
    },
    infoStrip: [
      { label: "Location", value: "Brasília, DF, Brazil" },
      { label: "Work mode", value: "Remote — available" },
      {
        label: "Background",
        value: "Freelance/independent projects since 2019",
      },
      {
        label: "Languages",
        value: "Native Portuguese · Advanced English (C1) · Advanced Spanish",
      },
    ],
    projectsSection: {
      number: "01",
      title: "Featured Projects",
      featuredBadge: "Featured project",
      githubLabel: "View on GitHub",
      items: [
        {
          id: "socio-digital",
          featured: true,
          title: "Sócio",
          titleItalicPart: "Digital",
          subtitle:
            "Challenge 2 of the AI Residency (RES-IA — UnB + Instituto Eldorado) · Track: Data Scientist",
          description:
            "Tax assistant for Brazilian micro-entrepreneurs (MEIs) and small businesses. Answers are built from regulation excerpts retrieved via RAG on Qdrant and include cited sources, running DeepSeek in production.",
          bullets: [
            "Local embeddings and reranker",
            "Regulation excerpt retrieval with Qdrant (RAG)",
            "Answers with cited sources",
          ],
          githubUrl: "https://github.com/jhessevelyn",
          tags: [
            "React",
            "TypeScript",
            "FastAPI",
            "PostgreSQL",
            "Redis",
            "Qdrant",
            "RAG",
            "DeepSeek",
          ],
        },
        {
          id: "pokedex-fullstack",
          featured: true,
          title: "Full-stack Pokédex",
          subtitle: "Full-stack application · REST API + web interface",
          description:
            "Full-stack application with a FastAPI REST API and React + Vite interface — from the Python backend to the UI, built end to end.",
          bullets: [
            "Python backend with FastAPI exposing a REST API",
            "React + Vite interface consuming the API",
            "End-to-end full-stack project",
          ],
          tags: ["Python", "FastAPI", "REST APIs", "React", "Vite"],
          pokeballDecoration: true,
        },
        {
          id: "chatbot-whatsapp-ifb",
          title: "WhatsApp Chatbot — IFB Campus São Sebastião",
          description:
            "Chatbot that assisted applicants with the ADS selection process notice. Built with n8n and WAHA, hosted on Railway, with conversation state tracking in Google Sheets.",
          tags: ["n8n", "WAHA", "WhatsApp", "Railway", "Google Sheets"],
        },
        {
          id: "pulseflow",
          title: "PulseFlow",
          description: "AI Residency project (UnB).",
          tags: ["AI Residency", "UnB"],
        },
      ],
    },
    stackSection: {
      number: "02",
      title: "Stack",
      categories: [
        {
          title: "Backend & APIs",
          items: ["Python", "Django", "FastAPI", "REST APIs", "SQL"],
        },
        {
          title: "Frontend & Mobile",
          items: [
            "JavaScript",
            "TypeScript",
            "React.js / Vite",
            "Swift — experience & certification",
          ],
        },
        {
          title: "Generative AI",
          items: [
            "LangChain",
            "RAG",
            "Vector databases",
            "OpenAI APIs",
            "Embeddings & semantic search",
            "Prompt engineering",
            "Practical Data Masking in LLM projects",
          ],
        },
        {
          title: "Data, Cloud & Automation",
          items: [
            "Docker",
            "Automated testing",
            "Microsoft Azure",
            "Power BI — API source integration",
            "n8n",
            "WAHA / WhatsApp",
            "Google Sheets",
            "Railway",
            "Git / GitHub",
            "Agile Practices",
          ],
        },
      ],
    },
    educationSection: {
      number: "03",
      title: "Education",
      items: [
        {
          period: "In progress",
          title: "Artificial Intelligence Residency",
          institution: "UnB + Instituto Eldorado",
          current: true,
        },
        {
          period: "2025",
          title: "Technological Residency in Back-end Development",
          institution: "IFB Campus São Sebastião",
        },
        {
          period: "2022",
          title: "Systems Analysis and Development",
          institution: "IESB",
        },
      ],
    },
    contactSection: {
      title: "Let's talk",
      subtitle:
        "Available for remote work, based in Brasília, DF, Brazil. Native Portuguese, advanced English (C1), and advanced Spanish.",
      footerRight: "Brasília, DF, Brazil · Remote",
    },
  },
};
