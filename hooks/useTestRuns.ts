"use client";

import useSWR from "swr";
import { getTestRuns } from "@/lib/api";
import { TestRun } from "@/lib/types";

export function useTestRuns(projectId?: number) {
  const { data, error } = useSWR<TestRun[] | undefined>(
    projectId != null ? ["testruns", projectId] : null,
    projectId != null ? () => getTestRuns(projectId) : null
  );

  return {
    runs: data ?? [],
    isLoading: !data && !error,
    isError: !!error,
  };
}
