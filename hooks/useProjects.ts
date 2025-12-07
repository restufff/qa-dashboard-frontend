"use client";

import useSWR from "swr";
import { getProjects } from "@/lib/api";
import { Project } from "@/lib/types";

export function useProjects() {
  const { data, error } = useSWR<Project[]>("projects", getProjects, {
    refreshInterval: 30000,
  });

  return {
    projects: data ?? [],
    isLoading: !error && !data,
    isError: !!error,
  };
}
