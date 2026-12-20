"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validation";
import axios from "axios";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async ({confirmPassword,...data}: RegisterFormValues) => {
    setStatusMessage(null);
    try {
      await axios.post(`${API_BASE_URL}/auth/register`, data);
      setStatusMessage({
        type: "success",
        text: "Account created! Redirecting to login...",
      });
      setTimeout(() => router.push("/login"), 1200);
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "Something went wrong"
        : "Something went wrong";
      setStatusMessage({ type: "error", text: message });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05080D] px-4 py-16">
      {/* Background spotlights & subtle grid */}
      <div className="pointer-events-none absolute inset-0 hero-spotlight" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.08) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 45%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 45%, black 20%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[540px] rounded-full bg-cyan-400/15 blur-[130px]"
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand header */}
        <div className="mb-6 flex justify-center">
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="zyraAi Home"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300/70 via-cyan-400/20 to-blue-600/70 p-[1px] shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_32px_rgba(34,211,238,0.6)]">
              <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#06111a]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5 text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.85)]"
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
            <span className="text-xl font-semibold tracking-tight text-white">
              zyra
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text font-bold text-transparent">
                Ai
              </span>
            </span>
          </Link>
        </div>

        {/* Glass form card */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="relative rounded-3xl border border-white/10 bg-[#0A1017]/90 p-7 sm:p-8 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6),0_0_50px_rgba(34,211,238,0.1)] space-y-5"
        >
          {/* Top edge glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Create your account
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Start orchestrating agents in your zyraAi workspace
            </p>
          </div>

          {/* Inline API status message */}
          {statusMessage && (
            <div
              role="alert"
              className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                statusMessage.type === "success"
                  ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200"
                  : "border-red-400/35 bg-red-500/10 text-red-300"
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="block text-xs font-medium text-slate-300"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="name"
                type="text"
                autoComplete="name"
                {...register("name")}
                placeholder="John Doe"
                className="w-full rounded-xl border border-white/10 bg-[#060B11] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
              />
            </div>
            {errors.name && (
              <p className="text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-medium text-slate-300"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register("email")}
                placeholder="john@example.com"
                className="w-full rounded-xl border border-white/10 bg-[#060B11] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-medium text-slate-300"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                {...register("password")}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-[#060B11] py-3 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-300 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="confirmPassword"
              className="block text-xs font-medium text-slate-300"
            >
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                {...register("confirmPassword")}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-[#060B11] py-3 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-300 transition-colors"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full overflow-hidden flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 py-3 text-sm font-semibold text-[#051018] shadow-[0_0_24px_rgba(34,211,238,0.35)] hover:shadow-[0_0_34px_rgba(34,211,238,0.6)] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Creating account...</span>
              </>
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </>
            )}
          </button>

          {/* Login Link */}
          <p className="text-center text-xs text-slate-400 pt-1">
            Already registered?{" "}
            <Link
              href="/login"
              className="font-medium text-cyan-300 hover:text-cyan-200 hover:underline transition-colors"
            >
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}