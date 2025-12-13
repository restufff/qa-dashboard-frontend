"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import TestCaseForm from "@/components/TestCaseForm";
import { fetchTestCase, updateTestCase } from "@/hooks/useTestCases";

export default function EditTestCasePage() {
  const params = useParams();
  const router = useRouter();
  const projectId = Number(params?.id);
  const caseId = String(params?.caseId);

  const [initial, setInitial] = useState<any>(null);

  useEffect(() => {
    fetchTestCase(caseId).then(setInitial);
  }, [caseId]);

  if (!projectId || !caseId) return <div className="p-6">Invalid</div>;
  if (!initial) return <div className="p-6">Loading...</div>;

  async function handleUpdate(payload: any) {
    await updateTestCase(caseId, payload);
    router.push(`/projects/${projectId}/test-cases/${caseId}`);
  }

  return (
    <div className="p-6 max-w-3xl space-y-6">
      <h1 className="text-xl font-semibold">Edit Test Case</h1>
      <TestCaseForm
        initial={initial}
        onSubmit={handleUpdate}
        submitLabel="Update Test Case"
      />
    </div>
  );
}
