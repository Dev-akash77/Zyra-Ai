"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api } from "@/lib/api";

export interface UserProfile {
  id?: string;
  registerId?: string;
  name?: string;
  email?: string;
  bio?: string;
  avatarUrl?: string | null;
}

interface AuthContextValue {
  profile: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshProfile: () => Promise<UserProfile | null>;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  updateProfile: (payload: Partial<UserProfile>) => Promise<UserProfile>;
  uploadAvatar: (file: File) => Promise<string>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await api.get("/profile"); // adjust to your GET profile route
      // Normalizes array (current getUserData) or single object
      const data: UserProfile | null = Array.isArray(res.data)
        ? res.data[0] ?? null
        : res.data?.data ?? res.data ?? null;

      setProfile(data);
      return data;
    } catch {
      setProfile(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const updateProfile = useCallback(async (payload: Partial<UserProfile>) => {
    const res = await api.patch("/profile/update", payload); // adjust to your update route
    const updated: UserProfile = res.data?.data ?? res.data;
    setProfile((prev) => ({ ...prev, ...updated }));
    return updated;
  }, []);

  const uploadAvatar = useCallback(async (file: File) => {
  const formData = new FormData();
  formData.append("file", file); // matches FileInterceptor('file')

  const res = await api.patch("/profile/avatar", formData);
  const avatarUrl: string =
    res.data?.data?.avatarUrl ?? res.data?.avatarUrl;

  setProfile((prev) => (prev ? { ...prev, avatarUrl } : { avatarUrl }));
  return avatarUrl;
}, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout"); // optional if you have a logout endpoint
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
      setProfile(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        profile,
        isLoading,
        isAuthenticated: Boolean(profile),
        refreshProfile,
        setProfile,
        updateProfile,
        uploadAvatar,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}