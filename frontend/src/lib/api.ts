export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function getApiBase(): string {
  return API_BASE.replace(/\/$/, "");
}

export async function apiFetch<T = any>(
  path: string,
  options: {
    method?: HttpMethod;
    body?: any;
    token?: string;
    query?: Record<string, string | number | undefined>;
  } = {}
): Promise<T> {
  const method = options.method || "GET";
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (options.token) headers["Authorization"] = `Bearer ${options.token}`;
  const url = new URL(`${getApiBase()}${path}`);
  if (options.query) {
    for (const [k, v] of Object.entries(options.query)) {
      if (v !== undefined) url.searchParams.set(k, String(v));
    }
  }
  const res = await fetch(url.toString(), {
    method,
    headers,
    body:
      method === "GET" || method === "DELETE"
        ? undefined
        : JSON.stringify(options.body ?? {}),
  });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      if (data?.error) msg += `: ${data.error}`;
    } catch {}
    throw new Error(msg);
  }
  try {
    return (await res.json()) as T;
  } catch {
    // @ts-ignore
    return null;
  }
}
