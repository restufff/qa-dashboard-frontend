"use client";

import useSWR from "swr";
import { getProjectSummary } from "@/lib/api";
import { ProjectSummary } from "@/lib/types";

export function useProjectSummary(id?: number) {
  const { data, error } = useSWR<ProjectSummary>(
    id != null ? ["summary", id] : null,
    id != null ? () => getProjectSummary(id) : null,
    {
      refreshInterval: 30000,
    }
  );

  return {
    summary: data,
    isLoading: !error && !data,
    isError: !!error,
  };
}
