"use client";
import Link from "next/link";
import { useAuth } from "./AuthProvider";

export default function Nav() {
  const { isAuthed, logout } = useAuth();

  if (!isAuthed) {
    return (
      <div className="flex gap-3">
        <Link className="underline" href="/login">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="flex gap-3 flex-wrap">
      <Link className="underline" href="/ingredients">
        Ingredients
      </Link>
      <Link className="underline" href="/models">
        Models
      </Link>
      <Link className="underline" href="/processes">
        Processes
      </Link>
      <button
        className="underline"
        onClick={() => {
          logout();
          location.href = "/login";
        }}
      >
        Logout
      </button>
    </div>
  );
}
