"use client";

import useSWR from "swr";

const API = process.env.NEXT_PUBLIC_API_BASE_URL;

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch");
  }
  return res.json();
};

export function useTestCases(projectId: number) {
  const shouldFetch = Number.isFinite(projectId) && projectId > 0;

  const { data, error, isLoading, mutate } = useSWR(
    shouldFetch ? `${API}/test-cases?project_id=${projectId}` : null,
    fetcher
  );

  return {
    // 🔐 HARD GUARANTEE: selalu array
    testCases: Array.isArray(data) ? data : [],
    isLoading,
    isError: error,
    mutate,
  };
}

// ===============================
// Single Test Case APIs
// ===============================

export async function fetchTestCase(caseId: string) {
  const res = await fetch(`${API}/test-cases/${caseId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch test case");
  }
  return res.json();
}

export async function createTestCase(payload: any) {
  const res = await fetch(`${API}/test-cases`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to create test case");
  }

  return res.json();
}

export async function updateTestCase(caseId: string, payload: any) {
  const res = await fetch(`${API}/test-cases/${caseId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to update test case");
  }

  return res.json();
}

export async function deleteTestCase(caseId: string) {
  const res = await fetch(`${API}/test-cases/${caseId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete test case");
  }
}
