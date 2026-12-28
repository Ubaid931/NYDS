import type { Metadata } from "next";
import Link from "next/link";
import { getTeamMembers } from "@/lib/data";
import { TEAM_DEPARTMENTS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the founders, editors, creative leads, and outreach coordinators stewarding KYDS.",
};

function initialsFor(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export default async function TeamPage() {
  const members = await getTeamMembers();

  const grouped = TEAM_DEPARTMENTS.map((dept) => ({
    department: dept,
    members: members.filter((m) => m.department === dept),
  })).filter((g) => g.members.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-20">
      <div className="max-w-3xl space-y-4 mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
          People & Stewardship
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
          Our Team
        </h1>
        <p className="text-lg leading-relaxed text-[#57534E]">
          KYDS is guided by students, editors, researchers, and organisers committed to building a lasting intellectual home in Kashmir.
        </p>
      </div>

      <div className="space-y-16">
        {grouped.map((group) => (
          <section key={group.department} className="space-y-6">
            <div className="border-b border-[#E4DFD5] pb-3 flex items-baseline justify-between">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1C1C]">
                {group.department}
              </h2>
              <span className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
                {group.members.length} {group.members.length === 1 ? "Member" : "Members"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.members.map((member) => (
                <article
                  key={member.id}
                  className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-4"
                >
                  <div className="flex items-center gap-4">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="h-14 w-14 rounded-sm object-cover border border-[#E4DFD5]"
                      />
                    ) : (
                      <div className="h-14 w-14 rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] flex items-center justify-center font-serif text-lg font-semibold text-[#8B4230]">
                        {initialsFor(member.name)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#8B4230]">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {member.bio}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-medium text-[#1C1C1C]">
            Interested in joining an editorial or organising desk?
          </h2>
          <p className="text-sm text-[#57534E]">
            KYDS welcomes student volunteers, editors, and campus liaisons across Kashmir.
          </p>
        </div>
        <Link
          href="/get-involved"
          className="inline-flex justify-center rounded-sm bg-[#1C1C1C] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] shrink-0"
        >
          Apply to Volunteer
        </Link>
      </div>
    </div>
  );
}
