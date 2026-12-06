import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark"

  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "font-mono text-xs font-medium tracking-[0.18em] uppercase",
          isDark ? "text-brand-cyan" : "text-brand-blue"
        )}
      >
        <span aria-hidden="true">// </span>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 text-3xl font-bold sm:text-4xl",
          isDark ? "text-white" : "text-brand-ink"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", isDark ? "text-slate-300" : "text-muted-foreground")}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
