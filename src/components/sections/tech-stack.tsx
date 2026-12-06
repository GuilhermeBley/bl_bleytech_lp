import { SectionHeading } from "@/components/section-heading"
import { sectionIds, stackGroups } from "@/content/site"

export function TechStack() {
  return (
    <section id={sectionIds.stack} className="relative isolate overflow-hidden bg-brand-ink py-24 text-white sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div
        className="absolute right-[-10%] bottom-[-30%] -z-10 h-[30rem] w-[40rem] rounded-full bg-brand-cyan/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Tecnologias"
          title="Ferramentas maduras, escolhidas para cada cenário."
          description="Não existe bala de prata: a tecnologia certa depende do problema, do orçamento e de quem vai manter o sistema depois."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
              <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-brand-cyan uppercase">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
