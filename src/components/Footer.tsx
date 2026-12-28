import Link from "next/link";
import { KydsEmblem } from "@/components/KydsMotif";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getSiteContentMap, parseJsonSafe, type ContactDetailsData } from "@/lib/data";

export async function Footer() {
  let contact: ContactDetailsData = {
    email: "contact@kyds.org",
    editorialEmail: "editorial@kyds.org",
    location: "Srinagar, Jammu & Kashmir",
    instagram: "https://instagram.com/kyds.kashmir",
    linkedin: "https://linkedin.com/company/kyds-kashmir",
  };

  try {
    const contentMap = await getSiteContentMap();
    if (contentMap.contact_details?.metadataJson) {
      contact = parseJsonSafe<ContactDetailsData>(
        contentMap.contact_details.metadataJson,
        contact
      );
    }
  } catch {
    // Fallback to defaults if DB unavailable during build
  }

  return (
    <footer className="border-t border-[#E4DFD5] bg-[#F3F0E8] text-[#1C1C1C]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <KydsEmblem className="w-7 h-7 text-[#8B4230]" />
              <span className="font-serif text-xl font-semibold tracking-tight">
                KYDS
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#57534E] max-w-sm">
              Kashmir Youth Development Summit — a youth-led, non-profit intellectual institution dedicated to critical inquiry, leadership, diplomacy, and literary expression.
            </p>
            <div className="text-xs text-[#57534E] space-y-1">
              <p>{contact.location}</p>
              <p>
                Secretariat:{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[#1C1C1C] underline underline-offset-2 hover:text-[#8B4230]"
                >
                  {contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-3">
                Organisation
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="hover:text-[#8B4230] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/initiatives" className="hover:text-[#8B4230] transition-colors">
                    Initiatives
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-[#8B4230] transition-colors">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/get-involved" className="hover:text-[#8B4230] transition-colors">
                    Get Involved
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#8B4230] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E] mb-3">
                KYDS Journal
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/journal" className="hover:text-[#8B4230] transition-colors">
                    All Publications
                  </Link>
                </li>
                <li>
                  <Link href="/journal/submit" className="hover:text-[#8B4230] transition-colors">
                    Submit Writing
                  </Link>
                </li>
                <li>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8B4230] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8B4230] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="text-[#57534E] hover:text-[#8B4230] transition-colors">
                    Editorial Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E]">
              The KYDS Dispatch
            </h3>
            <p className="text-sm text-[#57534E]">
              Receive new essays from the KYDS Journal, Zirak Matsar readings, and summit announcements.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E4DFD5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E]">
          <p>© {new Date().getFullYear()} Kashmir Youth Development Summit (KYDS). Non-profit youth initiative.</p>
          <div className="flex items-center gap-5">
            <Link href="/journal/submit" className="hover:text-[#1C1C1C]">
              Editorial Standards
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#1C1C1C]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
