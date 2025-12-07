import { Project, ProjectSummary } from "./types";
import { TestRun } from "./types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}

export function getProjects(): Promise<Project[]> {
  return apiFetch("/projects/");
}

export function getProjectSummary(id: number): Promise<ProjectSummary> {
  return apiFetch(`/projects/${id}/summary`);
}

export function getTestRuns(projectId: number): Promise<TestRun[]> {
  return apiFetch(`/test-runs/project/${projectId}`);
}
