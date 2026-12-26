import { ArrowUpRight } from "lucide-react";
import { PortfolioContent } from "@/data/portfolio";

interface ProjectsProps {
  section: PortfolioContent["projectsSection"];
}

export function Projects({ section }: ProjectsProps) {
  return (
    <section id="projetos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-baseline gap-3">
          <span className="font-mono text-xs text-purple-400">
            {section.number}
          </span>
          <h2 className="font-serif text-3xl text-white sm:text-4xl">
            {section.title}
          </h2>
          <div className="ml-4 hidden h-px flex-1 bg-purple-500/15 sm:block" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {section.items.map((project) => (
            <article
              key={project.id}
              className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-colors ${
                project.featured
                  ? "border-purple-500/30 bg-gradient-to-b from-[#170e2e] to-[#0d081a] hover:border-purple-400/50"
                  : "border-purple-500/15 bg-[#0e091b]/90 hover:border-purple-500/35"
              }`}
            >
              {project.pokeballDecoration && (
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute -right-4 -bottom-4 h-32 w-32 text-purple-400/20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="60" cy="60" r="48" />
                  <line x1="12" y1="60" x2="46" y2="60" />
                  <line x1="74" y1="60" x2="108" y2="60" />
                  <circle cx="60" cy="60" r="14" />
                </svg>
              )}

              <div>
                {project.featured && (
                  <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/20 px-3 py-1 font-mono text-[11px] text-purple-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-300" />
                    {section.featuredBadge}
                  </span>
                )}

                <h3
                  className={`font-serif tracking-tight text-white ${
                    project.featured ? "text-3xl sm:text-4xl" : "text-xl font-sans font-bold"
                  }`}
                >
                  {project.title}{" "}
                  {project.titleItalicPart && (
                    <span className="italic text-purple-300">
                      {project.titleItalicPart}
                    </span>
                  )}
                </h3>

                {project.subtitle && (
                  <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-400">
                    {project.subtitle}
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {project.description}
                </p>

                {project.bullets && project.bullets.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-zinc-400">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-purple-400">—</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.githubUrl && (
                  <div className="mt-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-purple-300"
                    >
                      {section.githubLabel}
                      <ArrowUpRight className="h-4 w-4 text-purple-400" />
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-purple-500/20 bg-[#18102e] px-3 py-1 font-mono text-[11px] text-purple-200/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
