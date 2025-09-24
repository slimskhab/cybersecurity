"use client";
import { useEffect } from "react";
import { getToken } from "../lib/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const t = getToken();
    router.replace(t ? "/ingredients" : "/login");
  }, [router]);
  return null;
}
