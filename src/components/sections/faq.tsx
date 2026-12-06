import { SectionHeading } from "@/components/section-heading"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faqItems, sectionIds } from "@/content/site"

export function Faq() {
  return (
    <section id={sectionIds.faq} className="py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas que sempre aparecem." />

        <Accordion type="single" collapsible className="mt-12 rounded-2xl border bg-card px-6 shadow-sm">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="text-base font-semibold text-brand-ink hover:no-underline">{item.question}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
