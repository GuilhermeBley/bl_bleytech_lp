import type { LucideIcon } from "lucide-react"
import { AppWindowIcon, BotIcon, CloudCogIcon, LifeBuoyIcon, PlugZapIcon, SparklesIcon } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { sectionIds, services, type ServiceIcon } from "@/content/site"

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  web: AppWindowIcon,
  integration: PlugZapIcon,
  cloud: CloudCogIcon,
  automation: BotIcon,
  ai: SparklesIcon,
  support: LifeBuoyIcon,
}

export function Services() {
  return (
    <section id={sectionIds.services} className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Serviços"
          title="Do primeiro sistema à operação na nuvem."
          description="Soluções completas de software para empresas que querem ganhar eficiência, integrar processos e crescer com segurança."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon]
            return (
              <li
                key={service.title}
                className="group relative flex flex-col rounded-2xl border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/5"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-brand-blue to-brand-cyan text-white shadow-md shadow-brand-blue/20">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-brand-ink">{service.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{service.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Tecnologias de ${service.title}`}>
                  {service.tags.map((tag) => (
                    <li key={tag} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
