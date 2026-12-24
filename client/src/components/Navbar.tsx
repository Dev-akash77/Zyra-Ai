"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { nav_links } from "@/data/zyra";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, LogOut, Menu, User, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { profile, isAuthenticated, isLoading, logout } = useAuth();

  const isActiveLink = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
    setIsOpen(false);
    await logout();
    router.push("/login");
  };

  const displayName = profile?.name?.split(" ")[0] || "Profile";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 pointer-events-none">
      <div className="mx-auto max-w-[1380px] pointer-events-auto">
        <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0 justify-self-start"
            aria-label="zyraAi Home"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300/70 via-cyan-400/20 to-blue-600/70 p-[1px] shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_32px_rgba(34,211,238,0.6)]">
              <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[11px] bg-[#06111a]">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-blue-600/20"
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="relative h-5 w-5 text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.85)]"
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
            </span>

            <span className="flex items-baseline text-lg font-semibold tracking-tight text-white">
              zyra
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text font-bold text-transparent">
                Ai
              </span>
            </span>
          </Link>

          {/* Center frosted pill navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full p-1.5 glass-panel border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] justify-self-center"
          >
            {nav_links.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                    active
                      ? "bg-white/[0.1] text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                      : "text-slate-300/80 border border-transparent hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions (Desktop) */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0 justify-self-end">
            {isLoading ? (
              <div className="h-9 w-36 rounded-full bg-white/[0.05] border border-white/10 animate-pulse" />
            ) : isAuthenticated ? (
              <>
                <Link
                  href="/profile"
                  className={`flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 text-xs font-medium border transition-all duration-200 ${
                    isActiveLink("/profile")
                      ? "bg-white/[0.12] text-white border-white/20"
                      : "bg-white/[0.04] text-slate-200 border-white/10 hover:bg-white/[0.09] hover:text-white hover:border-white/20"
                  }`}
                >
                  {profile?.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name || "User avatar"}
                      className="h-6 w-6 rounded-full object-cover border border-cyan-400/40"
                    />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                      <User className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span>{displayName}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium border border-white/10 bg-white/[0.04] text-slate-300 hover:text-red-300 hover:border-red-400/35 hover:bg-red-500/10 transition-all duration-200"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium border transition-all duration-200 ${
                    isActiveLink("/login")
                      ? "bg-white/[0.12] text-white border-white/20"
                      : "bg-white/[0.04] text-slate-200 border-white/10 hover:bg-white/[0.09] hover:text-white hover:border-white/20"
                  }`}
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="group flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#051018] bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:shadow-[0_0_28px_rgba(34,211,238,0.6)] hover:brightness-110 transition-all duration-200"
                >
                  Register
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full glass-panel border border-white/10 text-slate-200 hover:text-white hover:border-white/20 transition-colors"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile dropdown drawer */}
        {isOpen && (
          <div className="md:hidden mt-3 rounded-2xl p-3 glass-panel bg-[#07131d]/90 backdrop-blur-xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {nav_links.map((item) => {
                const active = isActiveLink(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-white/[0.1] text-white border border-white/10"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/[0.1] hover:text-white transition-colors"
                  >
                    {profile?.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt={profile.name || "User avatar"}
                        className="h-5 w-5 rounded-full object-cover border border-cyan-400/40"
                      />
                    ) : (
                      <User className="h-3.5 w-3.5 text-cyan-300" />
                    )}
                    <span>{displayName}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-medium bg-red-500/10 border border-red-400/25 text-red-300 hover:bg-red-500/20 transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-medium bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/[0.1] hover:text-white transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#051018] bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                  >
                    Register
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}