import { env } from "@/lib/config/env";
import { ApiError } from "@/lib/api/errors";

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!env.apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const headers = new Headers(init?.headers);
  if (!headers.has("Accept")) headers.set("Accept", "application/json");

  const response = await fetch(`${env.apiUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`, {
    ...init,
    headers,
  });

  if (!response.ok) {
    throw new ApiError(`API request failed with status ${response.status}.`, response.status);
  }

  return response.json() as Promise<T>;
}
