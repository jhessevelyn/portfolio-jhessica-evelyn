import { portfolioData } from "@/data/portfolio";

export function About() {
  return (
    <section id="sobre" className="border-t border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-light">
          Sobre mim
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Código limpo, foco no usuário e entrega contínua
        </h2>

        <div className="mt-8 grid gap-10 md:grid-cols-5">
          <div className="space-y-4 text-zinc-400 md:col-span-3">
            {portfolioData.about.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4 md:col-span-2">
            {portfolioData.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
              >
                <p className="text-xs text-zinc-400">{item.label}</p>
                <p className="mt-1 font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
