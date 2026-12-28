import type { Metadata } from "next";
import { getInitiatives } from "@/lib/data";
import { InvolvementHub } from "@/components/InvolvementHub";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Join KYDS as a member, volunteer, journal contributor, event delegate, or institutional partner.",
};

export default async function GetInvolvedPage() {
  const initiatives = await getInitiatives();
  const openInitiatives = initiatives
    .filter((i) => i.registrationOpen)
    .map((i) => ({
      id: i.id,
      title: i.title,
      eventDate: i.eventDate,
      venue: i.venue,
    }));

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-20">
      <div className="max-w-3xl space-y-4 mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
          Participation & Membership
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
          Get Involved with KYDS
        </h1>
        <p className="text-lg leading-relaxed text-[#57534E]">
          Whether you are a university student seeking deliberative training, a writer preparing a manuscript, or an institution proposing a joint dialogue, choose a pathway below.
        </p>
      </div>

      <InvolvementHub openInitiatives={openInitiatives} />
    </div>
  );
}
