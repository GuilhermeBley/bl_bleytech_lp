import { useRef, useState, type FormEvent, type ReactNode } from "react"
import { MailIcon, MapPinIcon, SendIcon } from "lucide-react"

import { LinkedinIcon, WhatsappIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { buildMailtoUrl, buildWhatsappUrl, company, projectTypes, sectionIds } from "@/content/site"
import { cn } from "@/lib/utils"

interface ContactFormValues {
  name: string
  companyName: string
  projectType: string
  message: string
}

const initialValues: ContactFormValues = {
  name: "",
  companyName: "",
  projectType: projectTypes[0],
  message: "",
}

function composeMessage(values: ContactFormValues): string {
  const lines = [
    "Olá, BleyTech!",
    "",
    `Nome: ${values.name.trim()}`,
    values.companyName.trim() ? `Empresa: ${values.companyName.trim()}` : null,
    `Tipo de projeto: ${values.projectType}`,
    "",
    values.message.trim(),
  ]
  return lines.filter((line) => line !== null).join("\n")
}

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const formRef = useRef<HTMLFormElement>(null)

  const updateField = <TField extends keyof ContactFormValues>(field: TField, value: ContactFormValues[TField]) =>
    setValues((current) => ({ ...current, [field]: value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.open(buildWhatsappUrl(composeMessage(values)), "_blank", "noopener,noreferrer")
  }

  const handleSendByEmail = () => {
    if (formRef.current && !formRef.current.reportValidity()) return
    window.location.href = buildMailtoUrl(`Projeto: ${values.projectType}`, composeMessage(values))
  }

  return (
    <section id={sectionIds.contact} className="relative isolate overflow-hidden bg-brand-ink py-24 text-white sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute top-[-20%] left-[-10%] -z-10 h-[34rem] w-[44rem] rounded-full bg-brand-blue/30 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-brand-cyan uppercase">
            <span aria-hidden="true">// </span>Contato
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Vamos tirar o seu projeto <span className="text-gradient">do papel?</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">
            Conte rapidamente o que você precisa. Quem responde é quem vai desenvolver.
          </p>

          <ul className="mt-10 space-y-4">
            <ContactChannel
              href={buildWhatsappUrl()}
              icon={<WhatsappIcon className="size-5" />}
              label="WhatsApp"
              value={company.phoneDisplay}
              external
            />
            <ContactChannel href={`mailto:${company.email}`} icon={<MailIcon className="size-5" />} label="E-mail" value={company.email} />
            <ContactChannel
              href={company.linkedinUrl}
              icon={<LinkedinIcon className="size-5" />}
              label="LinkedIn"
              value="in/guilhermebley"
              external
            />
            <ContactChannel icon={<MapPinIcon className="size-5" />} label="Localização" value={`${company.city} · remoto para todo o Brasil`} />
          </ul>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white p-6 text-foreground shadow-2xl shadow-black/30 sm:p-8"
        >
          <h3 className="text-xl font-semibold text-brand-ink">Solicite um orçamento</h3>
          <p className="mt-1 text-sm text-muted-foreground">Sem compromisso. Leva menos de um minuto.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="contact-name">Seu nome</Label>
              <Input
                id="contact-name"
                required
                autoComplete="name"
                value={values.name}
                onChange={(event) => updateField("name", event.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-company">
                Empresa <span className="font-normal text-muted-foreground">(opcional)</span>
              </Label>
              <Input
                id="contact-company"
                autoComplete="organization"
                value={values.companyName}
                onChange={(event) => updateField("companyName", event.target.value)}
              />
            </div>
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Tipo de projeto</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {projectTypes.map((projectType) => {
                const isSelected = values.projectType === projectType
                return (
                  <label
                    key={projectType}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50",
                      isSelected
                        ? "border-brand-blue bg-brand-blue text-white"
                        : "border-input bg-background text-foreground hover:border-brand-blue/50"
                    )}
                  >
                    <input
                      type="radio"
                      name="projectType"
                      value={projectType}
                      checked={isSelected}
                      onChange={() => updateField("projectType", projectType)}
                      className="sr-only"
                    />
                    {projectType}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-5 grid gap-2">
            <Label htmlFor="contact-message">Como podemos ajudar?</Label>
            <Textarea
              id="contact-message"
              required
              rows={4}
              placeholder="Ex.: Preciso integrar meu e-commerce ao ERP e automatizar a emissão de pedidos."
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" className="h-11 flex-1 bg-[#25D366] text-white hover:bg-[#1fb658]">
              <WhatsappIcon className="size-5" />
              Enviar pelo WhatsApp
            </Button>
            <Button type="button" size="lg" variant="outline" className="h-11" onClick={handleSendByEmail}>
              <SendIcon className="size-4" />
              Enviar por e-mail
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Nenhum dado é armazenado neste site: a mensagem é aberta direto no seu WhatsApp ou aplicativo de e-mail.
          </p>
        </form>
      </div>
    </section>
  )
}

interface ContactChannelProps {
  icon: ReactNode
  label: string
  value: string
  href?: string
  external?: boolean
}

function ContactChannel({ icon, label, value, href, external = false }: ContactChannelProps) {
  const content = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-brand-cyan-soft">
        {icon}
      </span>
      <span>
        <span className="block text-xs text-slate-400">{label}</span>
        <span className="block font-medium text-white">{value}</span>
      </span>
    </>
  )

  return (
    <li>
      {href ? (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group flex items-center gap-4 rounded-xl transition-opacity hover:opacity-85"
        >
          {content}
        </a>
      ) : (
        <div className="flex items-center gap-4">{content}</div>
      )}
    </li>
  )
}
