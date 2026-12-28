"use client";

import { useState } from "react";
import { CheckCircle2, Upload } from "lucide-react";
import { JOURNAL_CATEGORIES } from "@/lib/constants";

export function SubmissionForm() {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [authorBio, setAuthorBio] = useState("");
  const [category, setCategory] = useState<string>(JOURNAL_CATEGORIES[0]);
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [uploadingFile, setUploadingFile] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState<{ referenceCode: string; message: string } | null>(
    null
  );

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingFile(true);
    setErrorMsg("");

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "manuscript");

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "File upload failed.");
        return;
      }

      setAttachmentUrl(data.url);
      setAttachmentName(data.originalName || file.name);
      if (data.extractedText && !content.trim()) {
        setContent(data.extractedText);
      }
    } catch {
      setErrorMsg("Unable to upload file right now.");
    } finally {
      setUploadingFile(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/journal/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          subtitle,
          authorName,
          authorEmail,
          authorBio,
          category,
          summary,
          content,
          attachmentUrl,
          consentAccepted,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Submission failed. Please verify your entries.");
        return;
      }

      setStatus("success");
      setResult({
        referenceCode: data.submission.referenceCode,
        message: data.message,
      });
      setTitle("");
      setSubtitle("");
      setAuthorName("");
      setAuthorEmail("");
      setAuthorBio("");
      setSummary("");
      setContent("");
      setAttachmentUrl("");
      setAttachmentName("");
      setConsentAccepted(false);
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  if (status === "success" && result) {
    return (
      <div className="rounded-sm border border-[#2F4838]/35 bg-[#F3F0E8] p-7 sm:p-9 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#2F4838] mt-0.5 shrink-0" />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
              Entered Private Editorial Queue
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
              Manuscript Received
            </h2>
            <p className="text-sm leading-relaxed text-[#3D3A36]">
              {result.message}
            </p>
            <div className="inline-block rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-4 py-2.5 mt-2">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
                Submission Reference
              </span>
              <span className="font-mono text-base font-semibold text-[#1C1C1C]">
                {result.referenceCode}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setResult(null);
          }}
          className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B4230] underline underline-offset-4 cursor-pointer"
        >
          Submit another manuscript
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="sub-author-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Author Full Name *
          </label>
          <input
            id="sub-author-name"
            type="text"
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="sub-author-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="sub-author-email"
            type="email"
            required
            value={authorEmail}
            onChange={(e) => setAuthorEmail(e.target.value)}
            placeholder="you@example.org"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="sub-author-bio"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
        >
          Short Author Bio (Optional)
        </label>
        <input
          id="sub-author-bio"
          type="text"
          value={authorBio}
          onChange={(e) => setAuthorBio(e.target.value)}
          placeholder="e.g., Undergraduate student of Literature in Srinagar..."
          className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="sub-title"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Manuscript Title *
          </label>
          <input
            id="sub-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Proposed title of your essay or creative piece"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="sub-category"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Journal Section *
          </label>
          <select
            id="sub-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          >
            {JOURNAL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="sub-subtitle"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
        >
          Subtitle (Optional)
        </label>
        <input
          id="sub-subtitle"
          type="text"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Optional deck or sub-headline"
          className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="sub-summary"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
        >
          Abstract / Short Summary *
        </label>
        <textarea
          id="sub-summary"
          rows={3}
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="2–3 sentences summarising your central argument or literary work..."
          className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
        />
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <label
            htmlFor="sub-content"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]"
          >
            Full Article Text (Markdown supported) *
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B4230] hover:underline cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>
              {uploadingFile
                ? "Uploading..."
                : attachmentName
                  ? `Attached: ${attachmentName}`
                  : "Upload .md, .txt, .docx, or .pdf"}
            </span>
            <input
              type="file"
              accept=".md,.txt,.pdf,.doc,.docx"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
        <textarea
          id="sub-content"
          rows={10}
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write or paste your manuscript here. You may use ## for section headings and > for blockquotes."
          className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-sans text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-3 rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-4 text-xs text-[#3D3A36] cursor-pointer">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 accent-[#8B4230]"
        />
        <span className="leading-relaxed">
          I confirm that this work is original, properly cites all sources and quotations, and that I hold the right to submit it. I understand that all submissions enter a private editorial review queue and that submission does not guarantee publication.
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-[#8B4230]">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || uploadingFile}
        className="inline-flex items-center justify-center rounded-sm bg-[#1C1C1C] px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? "Submitting Manuscript..." : "Submit for Editorial Review"}
      </button>
    </form>
  );
}
