import { WhatsappIcon } from "@/components/icons/social"
import { buildWhatsappUrl } from "@/content/site"

export function WhatsappFab() {
  return (
    <a
      href={buildWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a BleyTech no WhatsApp"
      className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#25D366]/40 focus-visible:outline-none"
    >
      <WhatsappIcon className="size-7" />
    </a>
  )
}
