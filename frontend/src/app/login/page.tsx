"use client";
import { useState } from "react";
import { apiFetch } from "../../lib/api";
import { useAuth } from "../../components/AuthProvider";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login: setAuthed, logout: clearAuthed } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function login() {
    setError(null);
    try {
      const data = await apiFetch<{ token: string }>("/auth/login", {
        method: "POST",
        body: { username, password },
      });
      setAuthed(data.token);
      router.replace("/ingredients");
    } catch (e: any) {
      setError(e.message);
    }
  }

  function logout() {
    clearAuthed();
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center gap-6 p-6">
      <div className="text-2xl font-bold">Login</div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          className="border rounded px-3 py-2 w-56"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2 w-56"
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="px-4 py-2 rounded bg-black text-white"
          onClick={login}
        >
          Login
        </button>
        <button className="px-4 py-2 rounded border" onClick={logout}>
          Clear
        </button>
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
    </div>
  );
}
