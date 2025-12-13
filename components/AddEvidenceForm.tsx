"use client";

import { useState } from "react";

export default function AddEvidenceForm({ onSubmit }: any) {
  const [form, setForm] = useState({
    file_name: "",
    drive_file_id: "",
    web_view_link: "",
    mime_type: "",
  });

  function update(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit(form);
    setForm({
      file_name: "",
      drive_file_id: "",
      web_view_link: "",
      mime_type: "",
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded p-4 space-y-4"
    >
      <h3 className="font-medium">Add Evidence</h3>

      <input
        value={form.file_name}
        onChange={(e) => update("file_name", e.target.value)}
        placeholder="File name"
        className="w-full border rounded px-3 py-2"
        required
      />

      <input
        value={form.web_view_link}
        onChange={(e) => update("web_view_link", e.target.value)}
        placeholder="Google Drive view link"
        className="w-full border rounded px-3 py-2"
        required
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Evidence
      </button>
    </form>
  );
}
