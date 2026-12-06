import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { WhatsappIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import { buildWhatsappUrl, hero, marqueeTechnologies, sectionIds } from "@/content/site"

import { HeroVisual } from "./hero-visual"

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-brand-ink pt-28 text-white sm:pt-32">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute top-[-20%] left-1/2 -z-10 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-blue/25 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:pb-32">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-brand-cyan-soft">
            <span className="size-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-6 text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            {hero.titleLead} <span className="text-gradient">{hero.titleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{hero.description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 bg-brand-blue px-6 text-base hover:bg-brand-blue-bright">
              <a href={buildWhatsappUrl("Olá, BleyTech! Gostaria de solicitar um orçamento.")} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="size-5" />
                {hero.primaryCta}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10 hover:text-white"
            >
              <a href={`#${sectionIds.services}`}>
                {hero.secondaryCta}
                <ArrowRightIcon className="size-4" />
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-col gap-x-6 gap-y-2 text-sm text-slate-300 sm:flex-row sm:flex-wrap">
            {hero.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <CheckIcon className="size-4 text-brand-cyan" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual className="mx-auto mt-10 w-full max-w-xl sm:mt-16 lg:mt-0 lg:mr-0" />
      </div>

      <TechMarquee />
    </section>
  )
}

function TechMarquee() {
  const items = [...marqueeTechnologies, ...marqueeTechnologies]

  return (
    <div className="border-t border-white/10 bg-white/[0.02] py-5">
      <p className="sr-only">Tecnologias com que trabalhamos: {marqueeTechnologies.join(", ")}.</p>
      <div
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        aria-hidden="true"
      >
        <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {items.map((technology, index) => (
            <li key={`${technology}-${index}`} className="flex items-center gap-10 pr-10 font-mono text-sm whitespace-nowrap text-slate-400">
              {technology}
              <span className="size-1 rounded-full bg-slate-600" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
