"use client";

import { useState } from "react";
import { CheckCircle2, Eye, FileText, Upload, X } from "lucide-react";
import { ARTICLE_STATUSES, JOURNAL_CATEGORIES, formatEditorialDate } from "@/lib/constants";
import { EditorialProse } from "@/components/EditorialProse";

export interface AdminArticle {
  id: string;
  title: string;
  subtitle: string | null;
  slug: string;
  summary: string;
  content: string;
  category: string;
  authorName: string;
  authorBio: string | null;
  coverImage: string | null;
  imageCredit: string | null;
  status: string;
  publishedAt: string | null;
  scheduledAt: string | null;
  editorialNote: string | null;
  updatedAt: string;
}

const EMPTY_FORM = {
  title: "",
  subtitle: "",
  slug: "",
  summary: "",
  content: "",
  category: JOURNAL_CATEGORIES[0] as string,
  authorName: "",
  authorBio: "",
  coverImage: "",
  imageCredit: "",
  status: "DRAFT" as string,
  scheduledAt: "",
  editorialNote: "",
};

export function ArticlesTab({
  articles,
  onRefresh,
  notify,
}: {
  articles: AdminArticle[];
  onRefresh: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  function startNew() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setPreviewOpen(false);
    setShowForm(true);
  }

  function startEdit(a: AdminArticle) {
    setEditingId(a.id);
    setForm({
      title: a.title,
      subtitle: a.subtitle || "",
      slug: a.slug,
      summary: a.summary,
      content: a.content,
      category: a.category,
      authorName: a.authorName,
      authorBio: a.authorBio || "",
      coverImage: a.coverImage || "",
      imageCredit: a.imageCredit || "",
      status: a.status,
      scheduledAt: a.scheduledAt ? a.scheduledAt.slice(0, 16) : "",
      editorialNote: a.editorialNote || "",
    });
    setPreviewOpen(false);
    setShowForm(true);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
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
        notify(data.error || "Image upload failed.");
        return;
      }
      setForm((prev) => ({ ...prev, coverImage: data.url }));
      notify("Cover image uploaded.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/admin/articles/${editingId}` : "/api/admin/articles";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save article.");
        return;
      }
      notify(editingId ? "Article updated." : "Article created.");
      setShowForm(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function quickStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/articles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify(`Article marked as ${status}.`);
      await onRefresh();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Article removed.");
      await onRefresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            Journal CMS
          </h2>
          <p className="text-sm text-[#57534E]">
            Create, edit, preview, schedule, publish, and unpublish KYDS Journal pieces.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="rounded-sm bg-[#1C1C1C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
        >
          + New Article
        </button>
      </div>

      {showForm && (
        <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-3">
            <h3 className="font-serif text-2xl font-medium text-[#1C1C1C]">
              {editingId ? "Edit Article" : "New Journal Article"}
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewOpen((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                {previewOpen ? "Back to Editor" : "Live Preview"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="p-1.5 text-[#57534E] hover:text-[#1C1C1C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {previewOpen ? (
            <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 sm:p-8 space-y-5 max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8B4230]">
                {form.category}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1C1C]">
                {form.title || "Untitled Article"}
              </h2>
              {form.subtitle && (
                <p className="font-serif italic text-xl text-[#57534E]">
                  {form.subtitle}
                </p>
              )}
              <p className="text-xs text-[#57534E]">By {form.authorName || "Author"}</p>
              {form.coverImage && (
                <img
                  src={form.coverImage}
                  alt={form.title}
                  className="w-full max-h-80 object-cover border border-[#E4DFD5]"
                />
              )}
              <EditorialProse content={form.content || "No body content yet."} />
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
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
                    URL Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                  >
                    {JOURNAL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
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
                    {ARTICLE_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Scheduled At (If Scheduled)
                  </label>
                  <input
                    type="datetime-local"
                    value={form.scheduledAt}
                    onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Author Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.authorName}
                    onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Author Bio
                </label>
                <input
                  type="text"
                  value={form.authorBio}
                  onChange={(e) => setForm({ ...form, authorBio: e.target.value })}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]">
                      Cover Image URL
                    </label>
                    <label className="inline-flex items-center gap-1 text-xs font-medium text-[#8B4230] cursor-pointer hover:underline">
                      <Upload className="w-3 h-3" />
                      {uploading ? "Uploading..." : "Upload Image"}
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                    placeholder="/images/hero-kashmir-archive.jpg"
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Image Credit
                  </label>
                  <input
                    type="text"
                    value={form.imageCredit}
                    onChange={(e) => setForm({ ...form, imageCredit: e.target.value })}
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
                  Article Body (Markdown) *
                </label>
                <textarea
                  rows={8}
                  required
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Editorial Note
                </label>
                <input
                  type="text"
                  value={form.editorialNote}
                  onChange={(e) => setForm({ ...form, editorialNote: e.target.value })}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-sm bg-[#1C1C1C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
                >
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Create Article"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-sm border border-[#E4DFD5] px-4 py-2.5 text-xs font-medium text-[#57534E] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Articles Table */}
      <div className="space-y-3">
        {articles.map((a) => (
          <div
            key={a.id}
            className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
                <span
                  className={`rounded-sm px-2 py-0.5 font-semibold ${
                    a.status === "PUBLISHED"
                      ? "bg-[#2F4838]/10 text-[#2F4838]"
                      : a.status === "SCHEDULED"
                        ? "bg-[#8B4230]/10 text-[#8B4230]"
                        : "bg-[#E4DFD5] text-[#57534E]"
                  }`}
                >
                  {a.status}
                </span>
                <span className="text-[#8B4230] font-semibold">{a.category}</span>
                <span className="text-[#57534E]">• {a.authorName}</span>
                <span className="text-[#57534E]">
                  • {formatEditorialDate(a.publishedAt || a.updatedAt)}
                </span>
              </div>
              <h3 className="font-serif text-xl font-medium text-[#1C1C1C]">
                {a.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {a.status !== "PUBLISHED" ? (
                <button
                  type="button"
                  onClick={() => quickStatus(a.id, "PUBLISHED")}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#2F4838] px-3 py-1.5 text-xs font-medium text-[#2F4838] hover:bg-[#2F4838] hover:text-[#FAF9F6] cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Publish
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => quickStatus(a.id, "UNPUBLISHED")}
                  className="rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#1C1C1C] cursor-pointer"
                >
                  Unpublish
                </button>
              )}
              <button
                type="button"
                onClick={() => startEdit(a)}
                className="inline-flex items-center gap-1 rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(a.id)}
                className="rounded-sm border border-[#E4DFD5] px-3 py-1.5 text-xs font-medium text-[#8B4230] hover:bg-[#8B4230] hover:text-[#FAF9F6] cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
