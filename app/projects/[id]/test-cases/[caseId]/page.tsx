"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

import { fetchTestCase, deleteTestCase } from "@/hooks/useTestCases";
import { useEvidenceByCase, createEvidence, deleteEvidence } from "@/hooks/useEvidence";

import EvidenceList from "@/components/EvidenceList";
import AddEvidenceForm from "@/components/AddEvidenceForm";

export default function TestCaseDetailPage() {
  const params = useParams();
  const router = useRouter();

  const projectId = Number(params?.id);
  const caseId = String(params?.caseId);

  const [testCase, setTestCase] = useState<any>(null);
  const [tab, setTab] = useState<"details" | "evidence">("details");

  const { evidences, mutate } = useEvidenceByCase(Number(caseId));

  useEffect(() => {
    fetchTestCase(caseId).then(setTestCase);
  }, [caseId]);

  if (!projectId || !caseId) {
    return <div className="p-6">Invalid route</div>;
  }

  if (!testCase) {
    return <div className="p-6">Loading test case...</div>;
  }

  async function handleDelete() {
    if (!confirm("Delete this test case?")) return;
    await deleteTestCase(caseId);
    router.push(`/projects/${projectId}/test-cases`);
  }

  async function handleAddEvidence(payload: any) {
    await createEvidence({
      project_id: projectId,
      test_case_id: Number(caseId),
      ...payload,
    });
    mutate();
  }

  async function handleDeleteEvidence(evidenceId: number) {
    await deleteEvidence(evidenceId);
    mutate();
  }

  return (
    <div className="p-6 space-y-6">
      {/* ================= HEADER ================= */}
      <div className="sticky top-0 bg-white z-10 border-b pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-semibold">{testCase.title}</h1>
            <div className="text-sm text-slate-500 mt-1 flex gap-4">
              <span>ID: {caseId}</span>
              <span>Priority: {testCase.priority || "-"}</span>
              <span>Automation: {testCase.automation_type || "-"}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              href={`/projects/${projectId}/test-cases/${caseId}/edit`}
              className="px-4 py-2 bg-yellow-500 text-white rounded"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>

        {/* ================= TABS ================= */}
        <div className="mt-4 flex gap-6">
          {["details", "evidence"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t as any)}
              className={`pb-2 text-sm font-medium ${
                tab === t
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-slate-500"
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      {tab === "details" && (
        <div className="space-y-6 max-w-3xl">
          <section>
            <h2 className="text-sm font-medium text-slate-600 mb-1">
              Preconditions
            </h2>
            <p className="whitespace-pre-wrap">
              {testCase.preconditions || "-"}
            </p>
          </section>

          <section>
            <h2 className="text-sm font-medium text-slate-600 mb-1">
              Steps
            </h2>
            <pre className="whitespace-pre-wrap bg-slate-50 border rounded p-3 text-sm">
              {testCase.steps || "-"}
            </pre>
          </section>

          <section>
            <h2 className="text-sm font-medium text-slate-600 mb-1">
              Expected Result
            </h2>
            <p className="whitespace-pre-wrap">
              {testCase.expected_result || "-"}
            </p>
          </section>
        </div>
      )}

      {tab === "evidence" && (
        <div className="space-y-6 max-w-3xl">
          <AddEvidenceForm onSubmit={handleAddEvidence} />
          <EvidenceList
            evidences={evidences}
            onDelete={handleDeleteEvidence}
          />
        </div>
      )}
    </div>
  );
}
