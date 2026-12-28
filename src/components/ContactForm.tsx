"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState<"GENERAL" | "MEDIA" | "COLLABORATION">(
    "GENERAL"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          enquiryType,
          subject,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message.");
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-[#2F4838]/30 bg-[#F3F0E8] p-7 space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#2F4838] mt-0.5 shrink-0" />
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Message Received
            </h3>
            <p className="text-sm text-[#3D3A36] mt-1">{feedback}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B4230] underline underline-offset-4 cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.org"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="contact-type"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Enquiry Route *
          </label>
          <select
            id="contact-type"
            value={enquiryType}
            onChange={(e) =>
              setEnquiryType(e.target.value as "GENERAL" | "MEDIA" | "COLLABORATION")
            }
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          >
            <option value="GENERAL">General Enquiry</option>
            <option value="MEDIA">Media & Press</option>
            <option value="COLLABORATION">Collaboration</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief subject line"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-[#8B4230]">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-sm bg-[#1C1C1C] px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
