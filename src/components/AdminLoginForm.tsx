"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { KydsEmblem } from "@/components/KydsMotif";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-8 sm:p-10 space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center">
          <KydsEmblem className="w-10 h-10 text-[#8B4230]" />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
          KYDS Editorial & Admin Portal
        </p>
        <h1 className="font-serif text-3xl font-medium text-[#1C1C1C]">
          Secretariat Sign In
        </h1>
        <p className="text-xs text-[#57534E]">
          Protected access for authorised KYDS editors and programme administrators.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Email Address
          </label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="editor@kyds.org"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-[#8B4230]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-sm bg-[#1C1C1C] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
        >
          {loading ? "Signing In..." : "Sign In to Dashboard"}
        </button>
      </form>

      <div className="pt-4 border-t border-[#E4DFD5] text-center">
        <Link
          href="/"
          className="text-xs font-medium text-[#57534E] hover:text-[#1C1C1C] underline underline-offset-4"
        >
          Return to Public Website
        </Link>
      </div>
    </div>
  );
}
