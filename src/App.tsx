import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { WhatsappFab } from "@/components/layout/whatsapp-fab"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Differentials } from "@/components/sections/differentials"
import { Faq } from "@/components/sections/faq"
import { Hero } from "@/components/sections/hero"
import { Process } from "@/components/sections/process"
import { Services } from "@/components/sections/services"
import { TechStack } from "@/components/sections/tech-stack"

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand-ink"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <Services />
        <Differentials />
        <Process />
        <TechStack />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsappFab />
    </>
  )
}
