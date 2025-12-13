"use client";

import useSWR from "swr";

const API = process.env.NEXT_PUBLIC_API_BASE_URL;
const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useRunCases(runId: number) {
  const { data, error, isLoading, mutate } = useSWR(
    runId ? `${API}/test-runs/${runId}/cases` : null,
    fetcher
  );

  return {
    runCases: Array.isArray(data) ? data : [],
    isLoading,
    isError: error,
    mutate,
  };
}

export async function updateRunCase(
  runCaseId: number,
  payload: { status: string; comment?: string }
) {
  await fetch(`${API}/test-runs/cases/${runCaseId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
