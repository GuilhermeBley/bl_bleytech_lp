import { BadgeCheckIcon, GraduationCapIcon, MapPinIcon } from "lucide-react"

import { GithubIcon, LinkedinIcon } from "@/components/icons/social"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { about, company, sectionIds } from "@/content/site"

export function About() {
  const { founder } = about

  return (
    <section id={sectionIds.about} className="bg-secondary/60 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <SectionHeading align="left" eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPinIcon className="size-4 text-brand-blue" />
            {company.city} · atendimento remoto em todo o Brasil
          </p>
        </div>

        <aside className="relative overflow-hidden rounded-2xl border bg-card p-7 shadow-sm" aria-label="Fundador">
          <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-r from-brand-blue to-brand-cyan" aria-hidden="true" />
          <div className="relative">
            <span className="grid size-20 place-items-center rounded-2xl border-4 border-card bg-brand-ink font-display text-2xl font-bold text-white shadow-lg">
              {founder.initials}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-brand-ink">{founder.name}</h3>
            <p className="text-sm text-muted-foreground">{founder.role}</p>

            <p className="mt-5 flex items-start gap-2 text-sm text-foreground">
              <GraduationCapIcon className="mt-0.5 size-4 shrink-0 text-brand-blue" />
              {founder.education}
            </p>

            <ul className="mt-5 space-y-2">
              {founder.certifications.map((certification) => (
                <li key={certification.code} className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-sm">
                  <BadgeCheckIcon className="size-4 shrink-0 text-brand-blue" />
                  <span className="font-mono text-xs font-semibold text-brand-ink">{certification.code}</span>
                  <span className="text-muted-foreground">Microsoft {certification.name}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={company.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon className="size-4 text-[#0A66C2]" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={company.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="size-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
