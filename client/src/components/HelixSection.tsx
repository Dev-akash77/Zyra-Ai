"use client";
import react from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

export function HelixSection(){
    return(
            <section className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[420px] w-[520px] rounded-full bg-gradient-to-l from-cyan-400/18 via-blue-500/12 to-transparent blur-[110px]"
      />

      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-7">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
            Stop switching between tools—let Zyra&apos;s orchestrator plan and execute!
          </h2>

          <p className="text-sm sm:text-base text-[#8E9BA8] leading-relaxed">
            Describe your goal in plain language. The Planner and Delegation Manager coordinate agents, memory, and tools automatically.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="rounded-full glass-panel glass-panel-hover px-6 py-2.5 text-sm font-medium text-slate-100"
            >
              Create Account
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[360px] sm:min-h-[430px]">
          <div
            aria-hidden="true"
            className="flex flex-col items-center justify-center leading-[0.88] select-none"
          >
            {[0.18, 0.34, 0.65, 1, 0.55, 0.25].map((opacity, idx) => (
              <span
                key={idx}
                style={{ opacity }}
                className="text-5xl sm:text-7xl font-bold tracking-[-0.04em] bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent"
              >
                Execute faster
              </span>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 380 340"
              className="w-72 sm:w-96 h-auto drop-shadow-[0_0_40px_rgba(34,211,238,0.35)] animate-float-slow"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="helixA" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A5F3FC" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.85" />
                </linearGradient>
                <radialGradient id="coreOrb" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="45%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.1" />
                </radialGradient>
              </defs>

              <path
                d="M35 170 C 95 45, 155 295, 190 170 C 225 45, 285 295, 345 170"
                stroke="url(#helixA)"
                strokeWidth="16"
                strokeLinecap="round"
                opacity="0.42"
              />
              <path
                d="M35 170 C 95 295, 155 45, 190 170 C 225 295, 285 45, 345 170"
                stroke="url(#helixA)"
                strokeWidth="16"
                strokeLinecap="round"
                opacity="0.62"
              />
              <path
                d="M35 170 C 95 45, 155 295, 190 170 C 225 45, 285 295, 345 170"
                stroke="#E0F2FE"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.8"
              />
              <path
                d="M35 170 C 95 295, 155 45, 190 170 C 225 295, 285 45, 345 170"
                stroke="#67E8F9"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.8"
              />

              <circle cx="190" cy="170" r="34" fill="url(#coreOrb)" />
              <circle
                cx="190"
                cy="170"
                r="44"
                stroke="#67E8F9"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
    )
}