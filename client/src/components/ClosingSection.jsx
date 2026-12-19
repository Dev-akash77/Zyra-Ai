import React from "react";
import Link from "next/link";
import { ArrowRight, Bot, Brain, FileText, Sparkles } from "lucide-react";

export function ClosingSection() {
  return (
    <>
      {/* "All in one place" Top-Down Spotlight + Studio Preview */}
      <section className="relative pt-24 sm:pt-32 pb-10 overflow-hidden border-t border-white/[0.06]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] cone-spotlight" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-64 w-[620px] rounded-full bg-cyan-400/12 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel border border-cyan-400/25 px-4 py-1.5 text-xs font-medium text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.12)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
            </span>
            zyraAi Workspace Studio
          </span>

          <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-transparent">
            All in one place
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#8E9BA8] leading-relaxed">
            Run multi-agent conversations, query your documents with cited answers, retain long-term context, and manage your workspace—all inside one obsidian studio.
          </p>

          <Link
            href="/workspace"
            className="mt-14 w-full max-w-4xl block group"
          >
            <div className="relative rounded-t-3xl border border-cyan-400/35 border-b-0 bg-[#0A1017]/95 p-4 sm:p-6 shadow-[0_-20px_90px_rgba(34,211,238,0.18)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-cyan-300/50 group-hover:shadow-[0_-24px_110px_rgba(34,211,238,0.28)]">
              {/* Studio top bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#06111a] border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.25)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-3.5 w-3.5 text-cyan-300"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 7h11l-8 10h11"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="19" cy="7" r="1.75" fill="#67e8f9" />
                      <circle cx="5" cy="17" r="1.75" fill="#3b82f6" />
                    </svg>
                  </span>
                  <span className="rounded-full bg-cyan-400/20 border border-cyan-400/40 px-3 py-1 text-[11px] font-medium text-cyan-200">
                    Deep Research
                  </span>
                  <span className="hidden sm:inline-block rounded-full bg-white/[0.04] border border-white/[0.06] px-3 py-1 text-[11px] text-slate-400">
                    Document Q&A
                  </span>
                  <span className="hidden sm:inline-block rounded-full bg-white/[0.04] border border-white/[0.06] px-3 py-1 text-[11px] text-slate-400">
                    Context Memory
                  </span>
                </div>
                <span className="font-mono text-[11px] text-cyan-300 group-hover:text-cyan-200 transition-colors">
                  Launch Live Studio →
                </span>
              </div>

              {/* Studio body */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
                <div className="md:col-span-8 rounded-2xl bg-[#070B10] border border-white/[0.07] p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <div className="text-[11px] text-slate-400">
                        Multi-Agent Orchestration
                      </div>
                      <div className="mt-0.5 text-lg sm:text-2xl font-semibold text-white font-mono">
                        Intent → Router → Research Agent
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-cyan-400/15 border border-cyan-400/30 px-2.5 py-1 text-[10px] font-mono text-cyan-200">
                      ONLINE
                    </span>
                  </div>

                  <div className="mt-6 flex items-end gap-1.5 h-24">
                    {[28, 44, 34, 62, 50, 78, 42, 86, 66, 94, 58, 74, 48, 88, 64, 96].map(
                      (h, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${h}%` }}
                          className={`flex-1 rounded-t-sm ${
                            idx % 3 === 0
                              ? "bg-gradient-to-t from-blue-600/70 to-cyan-300"
                              : "bg-cyan-400/35"
                          }`}
                        />
                      )
                    )}
                  </div>
                </div>

                <div className="md:col-span-4 flex flex-col gap-4">
                  <div className="rounded-2xl bg-[#0D1621] border border-white/10 p-4">
                    <div className="text-[11px] text-slate-400 mb-3">
                      Active Capabilities
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: "Agents", icon: Bot },
                        { label: "Docs", icon: FileText },
                        { label: "Memory", icon: Brain },
                      ].map(({ label, icon: Icon }) => (
                        <div
                          key={label}
                          className="flex flex-col items-center gap-1.5 rounded-xl bg-white/[0.04] border border-white/[0.07] py-2.5 text-[10px] text-slate-200"
                        >
                          <Icon className="h-3.5 w-3.5 text-cyan-300" />
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-cyan-400/20 via-sky-500/15 to-blue-600/25 border border-cyan-400/35 p-4">
                    <div className="flex items-center justify-between text-[11px] text-cyan-100/80">
                      <span>Workspace Engine</span>
                      <Sparkles className="h-3.5 w-3.5 text-cyan-200" />
                    </div>
                    <div className="mt-1.5 text-xl font-bold tracking-tight text-white">
                      Cited & Synced
                    </div>
                    <div className="mt-0.5 text-[11px] text-cyan-200/80">
                      Real-time streaming with persistent recall
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative pt-24 pb-14 overflow-hidden border-t border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-72 w-[680px] rounded-full bg-gradient-to-r from-cyan-400/18 via-blue-500/18 to-cyan-300/15 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="relative flex items-center justify-center py-8 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-[18%] h-24 w-24 sm:h-36 sm:w-36 rounded-full bg-gradient-to-br from-cyan-300/35 via-blue-500/25 to-transparent border border-cyan-200/35 backdrop-blur-md animate-float-slow"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-[16%] h-20 w-20 sm:h-32 sm:w-32 rounded-full bg-gradient-to-tr from-blue-500/35 via-cyan-300/30 to-transparent border border-cyan-300/35 backdrop-blur-md animate-float-slow"
              style={{ animationDelay: "1.6s" }}
            />

            <Link href="/workspace" className="group relative text-center">
              <span className="block text-[14vw] sm:text-[11vw] lg:text-[10rem] font-semibold tracking-[-0.045em] leading-[0.95] text-white transition-all duration-300 group-hover:drop-shadow-[0_0_40px_rgba(34,211,238,0.35)]">
                Start{" "}
                <span className="text-white">zyra</span>
                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  Ai
                </span>
              </span>
            </Link>
          </div>

          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-lg font-semibold text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#06111a] border border-cyan-400/40 shadow-[0_0_16px_rgba(34,211,238,0.25)]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-cyan-300"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 7h11l-8 10h11"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="19" cy="7" r="1.75" fill="#67e8f9" />
                    <circle cx="5" cy="17" r="1.75" fill="#3b82f6" />
                  </svg>
                </span>
                <span>
                  Enter the zyra<span className="text-cyan-300">Ai</span> Workspace
                </span>
              </div>
              <p className="text-sm text-[#8E9BA8] max-w-md leading-relaxed">
                Ask deep questions, search your uploaded files with grounded citations, and keep your context synced across every session.
              </p>
              <div className="pt-1 flex flex-wrap gap-2.5">
                <Link
                  href="/workspace"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-white via-cyan-50 to-white px-5 py-2 text-xs font-semibold text-[#051018] shadow-[0_0_24px_rgba(34,211,238,0.25)] hover:shadow-[0_0_32px_rgba(34,211,238,0.45)] transition-all"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-600 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full glass-panel border border-white/15 px-5 py-2 text-xs font-medium text-white hover:border-cyan-400/40 transition-colors"
                >
                  <span>Login</span>
                </Link>
              </div>
            </div>

            <div className="md:col-span-6 flex flex-col sm:flex-row sm:items-center md:justify-end gap-6 text-xs text-slate-400">
              <div className="flex flex-wrap gap-5">
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  Capabilities
                </a>
                <Link href="/workspace" className="hover:text-white transition-colors">
                  Workspace
                </Link>
                <Link href="/profile" className="hover:text-white transition-colors">
                  Profile
                </Link>
                <Link href="/login" className="hover:text-white transition-colors">
                  Login
                </Link>
                <Link href="/register" className="hover:text-white transition-colors">
                  Register
                </Link>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                © 2026 zyraAi
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}