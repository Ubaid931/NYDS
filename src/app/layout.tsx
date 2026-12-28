import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KYDS — Kashmir Youth Development Summit",
    template: "%s | KYDS",
  },
  description:
    "Kashmir Youth Development Summit (KYDS) is a youth-led, non-profit intellectual organisation cultivating critical thinking, leadership, diplomacy, and literary expression among Kashmiri youth.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    siteName: "KYDS — Kashmir Youth Development Summit",
    title: "KYDS — Kashmir Youth Development Summit",
    description:
      "A youth-led intellectual institution rooted in Kashmir for critical inquiry, diplomacy, initiatives, and the KYDS Journal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1C1C] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
