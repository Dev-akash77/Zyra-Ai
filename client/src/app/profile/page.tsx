"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";

// Match fields in your backend UpdateUserDto
const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  bio: z.string().max(250, "Bio must be 250 characters or less").optional(),
});

const passwordOnlySchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordOnlySchema>;

type StatusBanner = {
  type: "success" | "error";
  text: string;
} | null;

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { profile, isLoading, isAuthenticated, updateProfile, uploadAvatar } =
    useAuth();

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [avatarStatus, setAvatarStatus] = useState<StatusBanner>(null);

  const [profileStatus, setProfileStatus] = useState<StatusBanner>(null);
  const [passwordStatus, setPasswordStatus] = useState<StatusBanner>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfileForm,
    formState: { errors: profileErrors, isSubmitting: isSavingProfile },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", bio: "" },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors, isSubmitting: isUpdatingPassword },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordOnlySchema),
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (profile) {
      resetProfileForm({
        name: profile.name ?? "",
        bio: profile.bio ?? "",
      });
    }
  }, [profile, resetProfileForm]);

const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  setAvatarStatus(null);

  if (!file.type.startsWith("image/")) {
    setAvatarStatus({ type: "error", text: "Please select an image file." });
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    setAvatarStatus({ type: "error", text: "Image must be 5 MB or smaller." });
    return;
  }

  const previewUrl = URL.createObjectURL(file);
  setAvatarPreview(previewUrl);
  setIsUploadingAvatar(true);

  try {
    await uploadAvatar(file);
    setAvatarStatus({ type: "success", text: "Avatar updated." });
  } catch (error) {
    const message = axios.isAxiosError(error)
      ? error.response?.data?.message || "Failed to upload avatar"
      : "Failed to upload avatar";
    setAvatarStatus({ type: "error", text: message });
  } finally {
    setAvatarPreview(null);
    URL.revokeObjectURL(previewUrl);
    setIsUploadingAvatar(false);
    e.target.value = "";
  }
};

  const onSubmitProfile = async (data: ProfileFormValues) => {
    setProfileStatus(null);
    try {
      await updateProfile(data);
      setProfileStatus({
        type: "success",
        text: "Profile updated successfully.",
      });
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "Failed to update profile"
        : "Failed to update profile";
      setProfileStatus({ type: "error", text: message });
    }
  };

  // Sends ONLY { password }
  const onSubmitPassword = async (data: PasswordFormValues) => {
    setPasswordStatus(null);
    try {
      await api.patch("/auth/update-password", { password: data.password }); // match your AuthController route
      setPasswordStatus({
        type: "success",
        text: "Password updated successfully.",
      });
      resetPasswordForm();
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "Failed to update password"
        : "Failed to update password";
      setPasswordStatus({ type: "error", text: message });
    }
  };

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#05080D]">
        <Loader2 className="h-6 w-6 animate-spin text-cyan-300" />
      </div>
    );
  }

  const displayedAvatar = avatarPreview || profile?.avatarUrl;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05080D] px-4 pt-28 pb-16">
      <div className="pointer-events-none absolute inset-0 hero-spotlight" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[340px] w-[600px] rounded-full bg-cyan-400/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-2xl space-y-6">
        <Link
          href="/workspace"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Workspace
        </Link>

        {/* Header + Avatar Upload */}
        <div className="rounded-3xl border border-white/10 bg-[#0A1017]/90 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.5)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingAvatar}
                  aria-label="Upload avatar"
                  className="group relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-300/25 to-blue-600/25 border border-cyan-400/35 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.2)] hover:border-cyan-300 transition-all"
                >
                  {displayedAvatar ? (
                    <img
                      src={displayedAvatar}
                      alt={profile?.name || "Avatar"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-7 w-7" />
                  )}

                  <span className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isUploadingAvatar ? (
                      <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
                    ) : (
                      <Camera className="h-5 w-5 text-white" />
                    )}
                  </span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {profile?.name || "Profile & Security"}
                </h1>
                <p className="text-xs sm:text-sm text-slate-400">
                  {profile?.email || "Manage your zyraAi account"}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />
              Protected Session
            </span>
          </div>

          {avatarStatus && (
            <div
              role="alert"
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium ${
                avatarStatus.type === "success"
                  ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200"
                  : "border-red-400/35 bg-red-500/10 text-red-300"
              }`}
            >
              {avatarStatus.type === "success" && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" />
              )}
              <span>{avatarStatus.text}</span>
            </div>
          )}
        </div>

        {/* Profile Details (PATCH /profile/update) */}
        <form
          onSubmit={handleProfileSubmit(onSubmitProfile)}
          noValidate
          className="relative rounded-3xl border border-white/10 bg-[#0A1017]/90 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.5)] space-y-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"
          />

          <div>
            <h2 className="text-lg font-semibold text-white">
              Profile Details
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Updates sync immediately across your zyraAi workspace.
            </p>
          </div>

          {profileStatus && (
            <div
              role="alert"
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                profileStatus.type === "success"
                  ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200"
                  : "border-red-400/35 bg-red-500/10 text-red-300"
              }`}
            >
              {profileStatus.type === "success" && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" />
              )}
              <span>{profileStatus.text}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="profile-name"
              className="block text-xs font-medium text-slate-300"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="profile-name"
                type="text"
                {...registerProfile("name")}
                placeholder="John Doe"
                className="w-full rounded-xl border border-white/10 bg-[#060B11] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
              />
            </div>
            {profileErrors.name && (
              <p className="text-xs text-red-400">
                {profileErrors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-email"
              className="block text-xs font-medium text-slate-300"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="profile-email"
                type="email"
                value={profile?.email ?? ""}
                disabled
                className="w-full rounded-xl border border-white/10 bg-[#060B11]/60 py-3 pl-10 pr-4 text-sm text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-bio"
              className="block text-xs font-medium text-slate-300"
            >
              Bio
            </label>
            <textarea
              id="profile-bio"
              rows={3}
              {...registerProfile("bio")}
              placeholder="Tell zyraAi a bit about your workflow..."
              className="w-full rounded-xl border border-white/10 bg-[#060B11] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition resize-none"
            />
            {profileErrors.bio && (
              <p className="text-xs text-red-400">
                {profileErrors.bio.message}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isSavingProfile}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#051018] shadow-[0_0_24px_rgba(34,211,238,0.35)] hover:shadow-[0_0_34px_rgba(34,211,238,0.6)] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              {isSavingProfile ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Update Password (sends ONLY { password }) */}
        <form
          onSubmit={handlePasswordSubmit(onSubmitPassword)}
          noValidate
          className="relative rounded-3xl border border-white/10 bg-[#0A1017]/90 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.5)] space-y-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"
          />

          <div>
            <h2 className="text-lg font-semibold text-white">
              Update Password
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Choose a strong password for your zyraAi account.
            </p>
          </div>

          {passwordStatus && (
            <div
              role="alert"
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                passwordStatus.type === "success"
                  ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200"
                  : "border-red-400/35 bg-red-500/10 text-red-300"
              }`}
            >
              {passwordStatus.type === "success" && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" />
              )}
              <span>{passwordStatus.text}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-medium text-slate-300"
            >
              New Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                {...registerPassword("password")}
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
            {passwordErrors.password && (
              <p className="text-xs text-red-400">
                {passwordErrors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="confirmPassword"
              className="block text-xs font-medium text-slate-300"
            >
              Confirm New Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                {...registerPassword("confirmPassword")}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-[#060B11] py-3 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={
                  showConfirm
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-300 transition-colors"
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {passwordErrors.confirmPassword && (
              <p className="text-xs text-red-400">
                {passwordErrors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isUpdatingPassword}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:border-cyan-400/40 hover:bg-white/[0.1] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              {isUpdatingPassword ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <span>Update Password</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}