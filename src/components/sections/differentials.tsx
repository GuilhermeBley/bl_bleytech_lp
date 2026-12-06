import type { LucideIcon } from "lucide-react"
import { GaugeIcon, LayersIcon, MessagesSquareIcon, ScanEyeIcon } from "lucide-react"

import { SectionHeading } from "@/components/section-heading"
import { differentials, sectionIds, type DifferentialIcon } from "@/content/site"

const differentialIcons: Record<DifferentialIcon, LucideIcon> = {
  architecture: LayersIcon,
  performance: GaugeIcon,
  direct: MessagesSquareIcon,
  transparency: ScanEyeIcon,
}

export function Differentials() {
  return (
    <section id={sectionIds.differentials} className="relative overflow-hidden bg-secondary/60 py-24 sm:py-28">
      <div className="dot-grid absolute inset-0 text-brand-blue/10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow={differentials.eyebrow}
            title={differentials.title}
            description={differentials.description}
          />
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {differentials.items.map((item) => {
            const Icon = differentialIcons[item.icon]
            return (
              <li key={item.title} className="rounded-2xl border bg-card p-6 shadow-sm">
                <Icon className="size-7 text-brand-blue" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold text-brand-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 text-white lg:grid-cols-4">
          {differentials.stats.map((stat) => (
            <div key={stat.label} className="bg-brand-ink p-6 sm:p-8">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-display text-4xl font-bold text-gradient sm:text-5xl">{stat.value}</span>
                <span className="mt-2 block text-sm text-slate-300">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
