import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {portfolioData.name}. Todos os direitos
          reservados.
        </p>
        <p className="font-mono">Feito com Next.js & Tailwind CSS · Vercel</p>
      </div>
    </footer>
  );
}
