"use client";

import { useParams, useRouter } from "next/navigation";
import TestCaseForm from "@/components/TestCaseForm";
import { createTestCase } from "@/hooks/useTestCases";

export default function NewTestCasePage() {
  const params = useParams();
  const router = useRouter();
  const projectId = Number(params?.id);

  if (!projectId) return <div className="p-6">Invalid project</div>;

  async function handleCreate(payload: any) {
    await createTestCase({
      project_id: projectId,
      ...payload,
    });
    router.push(`/projects/${projectId}/test-cases`);
  }

  return (
    <div className="p-6 max-w-3xl space-y-6">
      <h1 className="text-xl font-semibold">Create Test Case</h1>
      <TestCaseForm onSubmit={handleCreate} submitLabel="Create Test Case" />
    </div>
  );
}
