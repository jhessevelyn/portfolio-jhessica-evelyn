import { ArrowUpRight } from "lucide-react";
import { contactLinks, PortfolioContent } from "@/data/portfolio";

interface ContactProps {
  section: PortfolioContent["contactSection"];
}

export function Contact({ section }: ContactProps) {
  return (
    <section id="contato" className="pt-12 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-b from-[#130b26] to-[#0b0617] p-8 sm:p-12">
          <h2 className="font-serif text-4xl text-white sm:text-5xl">
            {section.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {section.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contactLinks.email}`}
              className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(168,85,247,0.55)] transition-all hover:brightness-110"
            >
              {contactLinks.email}
            </a>

            <a
              href={contactLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-[#120b24] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-400/50 hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>

            <a
              href={contactLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-[#120b24] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-400/50 hover:text-white"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-purple-500/15 pt-6 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <span>{contactLinks.name}</span>
            <span>{section.footerRight}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
