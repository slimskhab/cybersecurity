"use client";
import { createContext, useContext, useMemo, useState } from "react";
import {
  getToken,
  setToken as persistToken,
  clearToken as removeToken,
} from "../lib/auth";

type AuthContextValue = {
  isAuthed: boolean;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthed, setIsAuthed] = useState<boolean>(() => !!getToken());

  function login(token: string) {
    persistToken(token);
    setIsAuthed(true);
  }

  function logout() {
    removeToken();
    setIsAuthed(false);
  }

  const value = useMemo(() => ({ isAuthed, login, logout }), [isAuthed]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
