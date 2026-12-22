import { authClient } from "./auth-client";

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  const { data } = await authClient.token();
  if (data?.token) headers.set("Authorization", `Bearer ${data.token}`);
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, { ...init, headers });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.message ?? "Request failed. Try again.");
  return body as T;
}
