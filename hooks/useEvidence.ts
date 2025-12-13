"use client";

import useSWR from "swr";

const API = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch evidences");
  }
  return res.json();
};

// ===============================
// Evidence by Test Case
// ===============================
export function useEvidenceByCase(testCaseId: number) {
  const shouldFetch = Number.isFinite(testCaseId) && testCaseId > 0;

  const { data, error, isLoading, mutate } = useSWR(
    shouldFetch ? `${API}/evidences/by-case/${testCaseId}` : null,
    fetcher
  );

  return {
    evidences: Array.isArray(data) ? data : [],
    isLoading,
    isError: error,
    mutate, // ✅ EXPOSE mutate
  };
}

// ===============================
// CRUD APIs
// ===============================
export async function createEvidence(payload: any) {
  const res = await fetch(`${API}/evidences`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to create evidence");
  }

  return res.json();
}

export async function deleteEvidence(evidenceId: number) {
  const res = await fetch(`${API}/evidences/${evidenceId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete evidence");
  }
}
