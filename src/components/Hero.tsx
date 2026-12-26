import { ArrowUpRight, Check, Heart, Star } from "lucide-react";
import { contactLinks, InfoStripItem, PortfolioContent } from "@/data/portfolio";

interface HeroProps {
  hero: PortfolioContent["hero"];
  infoStrip: InfoStripItem[];
}

export function Hero({ hero, infoStrip }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-purple-700/20 blur-[130px]" />
      <div className="pointer-events-none absolute top-20 right-1/4 h-80 w-80 rounded-full bg-fuchsia-700/15 blur-[130px]" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_0.95fr]">
          {/* Left column */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-[#120b24]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
              {hero.locationBadge}
            </div>

            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-white sm:text-7xl">
              {hero.firstName}{" "}
              <span className="italic text-purple-400">{hero.lastName}</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg font-semibold leading-snug text-zinc-100 sm:text-xl">
              {hero.role}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {hero.bio}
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

            <div className="mt-6 flex items-center gap-2 text-xs text-zinc-400">
              <Star className="h-3.5 w-3.5 fill-purple-400 text-purple-400" />
              <span>
                {hero.featuredNotePrefix}{" "}
                <strong className="font-semibold text-zinc-200">
                  {hero.featuredNoteText}
                </strong>
              </span>
            </div>
          </div>

          {/* Right column: Player Card + Architecture Diagram */}
          <div className="flex flex-col gap-4 lg:ml-auto lg:w-full lg:max-w-md">
            {/* Player 01 Card */}
            <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-b from-[#1a0f33] to-[#0c0718] p-5 shadow-[0_0_40px_rgba(147,51,234,0.18)]">
              <div className="flex items-center justify-between">
                <span className="rounded bg-purple-600/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white">
                  {hero.playerLabel}
                </span>
                <span className="font-mono text-[10px] tracking-widest text-purple-300/60">
                  ONLINE
                </span>
              </div>

              {/* Stylized Pixel/Cyber Avatar */}
              <div className="my-5 flex items-center justify-center">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-2xl border border-purple-500/25 bg-[#090514] shadow-inner">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(168,85,247,0.22),transparent_70%)]" />
                  <svg
                    viewBox="0 0 120 120"
                    className="relative h-36 w-36"
                    aria-label="Avatar Jhessica Evelyn"
                  >
                    {/* Stars */}
                    <circle cx="20" cy="24" r="1.5" fill="#c084fc" />
                    <circle cx="98" cy="28" r="1.8" fill="#a855f7" />
                    <circle cx="26" cy="86" r="1.2" fill="#e879f9" />
                    <circle cx="94" cy="82" r="1.5" fill="#c084fc" />
                    {/* Hair back */}
                    <path
                      d="M34 40 C34 20, 86 20, 86 40 L90 95 L30 95 Z"
                      fill="#18122b"
                    />
                    {/* Shoulders */}
                    <path
                      d="M28 112 C28 90, 92 90, 92 112 Z"
                      fill="#2e1d52"
                    />
                    <path
                      d="M46 92 L60 112 L74 92 Z"
                      fill="#a855f7"
                      opacity="0.7"
                    />
                    {/* Neck & Face */}
                    <rect x="53" y="72" width="14" height="18" rx="4" fill="#e6b08a" />
                    <ellipse cx="60" cy="54" rx="20" ry="24" fill="#f0be99" />
                    {/* Hair bangs & sides */}
                    <path
                      d="M38 48 C38 24, 82 24, 82 48 C76 38, 44 38, 38 48 Z"
                      fill="#0f0a1e"
                    />
                    <path d="M36 44 L44 44 L42 78 L34 76 Z" fill="#0f0a1e" />
                    <path d="M76 44 L84 44 L86 76 L78 78 Z" fill="#0f0a1e" />
                    {/* Eyes */}
                    <ellipse cx="52" cy="54" rx="2.6" ry="3" fill="#18102b" />
                    <ellipse cx="68" cy="54" rx="2.6" ry="3" fill="#18102b" />
                    <circle cx="51.2" cy="53" r="0.9" fill="#ffffff" />
                    <circle cx="67.2" cy="53" r="0.9" fill="#ffffff" />
                    {/* Smile */}
                    <path
                      d="M54 65 Q60 69 66 65"
                      stroke="#b96d5b"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    {/* Purple rim highlight */}
                    <path
                      d="M40 32 Q60 22 80 32"
                      stroke="#a855f7"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.8"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-purple-500/20 pt-3">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-zinc-400">
                    JHESSICA EVELYN
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-zinc-100">
                    {hero.playerRole}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-purple-400">
                  <Heart className="h-3.5 w-3.5 fill-purple-400" />
                  <Heart className="h-3.5 w-3.5 fill-purple-400" />
                  <Heart className="h-3.5 w-3.5 fill-purple-400" />
                </div>
              </div>
            </div>

            {/* Sócio Digital Architecture Diagram Card */}
            <div className="rounded-2xl border border-purple-500/20 bg-[#0d081a]/95 p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                <span className="text-zinc-300">{hero.archTitle}</span>
                <span className="text-zinc-500">{hero.archSubtitle}</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between rounded-lg border border-purple-500/20 bg-[#140d28] px-3 py-2 text-xs">
                  <span className="font-semibold text-zinc-100">
                    React + TypeScript
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {hero.archInterface}
                  </span>
                </div>

                <div className="flex justify-center text-[10px] text-purple-400/70">
                  ↓
                </div>

                <div className="flex items-center justify-between rounded-lg border border-purple-500/20 bg-[#140d28] px-3 py-2 text-xs">
                  <span className="font-semibold text-zinc-100">FastAPI</span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {hero.archApi}
                  </span>
                </div>

                <div className="flex justify-center text-[10px] text-purple-400/70">
                  ↓
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center justify-between rounded-lg border border-purple-500/20 bg-[#140d28] px-3 py-2 text-xs">
                    <span className="font-semibold text-zinc-100">Qdrant</span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {hero.archRag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-purple-500/20 bg-[#140d28] px-3 py-2 text-xs">
                    <span className="font-semibold text-zinc-100">
                      PostgreSQL · Redis
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {hero.archData}
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex items-start gap-2 rounded-lg border border-purple-500/15 bg-[#120b24]/70 px-3 py-2 text-[11px] leading-snug text-zinc-400">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-400" />
                  <span>{hero.archCaption}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Info Strip */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-purple-500/15 border-y border-purple-500/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {infoStrip.map((item) => (
            <div key={item.label} className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-[11px] text-zinc-500">{item.label}</p>
              <p className="mt-1.5 text-sm font-medium leading-snug text-zinc-200">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
