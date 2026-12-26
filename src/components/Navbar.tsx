"use client";

import { Locale, PortfolioContent } from "@/data/portfolio";

interface NavbarProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  nav: PortfolioContent["nav"];
}

export function Navbar({ locale, onChangeLocale, nav }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-purple-500/10 bg-[#07040f]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <nav className="flex items-center gap-6 text-sm text-zinc-300">
          <a
            href="#projetos"
            className="transition-colors hover:text-purple-300"
          >
            {nav.projects}
          </a>
          <a href="#stack" className="transition-colors hover:text-purple-300">
            {nav.stack}
          </a>
          <a
            href="#formacao"
            className="transition-colors hover:text-purple-300"
          >
            {nav.education}
          </a>
          <a
            href="#contato"
            className="transition-colors hover:text-purple-300"
          >
            {nav.contact}
          </a>
        </nav>

        <div
          className="inline-flex items-center rounded-full border border-purple-500/25 bg-[#120b24] p-0.5 text-xs font-medium"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            onClick={() => onChangeLocale("pt")}
            className={`rounded-full px-3 py-1 transition-all ${
              locale === "pt"
                ? "bg-purple-600 text-white shadow-[0_0_14px_rgba(168,85,247,0.55)]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            PT
          </button>
          <button
            type="button"
            onClick={() => onChangeLocale("en")}
            className={`rounded-full px-3 py-1 transition-all ${
              locale === "en"
                ? "bg-purple-600 text-white shadow-[0_0_14px_rgba(168,85,247,0.55)]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
