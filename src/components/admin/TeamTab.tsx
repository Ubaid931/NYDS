"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { TEAM_DEPARTMENTS } from "@/lib/constants";

export interface AdminTeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  photoUrl: string | null;
  displayOrder: number;
}

const EMPTY_MEMBER = {
  name: "",
  role: "",
  department: TEAM_DEPARTMENTS[0] as string,
  bio: "",
  photoUrl: "",
  displayOrder: 10,
};

export function TeamTab({
  members,
  onRefresh,
  notify,
}: {
  members: AdminTeamMember[];
  onRefresh: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState(EMPTY_MEMBER);

  function startNew() {
    setEditingId(null);
    setForm(EMPTY_MEMBER);
    setShowForm(true);
  }

  function startEdit(m: AdminTeamMember) {
    setEditingId(m.id);
    setForm({
      name: m.name,
      role: m.role,
      department: m.department,
      bio: m.bio,
      photoUrl: m.photoUrl || "",
      displayOrder: m.displayOrder,
    });
    setShowForm(true);
  }

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "image");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Upload failed.");
        return;
      }
      setForm((prev) => ({ ...prev, photoUrl: data.url }));
      notify("Profile photo uploaded.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/admin/team/${editingId}` : "/api/admin/team";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          displayOrder: Number(form.displayOrder) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save team member.");
        return;
      }
      notify(editingId ? "Team profile updated." : "Team member added.");
      setShowForm(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/team/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Team member removed.");
      await onRefresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            Team Manager
          </h2>
          <p className="text-sm text-[#57534E]">
            Add, edit, reorder, or remove team members across KYDS departments.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="rounded-sm bg-[#1C1C1C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
        >
          + Add Member
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-3">
            <h3 className="font-serif text-2xl font-medium">
              {editingId ? "Edit Team Profile" : "New Team Member"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1 text-[#57534E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                Role *
              </label>
              <input
                type="text"
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                Department *
              </label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {TEAM_DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                Display Order
              </label>
              <input
                type="number"
                value={form.displayOrder}
                onChange={(e) =>
                  setForm({ ...form, displayOrder: Number(e.target.value) })
                }
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]">
                Photo URL (Optional)
              </label>
              <label className="inline-flex items-center gap-1 text-xs font-medium text-[#8B4230] cursor-pointer hover:underline">
                <Upload className="w-3 h-3" />
                {uploading ? "Uploading..." : "Upload Photo"}
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
            <input
              type="text"
              value={form.photoUrl}
              onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
              className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
              Short Bio / Responsibilities *
            </label>
            <textarea
              rows={3}
              required
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="rounded-sm bg-[#1C1C1C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
          >
            {saving ? "Saving..." : "Save Member"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {members.map((m) => (
          <div
            key={m.id}
            className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#8B4230] font-semibold">
                <span>{m.department}</span>
                <span className="text-[#57534E]">Order #{m.displayOrder}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                {m.name}
              </h3>
              <p className="text-xs font-medium text-[#57534E]">{m.role}</p>
              <p className="text-sm text-[#3D3A36]">{m.bio}</p>
            </div>
            <div className="flex gap-2 pt-2 border-t border-[#E4DFD5]">
              <button
                type="button"
                onClick={() => startEdit(m)}
                className="rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(m.id)}
                className="rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#8B4230] hover:bg-[#8B4230] hover:text-[#FAF9F6] cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
