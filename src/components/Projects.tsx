"use client";

import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const categories = ["Todos", "Full Stack", "Frontend"] as const;

export function Projects() {
  const [selected, setSelected] =
    useState<(typeof categories)[number]>("Todos");

  const filtered =
    selected === "Todos"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selected);

  return (
    <section id="projetos" className="border-t border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-light">
              Portfólio
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Projetos em Destaque
            </h2>
          </div>

          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selected === cat
                    ? "bg-accent text-white"
                    : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 transition-colors hover:border-zinc-700"
            >
              <div
                className={`h-36 bg-gradient-to-br ${project.gradient} flex items-end p-5`}
              >
                <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-white group-hover:text-accent-light transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-800/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-zinc-800/80 pt-4 text-xs font-medium text-zinc-300">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Código
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-light"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
