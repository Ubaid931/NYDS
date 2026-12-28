import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { getInitiativeBySlug } from "@/lib/data";
import { EditorialProse } from "@/components/EditorialProse";
import { EventRegistrationForm } from "@/components/EventRegistrationForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) return { title: "Initiative Not Found" };
  return {
    title: initiative.title,
    description: initiative.summary,
  };
}

export default async function InitiativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) notFound();

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-12 lg:py-16">
      <Link
        href="/initiatives"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] hover:text-[#8B4230] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        All Initiatives
      </Link>

      <header className="space-y-4 mb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em]">
          <span className="font-semibold text-[#8B4230]">{initiative.status}</span>
          {initiative.registrationOpen && (
            <span className="rounded-sm bg-[#2F4838]/10 px-2.5 py-0.5 font-semibold text-[#2F4838]">
              Registration Open
            </span>
          )}
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
          {initiative.title}
        </h1>
        <p className="text-lg leading-relaxed text-[#57534E]">
          {initiative.summary}
        </p>

        <div className="flex flex-wrap gap-6 pt-2 text-sm text-[#57534E]">
          {initiative.eventDate && (
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#8B4230]" />
              {initiative.eventDate}
            </span>
          )}
          {initiative.venue && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8B4230]" />
              {initiative.venue}
            </span>
          )}
        </div>
      </header>

      {initiative.coverImage && (
        <div className="mb-10 border border-[#E4DFD5] bg-[#F3F0E8] p-2">
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={initiative.coverImage}
              alt={initiative.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <EditorialProse content={initiative.fullContent} />
        </div>

        <aside className="lg:col-span-4 space-y-6">
          {initiative.format && (
            <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-5 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8B4230]">
                Format & Structure
              </h2>
              <p className="text-sm leading-relaxed text-[#3D3A36]">
                {initiative.format}
              </p>
            </div>
          )}

          {initiative.participationDetails && (
            <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#2F4838]">
                Participation & Eligibility
              </h2>
              <p className="text-sm leading-relaxed text-[#3D3A36]">
                {initiative.participationDetails}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Embedded Event Registration */}
      <section
        id="register"
        className="mt-16 pt-12 border-t border-[#E4DFD5]"
      >
        <div className="max-w-2xl space-y-3 mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230]">
            Programme Registration
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            {initiative.registrationOpen
              ? `Register for ${initiative.title}`
              : "Registration Currently Closed"}
          </h2>
          <p className="text-sm text-[#57534E]">
            {initiative.registrationOpen
              ? "Complete the form below to submit your registration. You will receive an immediate confirmation reference code."
              : "Registrations for this edition are currently closed. Subscribe to the KYDS Dispatch or check Get Involved for upcoming announcements."}
          </p>
        </div>

        {initiative.registrationOpen && (
          <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8]/70 p-6 sm:p-8 max-w-3xl">
            <EventRegistrationForm
              initiative={{
                id: initiative.id,
                title: initiative.title,
                eventDate: initiative.eventDate,
                venue: initiative.venue,
              }}
            />
          </div>
        )}
      </section>
    </div>
  );
}
