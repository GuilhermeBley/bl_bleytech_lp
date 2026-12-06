import { SectionHeading } from "@/components/section-heading"
import { processSteps, sectionIds } from "@/content/site"

export function Process() {
  return (
    <section id={sectionIds.process} className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Como trabalhamos"
          title="Um processo simples, do problema à solução no ar."
          description="Você acompanha cada etapa e sabe exatamente o que está sendo entregue — e quando."
        />

        <div className="relative mt-16">
          <div
            className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-brand-blue via-brand-cyan to-brand-blue/20 md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full border-4 border-background bg-brand-ink font-mono text-sm font-semibold text-brand-cyan-soft shadow-md">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="md:mt-5">
                  <h3 className="text-lg font-semibold text-brand-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
