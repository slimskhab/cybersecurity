"use client";

export const TOKEN_KEY = "demo_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  // Notify listeners in this tab that auth state changed
  try {
    window.dispatchEvent(new Event("auth-change"));
  } catch {}
}

export function clearToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  // Notify listeners in this tab that auth state changed
  try {
    window.dispatchEvent(new Event("auth-change"));
  } catch {}
}
