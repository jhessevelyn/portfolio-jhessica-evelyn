import { PortfolioContent } from "@/data/portfolio";

interface TechStackProps {
  section: PortfolioContent["stackSection"];
}

export function TechStack({ section }: TechStackProps) {
  return (
    <section id="stack" className="py-16 sm:py-20">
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
          {section.categories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-purple-500/15 bg-[#0e091b]/90 p-6 transition-colors hover:border-purple-500/35"
            >
              <h3 className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <span className="inline-block h-0.5 w-3 bg-purple-400" />
                {category.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-purple-500/20 bg-[#170f2b] px-3 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
