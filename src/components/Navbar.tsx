"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { KydsEmblem } from "@/components/KydsMotif";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/journal", label: "Journal" },
  { href: "/team", label: "Our Team" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DFD5] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 text-[#1C1C1C] transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B4230] rounded"
          >
            <KydsEmblem className="w-8 h-8 text-[#8B4230]" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-semibold tracking-tight">
                KYDS
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#57534E] mt-1 hidden sm:block">
                Kashmir Youth Development Summit
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-[#8B4230]"
                      : "text-[#3D3A36] hover:text-[#1C1C1C]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#8B4230]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/journal/submit"
              className="hidden sm:inline-flex items-center rounded-sm border border-[#1C1C1C] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-[#FAF9F6]"
            >
              Submit Writing
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Close menu" : "Open navigation menu"}
              className="inline-flex lg:hidden items-center justify-center rounded-sm border border-[#E4DFD5] p-2 text-[#1C1C1C] hover:bg-[#F3F0E8]"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="lg:hidden border-t border-[#E4DFD5] bg-[#FAF9F6]">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-6xl px-5 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`px-3 py-2.5 text-base font-medium rounded-sm transition-colors ${
                    active
                      ? "bg-[#F3F0E8] text-[#8B4230]"
                      : "text-[#1C1C1C] hover:bg-[#F3F0E8]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E4DFD5] flex flex-col gap-2">
              <Link
                href="/journal/submit"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex justify-center items-center rounded-sm bg-[#1C1C1C] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6]"
              >
                Submit to KYDS Journal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
