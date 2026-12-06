import { cn } from "@/lib/utils"

interface LogoMarkProps {
  className?: string
}

/** Brand symbol: a "B" built from one line and two squares. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-9 shrink-0", className)}>
      <rect width="48" height="48" rx="12" fill="#0B1122" />
      <path d="M16 11.2V36.8" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
      <rect x="21.2" y="10" width="13" height="13" rx="2.5" fill="#2F5BF5" />
      <rect x="21.2" y="25" width="13" height="13" rx="2.5" fill="#22C3E6" />
    </svg>
  )
}

interface LogoProps {
  tone?: "light" | "dark"
  className?: string
}

/** Full horizontal logo. `tone` describes the background it sits on. */
export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={tone === "dark" ? "rounded-[9px] ring-1 ring-white/20" : undefined} />
      <span
        className={cn(
          "font-display text-xl font-bold tracking-tight",
          tone === "light" ? "text-brand-ink" : "text-white"
        )}
      >
        Bley<span className={tone === "light" ? "text-brand-blue" : "text-brand-cyan-soft"}>Tech</span>
      </span>
    </span>
  )
}
