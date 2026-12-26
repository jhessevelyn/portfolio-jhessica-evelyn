import { portfolioData } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experiencia" className="border-t border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-light">
          Trajetória
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Experiência
        </h2>

        <div className="mt-10 space-y-6 border-l border-zinc-800 pl-6">
          {portfolioData.experience.map((item, idx) => (
            <div key={idx} className="relative">
              <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background" />
              <p className="font-mono text-xs text-zinc-400">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {item.role}{" "}
                <span className="font-normal text-accent-light">
                  · {item.company}
                </span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
