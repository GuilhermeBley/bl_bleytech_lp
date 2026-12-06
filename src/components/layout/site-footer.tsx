import type { ReactNode } from "react"

import { Logo } from "@/components/brand/logo"
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons/social"
import { buildWhatsappUrl, company, navItems, services, sectionIds } from "@/content/site"

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-ink text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="dark" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Desenvolvimento de software sob medida, integrações, cloud e suporte em TI. {company.city} — atendimento em todo o Brasil.
          </p>
          <div className="mt-5 flex gap-2">
            <SocialLink href={buildWhatsappUrl()} label="WhatsApp">
              <WhatsappIcon className="size-4" />
            </SocialLink>
            <SocialLink href={company.linkedinUrl} label="LinkedIn">
              <LinkedinIcon className="size-4" />
            </SocialLink>
            <SocialLink href={company.githubUrl} label="GitHub">
              <GithubIcon className="size-4" />
            </SocialLink>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Serviços</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.title}>
                <a href={`#${sectionIds.services}`} className="hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Empresa</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.slice(1).map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`#${sectionIds.contact}`} className="hover:text-white">
                Contato
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {currentYear} {company.name} · {company.legalName}
          </p>
          <p>CNPJ {company.cnpj}</p>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-9 place-items-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-brand-cyan hover:text-white"
    >
      {children}
    </a>
  )
}
