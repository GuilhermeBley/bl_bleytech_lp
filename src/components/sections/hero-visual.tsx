import { ActivityIcon, CheckCircle2Icon, CloudIcon, GitBranchIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type TokenKind = "keyword" | "type" | "method" | "string" | "comment" | "plain" | "accent"

const tokenClassNames: Record<TokenKind, string> = {
  keyword: "text-[#C792EA]",
  type: "text-[#7FDBCA]",
  method: "text-[#82AAFF]",
  string: "text-[#C3E88D]",
  comment: "text-slate-500 italic",
  plain: "text-slate-200",
  accent: "text-brand-cyan-soft",
}

type CodeLine = readonly (readonly [TokenKind, string])[]

/* An illustrative (not real) C# snippet that tells the BleyTech delivery story. */
const codeLines: readonly CodeLine[] = [
  [["comment", "// BleyTech.Delivery"]],
  [["keyword", "public async "], ["type", "Task"], ["plain", "<"], ["type", "Result"], ["plain", "> "], ["method", "DeliverAsync"], ["plain", "(Project project)"]],
  [["plain", "{"]],
  [["keyword", "    var "], ["plain", "plan = "], ["keyword", "await "], ["plain", "_discovery."], ["method", "MapAsync"], ["plain", "(project);"]],
  [["keyword", "    await "], ["plain", "_pipeline."], ["method", "BuildAsync"], ["plain", "(plan, "], ["accent", "tests"], ["plain", ": "], ["keyword", "true"], ["plain", ");"]],
  [["keyword", "    await "], ["plain", "_cloud."], ["method", "DeployAsync"], ["plain", "(plan, "], ["string", "\"azure\""], ["plain", ");"]],
  [["keyword", "    return "], ["type", "Result"], ["plain", "."], ["method", "Success"], ["plain", "(); "], ["comment", "// ✓ no ar"]],
  [["plain", "}"]],
]

export function HeroVisual({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-hidden="true">
      {/* Glow */}
      <div className="absolute -inset-8 rounded-[3rem] bg-linear-to-tr from-brand-blue/40 via-brand-cyan/20 to-transparent blur-3xl" />

      {/* Editor window */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1428]/90 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-slate-400">DeliveryService.cs</span>
        </div>
        <pre className="overflow-hidden px-4 py-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
          {codeLines.map((line, lineIndex) => (
            <div key={lineIndex} className="flex">
              <span className="mr-4 w-4 shrink-0 text-right text-slate-600 select-none">{lineIndex + 1}</span>
              <code className="whitespace-pre">
                {line.map(([kind, text], tokenIndex) => (
                  <span key={tokenIndex} className={tokenClassNames[kind]}>
                    {text}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </pre>
        <div className="border-t border-white/10 bg-black/20 px-4 pt-3 pb-28 font-mono text-xs leading-6 sm:pb-5">
          <p className="text-slate-500">TERMINAL</p>
          <p className="text-slate-300">
            <span className="text-brand-cyan">$</span> dotnet test
          </p>
          <p className="text-emerald-400">Aprovado! 142 testes, 0 falhas</p>
        </div>
      </div>

      {/* Floating: pipeline status */}
      <div className="absolute right-2 -bottom-10 w-56 animate-float rounded-xl border border-white/10 bg-brand-ink-soft/95 p-4 shadow-xl shadow-black/30 backdrop-blur sm:-right-8">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <GitBranchIcon className="size-3.5" />
          main · pipeline #128
        </div>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          {["Build", "Testes 142/142", "Deploy"].map((step) => (
            <li key={step} className="flex items-center gap-2">
              <CheckCircle2Icon className="size-4 text-emerald-400" />
              {step}
            </li>
          ))}
        </ul>
      </div>

      {/* Floating: latency chart */}
      <div className="absolute -top-24 -left-2 hidden w-52 animate-float sm:block rounded-xl border border-white/10 bg-brand-ink-soft/95 p-4 shadow-xl shadow-black/30 backdrop-blur [animation-delay:-3.5s] lg:-left-12">
        <div className="flex items-center justify-between text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1.5">
            <ActivityIcon className="size-3.5" />
            Tempo de resposta
          </span>
          <CloudIcon className="size-3.5 text-brand-cyan" />
        </div>
        <svg viewBox="0 0 160 48" className="mt-3 h-12 w-full">
          <defs>
            <linearGradient id="hero-latency-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#22C3E6" stopOpacity=".35" />
              <stop offset="1" stopColor="#22C3E6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 8 L20 10 L40 7 L60 14 L80 24 L100 30 L120 36 L140 37 L160 38 L160 48 L0 48 Z" fill="url(#hero-latency-fill)" />
          <path
            d="M0 8 L20 10 L40 7 L60 14 L80 24 L100 30 L120 36 L140 37 L160 38"
            fill="none"
            stroke="#22C3E6"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
        <p className="mt-1 text-xs text-emerald-400">▼ mais rápido após otimização</p>
      </div>
    </div>
  )
}
