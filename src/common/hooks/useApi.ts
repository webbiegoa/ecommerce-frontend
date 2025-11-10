import { useCallback, useRef } from "react";

type FetchOptions = RequestInit & { signal?: AbortSignal };

export function useApi(baseUrl = "") {
  const abortRef = useRef<AbortController | null>(null);

  const call = useCallback(async <T>(path: string, options?: FetchOptions): Promise<T> => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const res = await fetch(baseUrl + path, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      ...options
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body?.error || `Request failed: ${res.status}`);
    }
    return res.json() as Promise<T>;
  }, [baseUrl]);

  return { call };
}
