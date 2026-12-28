import type { Metadata } from "next";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import { getSiteContentMap, parseJsonSafe, type ContactDetailsData } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the KYDS Secretariat for general enquiries, media requests, editorial corrections, or institutional collaborations.",
};

export default async function ContactPage() {
  const contentMap = await getSiteContentMap();
  const block = contentMap.contact_details;
  const contact = parseJsonSafe<ContactDetailsData>(block?.metadataJson, {
    email: "contact@kyds.org",
    editorialEmail: "editorial@kyds.org",
    location: "Srinagar, Jammu & Kashmir",
    instagram: "https://instagram.com/kyds.kashmir",
    linkedin: "https://linkedin.com/company/kyds-kashmir",
  });

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-20">
      <div className="max-w-3xl space-y-4 mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
          Correspondence
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
          Contact Us
        </h1>
        <p className="text-lg leading-relaxed text-[#57534E]">
          {block?.body ||
            "For media enquiries, institutional partnerships, editorial corrections, or general correspondence, please write to our secretariat."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 rounded-sm border border-[#E4DFD5] bg-[#F3F0E8]/60 p-6 sm:p-8">
          <ContactForm />
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Official Channels
            </h2>
            <div className="space-y-3 text-sm text-[#3D3A36]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8B4230] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#57534E]">
                    Secretariat Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-medium text-[#1C1C1C] hover:text-[#8B4230] underline underline-offset-2"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8B4230] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#57534E]">
                    Journal Editorial Desk
                  </p>
                  <a
                    href={`mailto:${contact.editorialEmail}`}
                    className="font-medium text-[#1C1C1C] hover:text-[#8B4230] underline underline-offset-2"
                  >
                    {contact.editorialEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8B4230] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#57534E]">
                    Location
                  </p>
                  <p className="font-medium text-[#1C1C1C]">{contact.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-6 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
              Official Social Platforms
            </h2>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-4 py-2.5 font-medium text-[#1C1C1C] hover:border-[#8B4230]"
              >
                <span>Instagram (@kyds.kashmir)</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#57534E]" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-4 py-2.5 font-medium text-[#1C1C1C] hover:border-[#8B4230]"
              >
                <span>LinkedIn (KYDS)</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#57534E]" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
