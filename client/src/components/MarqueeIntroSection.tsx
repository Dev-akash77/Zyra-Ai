"use client";

import {
  MODALITY_TICKERS_ROW_1,
  MODALITY_TICKERS_ROW_2,
  type ModalityCapability,
} from "@/data/zyra";
import React from "react";

function TickerPill({ item }: { item: ModalityCapability }) {
  return (
    <div className="flex items-center gap-3 rounded-full glass-panel px-4 py-2 shrink-0 hover:border-cyan-400/40 transition-colors">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/25 to-blue-500/25 border border-cyan-400/40 font-mono text-[10px] font-bold text-cyan-200">
        {item.code}
      </span>
      <span className="text-xs font-medium text-white">{item.name}</span>
      <span className="font-mono text-xs text-slate-400">{item.metric}</span>
      <span className="rounded-full bg-cyan-400/12 border border-cyan-400/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
        {item.delta}
      </span>
    </div>
  );
}

export function MarqueeIntroSection() {
  const marqueeText =
    "for web synthesis, live knowledge, automated actions, and continuous memory •";

  return (
    <section
      id="capabilities"
      className="relative py-20 sm:py-28 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="pause-on-hover overflow-hidden py-3 border-b border-white/[0.05] mb-20">
        <div className="animate-marquee select-none">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent pr-6"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[320px] sm:min-h-[380px]">
          <div
            aria-hidden="true"
            className="absolute h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px]"
          />
          <svg
            viewBox="0 0 360 360"
            className="w-72 h-72 sm:w-88 sm:h-88 opacity-75 animate-float-slow"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cubeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <polygon
              points="180,32 308,106 308,254 180,328 52,254 52,106"
              stroke="url(#cubeStroke)"
              strokeWidth="1.2"
            />
            <polyline
              points="52,106 180,180 308,106"
              stroke="url(#cubeStroke)"
              strokeWidth="1.2"
            />
            <line
              x1="180"
              y1="180"
              x2="180"
              y2="328"
              stroke="url(#cubeStroke)"
              strokeWidth="1.2"
            />
            <polygon
              points="180,90 258,135 258,225 180,270 102,225 102,135"
              stroke="#22D3EE"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <polyline
              points="102,135 180,180 258,135"
              stroke="#3B82F6"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            {[
              [180, 32],
              [308, 106],
              [308, 254],
              [180, 328],
              [52, 254],
              [52, 106],
              [180, 180],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.5"
                fill="#67E8F9"
                fillOpacity="0.9"
              />
            ))}
          </svg>

          <div className="relative z-10 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
              One Workspace
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">
                Multiple Agents
              </span>
            </h2>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-medium text-cyan-200">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            What is Zyra AI?
          </span>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-snug">
            Interpret requests, retrieve document context, and delegate tasks to specialized AI agents!
          </h3>

          <p className="text-sm sm:text-base leading-relaxed text-[#8E9BA8]">
            Instead of relying on a single static chatbot, Zyra AI combines a NestJS modular monolith, LangGraph orchestration, Redis short-term memory, and Pinecone vector retrieval in one unified workspace.
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-[#8E9BA8]">
            Upload PDFs for grounded Q&amp;A, save persistent facts into long-term memory, and run tool-enabled agent workflows directly from the studio.
          </p>
        </div>
      </div>

      <div className="mt-20 space-y-3 pause-on-hover">
        <div className="overflow-hidden">
          <div className="animate-marquee-slow gap-3 px-3">
            {[...MODALITY_TICKERS_ROW_1, ...MODALITY_TICKERS_ROW_1].map(
              (item, idx) => (
                <TickerPill key={`r1-${idx}`} item={item} />
              )
            )}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="animate-marquee-reverse gap-3 px-3">
            {[...MODALITY_TICKERS_ROW_2, ...MODALITY_TICKERS_ROW_2].map(
              (item, idx) => (
                <TickerPill key={`r2-${idx}`} item={item} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}