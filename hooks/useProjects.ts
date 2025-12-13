"use client";

import useSWR from "swr";

const API = process.env.NEXT_PUBLIC_API_BASE_URL;

async function fetcher(url: string) {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText} - ${text}`);
  }
  return res.json();
}

export function useProjects() {
  const { data, error, isLoading, mutate } = useSWR(
    API ? `${API}/projects/` : null,
    fetcher
  );

  return {
    projects: Array.isArray(data) ? data : [],
    isLoading,
    isError: error,
    mutate,
  };
}

export async function createProject(payload: { name: string; description?: string }) {
  if (!API) throw new Error("NEXT_PUBLIC_API_BASE_URL is not set");

  const res = await fetch(`${API}/projects/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Create project failed: HTTP ${res.status} - ${text}`);
  }

  return res.json();
}
