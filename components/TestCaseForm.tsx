"use client";

import { useState } from "react";

type Props = {
  initial?: any;
  onSubmit: (payload: any) => Promise<void>;
  submitLabel?: string;
};

export default function TestCaseForm({
  initial,
  onSubmit,
  submitLabel = "Save Test Case",
}: Props) {
  const [form, setForm] = useState({
    title: initial?.title || "",
    preconditions: initial?.preconditions || "",
    steps: initial?.steps || "",
    expected_result: initial?.expected_result || "",
    priority: initial?.priority || "medium",
    automation_type: initial?.automation_type || "manual",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit(form);
    } catch (err: any) {
      setError(err?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* TITLE */}
      <section>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className="w-full border rounded px-3 py-2"
          placeholder="e.g. User Login - Valid Credentials"
          required
        />
      </section>

      {/* PRECONDITIONS */}
      <section>
        <label className="block text-sm font-medium mb-1">Preconditions</label>
        <textarea
          value={form.preconditions}
          onChange={(e) => update("preconditions", e.target.value)}
          className="w-full border rounded px-3 py-2 min-h-[80px]"
          placeholder="User must be registered"
        />
      </section>

      {/* STEPS */}
      <section>
        <label className="block text-sm font-medium mb-1">Steps</label>
        <textarea
          value={form.steps}
          onChange={(e) => update("steps", e.target.value)}
          className="w-full border rounded px-3 py-2 min-h-[140px] font-mono text-sm"
          placeholder={"1. Open login page\n2. Enter email\n3. Enter password\n4. Click Login"}
        />
      </section>

      {/* EXPECTED */}
      <section>
        <label className="block text-sm font-medium mb-1">Expected Result</label>
        <textarea
          value={form.expected_result}
          onChange={(e) => update("expected_result", e.target.value)}
          className="w-full border rounded px-3 py-2 min-h-[80px]"
          placeholder="User is redirected to dashboard"
        />
      </section>

      {/* META */}
      <section className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Priority</label>
          <select
            value={form.priority}
            onChange={(e) => update("priority", e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Automation</label>
          <select
            value={form.automation_type}
            onChange={(e) => update("automation_type", e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="manual">Manual</option>
            <option value="automated">Automated</option>
          </select>
        </div>
      </section>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div className="flex justify-end">
        <button
          disabled={saving}
          className="bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-60"
        >
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
