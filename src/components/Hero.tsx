import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
      >
        <div className="h-80 w-[44rem] rounded-full bg-gradient-to-tr from-violet-600/25 via-fuchsia-500/15 to-cyan-500/20" />
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-1 text-xs font-medium text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {portfolioData.availability}
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Olá, eu sou{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
            {portfolioData.name}
          </span>
        </h1>

        <p className="mt-3 font-mono text-base text-accent-light sm:text-lg">
          {portfolioData.role}
        </p>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
          {portfolioData.headline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-dark"
          >
            Ver Projetos
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/60 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
          >
            Entrar em Contato
          </a>
        </div>

        <div className="mt-10 flex items-center gap-5 text-zinc-400">
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-white"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            aria-label="E-mail"
            className="transition-colors hover:text-white"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
