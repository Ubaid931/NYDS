"use client";

import { useState } from "react";
import { Download, X } from "lucide-react";
import { formatEditorialDate } from "@/lib/constants";

export interface AdminInitiative {
  id: string;
  title: string;
  slug: string;
  summary: string;
  fullContent: string;
  format: string | null;
  participationDetails: string | null;
  status: string;
  registrationOpen: boolean;
  eventDate: string | null;
  venue: string | null;
  coverImage: string | null;
  featured: boolean;
  displayOrder: number;
  _count?: { registrations: number };
}

export interface AdminRegistration {
  id: string;
  referenceCode: string;
  initiativeId: string;
  fullName: string;
  email: string;
  phone: string | null;
  institution: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
  initiative: { title: string; slug: string };
}

const EMPTY_INIT = {
  title: "",
  slug: "",
  summary: "",
  fullContent: "",
  format: "",
  participationDetails: "",
  status: "ACTIVE",
  registrationOpen: false,
  eventDate: "",
  venue: "",
  coverImage: "",
  featured: false,
  displayOrder: 10,
};

export function InitiativesTab({
  initiatives,
  registrations,
  onRefresh,
  notify,
}: {
  initiatives: AdminInitiative[];
  registrations: AdminRegistration[];
  onRefresh: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_INIT);
  const [filterInitId, setFilterInitId] = useState<string>("ALL");

  function startNew() {
    setEditingId(null);
    setForm(EMPTY_INIT);
    setShowForm(true);
  }

  function startEdit(i: AdminInitiative) {
    setEditingId(i.id);
    setForm({
      title: i.title,
      slug: i.slug,
      summary: i.summary,
      fullContent: i.fullContent,
      format: i.format || "",
      participationDetails: i.participationDetails || "",
      status: i.status,
      registrationOpen: i.registrationOpen,
      eventDate: i.eventDate || "",
      venue: i.venue || "",
      coverImage: i.coverImage || "",
      featured: i.featured,
      displayOrder: i.displayOrder,
    });
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/initiatives/${editingId}`
        : "/api/admin/initiatives";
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
        notify(data.error || "Failed to save initiative.");
        return;
      }
      notify(editingId ? "Initiative updated." : "Initiative created.");
      setShowForm(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function toggleRegistration(item: AdminInitiative) {
    const res = await fetch(`/api/admin/initiatives/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ registrationOpen: !item.registrationOpen }),
    });
    if (res.ok) {
      notify(
        `Registration ${!item.registrationOpen ? "opened" : "closed"} for ${item.title}.`
      );
      await onRefresh();
    }
  }

  const filteredRegs =
    filterInitId === "ALL"
      ? registrations
      : registrations.filter((r) => r.initiativeId === filterInitId);

  return (
    <div className="space-y-10">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
              Initiatives & Programmes
            </h2>
            <p className="text-sm text-[#57534E]">
              Manage KYDS programmes, toggle registration availability, and track participants.
            </p>
          </div>
          <button
            type="button"
            onClick={startNew}
            className="rounded-sm bg-[#1C1C1C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
          >
            + Add Initiative
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSave}
            className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-3">
              <h3 className="font-serif text-2xl font-medium">
                {editingId ? "Edit Initiative" : "New Initiative"}
              </h3>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="p-1 text-[#57534E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Status *
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="UPCOMING">UPCOMING</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Event Dates
                </label>
                <input
                  type="text"
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  placeholder="e.g. 18–20 April 2027"
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Venue
                </label>
                <input
                  type="text"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  placeholder="e.g. Srinagar Seminar Complex"
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                Summary *
              </label>
              <textarea
                rows={2}
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                Full Profile Content (Markdown) *
              </label>
              <textarea
                rows={6}
                required
                value={form.fullContent}
                onChange={(e) => setForm({ ...form, fullContent: e.target.value })}
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Format
                </label>
                <input
                  type="text"
                  value={form.format}
                  onChange={(e) => setForm({ ...form, format: e.target.value })}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Participation Details
                </label>
                <input
                  type="text"
                  value={form.participationDetails}
                  onChange={(e) =>
                    setForm({ ...form, participationDetails: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.registrationOpen}
                  onChange={(e) =>
                    setForm({ ...form, registrationOpen: e.target.checked })
                  }
                  className="accent-[#8B4230]"
                />
                Registration Open
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="accent-[#8B4230]"
                />
                Featured on Homepage
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-sm bg-[#1C1C1C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
            >
              {saving ? "Saving..." : "Save Initiative"}
            </button>
          </form>
        )}

        <div className="space-y-3">
          {initiatives.map((item) => (
            <div
              key={item.id}
              className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#8B4230]">{item.status}</span>
                  <span
                    className={`rounded-sm px-2 py-0.5 font-semibold ${
                      item.registrationOpen
                        ? "bg-[#2F4838]/10 text-[#2F4838]"
                        : "bg-[#E4DFD5] text-[#57534E]"
                    }`}
                  >
                    {item.registrationOpen ? "Registration Open" : "Registration Closed"}
                  </span>
                  <span className="text-[#57534E]">
                    • {item._count?.registrations ?? 0} registrants
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[#1C1C1C]">
                  {item.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleRegistration(item)}
                  className="rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
                >
                  {item.registrationOpen ? "Close Registration" : "Open Registration"}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event Registrations Table + CSV Export */}
      <div className="border-t border-[#E4DFD5] pt-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Event Registrations ({filteredRegs.length})
            </h3>
            <p className="text-xs text-[#57534E]">
              Filter by programme or export registrant records as CSV.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={filterInitId}
              onChange={(e) => setFilterInitId(e.target.value)}
              className="rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-xs"
            >
              <option value="ALL">All Programmes</option>
              {initiatives.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.title}
                </option>
              ))}
            </select>
            <a
              href={`/api/admin/registrations?format=csv${
                filterInitId !== "ALL" ? `&initiativeId=${filterInitId}` : ""
              }`}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#1C1C1C] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6] hover:bg-[#8B4230]"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </a>
          </div>
        </div>

        <div className="overflow-x-auto rounded-sm border border-[#E4DFD5] bg-[#FAF9F6]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E4DFD5] bg-[#F3F0E8] text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              <tr>
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Participant</th>
                <th className="px-4 py-3">Programme</th>
                <th className="px-4 py-3">Institution</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DFD5]">
              {filteredRegs.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-mono text-[#8B4230]">{r.referenceCode}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-[#1C1C1C]">{r.fullName}</div>
                    <div className="text-[#57534E]">{r.email}</div>
                  </td>
                  <td className="px-4 py-3 text-[#3D3A36]">{r.initiative.title}</td>
                  <td className="px-4 py-3 text-[#57534E]">{r.institution || "—"}</td>
                  <td className="px-4 py-3 text-[#57534E]">
                    {formatEditorialDate(r.createdAt)}
                  </td>
                </tr>
              ))}
              {filteredRegs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-[#57534E]">
                    No registrations recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
