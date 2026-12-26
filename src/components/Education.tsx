import { PortfolioContent } from "@/data/portfolio";

interface EducationProps {
  section: PortfolioContent["educationSection"];
}

export function Education({ section }: EducationProps) {
  return (
    <section id="formacao" className="py-16 sm:py-20">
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

        <div className="relative ml-2 border-l border-purple-500/20 pl-8 space-y-10">
          {section.items.map((item) => (
            <div key={item.title} className="relative">
              <span
                className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full ${
                  item.current
                    ? "bg-purple-400 shadow-[0_0_10px_#a855f7]"
                    : "border-2 border-purple-400/60 bg-[#07040f]"
                }`}
              />
              <p className="font-mono text-xs text-zinc-500">{item.period}</p>
              <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-0.5 text-sm text-zinc-400">{item.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
