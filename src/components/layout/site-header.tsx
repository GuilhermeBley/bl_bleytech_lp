import { useEffect, useState } from "react"
import { MenuIcon } from "lucide-react"

import { Logo } from "@/components/brand/logo"
import { WhatsappIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { buildWhatsappUrl, navItems, sectionIds } from "@/content/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        isScrolled ? "border-b border-white/10 bg-brand-ink/85 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#inicio" aria-label="BleyTech — início" className="rounded-md focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:outline-none">
          <Logo tone="dark" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden bg-white text-brand-ink hover:bg-brand-cyan-soft sm:inline-flex">
            <a href={`#${sectionIds.contact}`}>Fale conosco</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white lg:hidden" aria-label="Abrir menu">
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-white/10 bg-brand-ink text-white">
              <SheetHeader>
                <SheetTitle className="text-white">
                  <Logo tone="dark" />
                </SheetTitle>
                <SheetDescription className="text-slate-400">Software sob medida, do código à nuvem.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu móvel" className="px-4">
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <a
                          href={item.href}
                          className="block border-b border-white/10 py-3 text-base font-medium text-slate-200 hover:text-white"
                        >
                          {item.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto p-4">
                <Button asChild size="lg" className="w-full bg-[#25D366] text-white hover:bg-[#1fb658]">
                  <a href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
                    <WhatsappIcon className="size-5" />
                    Conversar no WhatsApp
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
