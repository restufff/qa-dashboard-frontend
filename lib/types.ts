export interface Project {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
}

export interface TestRun {
  id: number;
  project_id: number;
  name: string;
  environment: string | null;
  build: string | null;
  branch: string | null;
  triggered_by: string | null;
  status: string;
  total: number;
  passed: number;
  failed: number;
  skipped: number;
  started_at: string | null;
  finished_at: string | null;
  created_at: string;
}

export interface LoadTestRun {
  id: number;
  project_id: number;
  name: string;
  environment: string | null;
  build: string | null;
  branch: string | null;
  triggered_by: string | null;
  total_requests: number;
  total_failures: number;
  avg_response_time: number | null;
  p95_response_time: number | null;
  p99_response_time: number | null;
  max_response_time: number | null;
  min_response_time: number | null;
  requests_per_second: number | null;
  failure_rate: number | null;
  duration_seconds: number | null;
  success_threshold_met: boolean | null;
  started_at: string | null;
  finished_at: string | null;
  created_at: string;
}

export interface ProjectSummary {
  project: Project;
  last_test_run: TestRun | null;
  last_load_run: LoadTestRun | null;
  overall_pass_rate: number | null;
  last_load_failure_rate: number | null;
}
