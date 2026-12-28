"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consented, setConsented] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [unsubscribePath, setUnsubscribePath] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consented, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setUnsubscribePath(data.unsubscribePath || "");
      setEmail("");
      setConsented(false);
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div>
      {status === "success" ? (
        <div className="rounded-sm border border-[#2F4838]/30 bg-[#F3F0E8] p-4 text-sm text-[#1C1C1C]">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#2F4838] mt-0.5 shrink-0" />
            <div>
              <p className="font-medium">{message}</p>
              {unsubscribePath && (
                <p className="mt-1.5 text-xs text-[#57534E]">
                  Manage preferences anytime via{" "}
                  <Link href={unsubscribePath} className="underline text-[#8B4230]">
                    your unsubscribe link
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Honeypot */}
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
          <div className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#78716C] focus:border-[#8B4230] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-sm bg-[#1C1C1C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
          <label className="flex items-start gap-2.5 text-xs text-[#57534E] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consented}
              onChange={(e) => setConsented(e.target.checked)}
              required
              className="mt-0.5 h-3.5 w-3.5 accent-[#8B4230]"
            />
            <span>
              I consent to receive occasional KYDS Journal dispatches and programme updates. Unsubscribe anytime.
            </span>
          </label>
          {status === "error" && (
            <p role="alert" className="text-xs text-[#8B4230] font-medium">
              {message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
