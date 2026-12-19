import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

const PARTICLES = [
  { x: "32%", y: "23%", size: 3, opacity: 0.7 },
  { x: "35%", y: "28%", size: 2, opacity: 0.5 },
  { x: "39%", y: "20%", size: 4, opacity: 0.65 },
  { x: "45%", y: "26%", size: 2, opacity: 0.45 },
  { x: "48%", y: "19%", size: 3, opacity: 0.6 },
  { x: "55%", y: "27%", size: 2, opacity: 0.5 },
  { x: "58%", y: "72%", size: 3, opacity: 0.65 },
  { x: "62%", y: "67%", size: 2, opacity: 0.5 },
  { x: "53%", y: "75%", size: 2, opacity: 0.45 },
  { x: "42%", y: "74%", size: 3, opacity: 0.6 },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pt-28 pb-28"
    >
      {/* Base spotlight & noise */}
      <div className="pointer-events-none absolute inset-0 hero-spotlight" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-60" />

          <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden sm:block"
      >

        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.x,
              top: p.y,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animationDelay: `${idx * 0.45}s`,
            }}
            className="absolute rounded-full bg-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.85)] animate-pulse-glow"
          />
        ))}
      </div>

      {/* Subtle technical grid faded radially */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 65% 55% at 50% 42%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 55% at 50% 42%, black 20%, transparent 100%)",
        }}
      />

      {/* Ambient cyan & blue glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-cyan-400/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-1/2 -translate-x-1/2 h-[280px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]"
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center">
        {/* Luminous top badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-200 backdrop-blur-md shadow-[0_0_30px_rgba(34,211,238,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <span>One Workspace, Multiple</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400/25 to-blue-500/25 border border-cyan-300/40 px-2.5 py-0.5 font-medium text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.2)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
            </span>
            Intelligent Agents
          </span>
        </div>

        {/* Headline with multi-stop glow */}
        <h1 className="mt-8 text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.035em] leading-[1.06]">
          <span className="block bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(255,255,255,0.15)]">
            Orchestrated Intelligence
          </span>
          <span className="mt-1 block bg-gradient-to-r from-cyan-200 via-cyan-300 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(34,211,238,0.35)]">
            Built to Get Things Done
          </span>
        </h1>

        {/* Subtle luminous divider */}
        <div
          aria-hidden="true"
          className="mt-8 h-px w-48 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.6)]"
        />

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/workspace"
            className="group relative overflow-hidden flex items-center gap-3 rounded-full bg-gradient-to-r from-white via-cyan-50 to-white pl-5 pr-2 py-2 text-sm font-semibold text-[#051018] shadow-[0_0_35px_rgba(34,211,238,0.35)] hover:shadow-[0_0_55px_rgba(34,211,238,0.65)] transition-all duration-300"
          >
            {/* Hover light sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <Sparkles className="relative h-4 w-4 text-cyan-600" />
            <span className="relative">Open Workspace</span>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-[0_0_16px_rgba(34,211,238,0.6)] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="/register"
            className="rounded-full glass-panel glass-panel-hover border border-white/15 px-6 py-2.5 text-sm font-medium text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-cyan-400/40 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all duration-300"
          >
            Create Account
          </Link>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <a
        href="#capabilities"
        className="group absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-400 backdrop-blur-md hover:border-cyan-400/35 hover:text-cyan-200 transition-all"
      >
        <span>Scroll to explore</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
          <ArrowDown className="h-3 w-3 animate-bounce" />
        </span>
      </a>
    </section>
  );
}