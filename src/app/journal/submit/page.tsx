import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SubmissionForm } from "@/components/SubmissionForm";

export const metadata: Metadata = {
  title: "Submit to the KYDS Journal",
  description:
    "Submit essays, perspectives, creative writing, cultural commentary, or student research for review by the KYDS Journal editorial board.",
};

export default function JournalSubmitPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 lg:py-16">
      <Link
        href="/journal"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] hover:text-[#8B4230] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to KYDS Journal
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
              Editorial Desk
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
              Submit to the KYDS Journal
            </h1>
            <p className="text-base leading-relaxed text-[#57534E]">
              We welcome original essays, perspectives, poetry, short prose, cultural studies, and student research from Kashmir and its wider intellectual community.
            </p>
          </div>

          <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8]/60 p-6 sm:p-8">
            <SubmissionForm />
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Editorial Standards
            </h2>
            <ul className="space-y-3 text-sm text-[#3D3A36] leading-relaxed">
              <li>
                <strong className="font-semibold text-[#1C1C1C]">Private Review Queue:</strong>{" "}
                Submissions do not appear automatically on the website. Every piece is reviewed by an editor before acceptance.
              </li>
              <li>
                <strong className="font-semibold text-[#1C1C1C]">Evidence & Fairness:</strong>{" "}
                Sensitive topics must be treated respectfully, with clear separation between verified fact, opinion, and personal reflection.
              </li>
              <li>
                <strong className="font-semibold text-[#1C1C1C]">Zero Plagiarism:</strong>{" "}
                Contributors must attribute all sources, quotations, and media permissions accurately.
              </li>
              <li>
                <strong className="font-semibold text-[#1C1C1C]">Editorial Discretion:</strong>{" "}
                Submission does not guarantee publication. Editors may accept, request revisions, or decline manuscripts.
              </li>
            </ul>
          </div>

          <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-2 text-sm text-[#57534E]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B4230]">
              Typical Length
            </p>
            <p>
              Essays & Perspectives: 900–2,500 words. Research & Inquiry: 1,200–3,500 words. Poetry & Creative Writing: up to 2,000 words or 3 poems.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
