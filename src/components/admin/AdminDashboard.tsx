"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  FileEdit,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Sliders,
  Users,
  X,
} from "lucide-react";
import { KydsEmblem } from "@/components/KydsMotif";
import { ArticlesTab, type AdminArticle } from "@/components/admin/ArticlesTab";
import { SubmissionsTab, type AdminSubmission } from "@/components/admin/SubmissionsTab";
import {
  InitiativesTab,
  type AdminInitiative,
  type AdminRegistration,
} from "@/components/admin/InitiativesTab";
import { TeamTab, type AdminTeamMember } from "@/components/admin/TeamTab";
import {
  InboxTab,
  type AdminApplication,
  type AdminContactMessage,
} from "@/components/admin/InboxTab";
import {
  ContentTab,
  type AdminSiteContent,
  type AdminSubscriber,
} from "@/components/admin/ContentTab";

type SectionId =
  | "OVERVIEW"
  | "SUBMISSIONS"
  | "ARTICLES"
  | "INITIATIVES"
  | "TEAM"
  | "INBOX"
  | "CONTENT";

export interface OverviewCounts {
  publishedArticles: number;
  totalArticles: number;
  pendingSubmissions: number;
  newApplications: number;
  eventRegistrations: number;
  unreadMessages: number;
  activeSubscribers: number;
  initiativesCount: number;
  teamCount: number;
}

export function AdminDashboard({
  user,
  initialOverview,
  initialArticles,
  initialSubmissions,
  initialInitiatives,
  initialRegistrations,
  initialTeam,
  initialApplications,
  initialMessages,
  initialContents,
  initialSubscribers,
}: {
  user: { name: string; email: string; role: string };
  initialOverview: OverviewCounts;
  initialArticles: AdminArticle[];
  initialSubmissions: AdminSubmission[];
  initialInitiatives: AdminInitiative[];
  initialRegistrations: AdminRegistration[];
  initialTeam: AdminTeamMember[];
  initialApplications: AdminApplication[];
  initialMessages: AdminContactMessage[];
  initialContents: AdminSiteContent[];
  initialSubscribers: AdminSubscriber[];
}) {
  const router = useRouter();
  const [section, setSection] = useState<SectionId>("OVERVIEW");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const [overview, setOverview] = useState(initialOverview);
  const [articles, setArticles] = useState(initialArticles);
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [initiatives, setInitiatives] = useState(initialInitiatives);
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [team, setTeam] = useState(initialTeam);
  const [applications, setApplications] = useState(initialApplications);
  const [messages, setMessages] = useState(initialMessages);
  const [contents, setContents] = useState(initialContents);
  const [subscribers, setSubscribers] = useState(initialSubscribers);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }, []);

  const refreshAll = useCallback(async () => {
    const [
      ovRes,
      artRes,
      subRes,
      initRes,
      regRes,
      teamRes,
      appRes,
      msgRes,
      cntRes,
      subsRes,
    ] = await Promise.all([
      fetch("/api/admin/overview"),
      fetch("/api/admin/articles"),
      fetch("/api/admin/submissions"),
      fetch("/api/admin/initiatives"),
      fetch("/api/admin/registrations"),
      fetch("/api/admin/team"),
      fetch("/api/admin/applications"),
      fetch("/api/admin/messages"),
      fetch("/api/admin/content"),
      fetch("/api/admin/subscribers"),
    ]);

    if (ovRes.ok) setOverview((await ovRes.json()).counts);
    if (artRes.ok) setArticles((await artRes.json()).articles);
    if (subRes.ok) setSubmissions((await subRes.json()).submissions);
    if (initRes.ok) setInitiatives((await initRes.json()).initiatives);
    if (regRes.ok) setRegistrations((await regRes.json()).registrations);
    if (teamRes.ok) setTeam((await teamRes.json()).members);
    if (appRes.ok) setApplications((await appRes.json()).applications);
    if (msgRes.ok) setMessages((await msgRes.json()).messages);
    if (cntRes.ok) setContents((await cntRes.json()).contents);
    if (subsRes.ok) setSubscribers((await subsRes.json()).subscribers);
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const navItems: { id: SectionId; label: string; icon: React.ReactNode; badge?: number }[] =
    [
      {
        id: "OVERVIEW",
        label: "Overview",
        icon: <LayoutDashboard className="w-4 h-4" />,
      },
      {
        id: "SUBMISSIONS",
        label: "Editorial Queue",
        icon: <FileEdit className="w-4 h-4" />,
        badge: overview.pendingSubmissions,
      },
      {
        id: "ARTICLES",
        label: "Journal CMS",
        icon: <BookOpen className="w-4 h-4" />,
      },
      {
        id: "INITIATIVES",
        label: "Initiatives & Events",
        icon: <Calendar className="w-4 h-4" />,
      },
      {
        id: "TEAM",
        label: "Team Manager",
        icon: <Users className="w-4 h-4" />,
      },
      {
        id: "INBOX",
        label: "Applications & Inbox",
        icon: <Inbox className="w-4 h-4" />,
        badge: overview.newApplications + overview.unreadMessages,
      },
      {
        id: "CONTENT",
        label: "Site & Newsletter",
        icon: <Sliders className="w-4 h-4" />,
      },
    ];

  return (
    <div className="min-h-screen bg-[#F3F0E8] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-[#E4DFD5] bg-[#FAF9F6] flex flex-col justify-between transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-2.5">
              <KydsEmblem className="w-7 h-7 text-[#8B4230]" />
              <div>
                <div className="font-serif text-lg font-semibold leading-none">
                  KYDS CMS
                </div>
                <div className="text-[10px] uppercase tracking-[0.15em] text-[#57534E] mt-1">
                  Editorial Desk
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-[#57534E]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between rounded-sm px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1C1C1C] text-[#FAF9F6]"
                      : "text-[#3D3A36] hover:bg-[#F3F0E8]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`rounded-sm px-1.5 py-0.5 text-[10px] font-semibold ${
                        active
                          ? "bg-[#8B4230] text-[#FAF9F6]"
                          : "bg-[#8B4230]/15 text-[#8B4230]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-[#E4DFD5] space-y-3 text-xs">
          <div>
            <div className="font-medium text-[#1C1C1C]">{user.name}</div>
            <div className="text-[#57534E] truncate">{user.email}</div>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-sm border border-[#E4DFD5] px-3 py-2 text-center font-medium text-[#1C1C1C] hover:border-[#8B4230]"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#E4DFD5] px-3 py-2 font-medium text-[#8B4230] hover:bg-[#8B4230] hover:text-[#FAF9F6] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden border-b border-[#E4DFD5] bg-[#FAF9F6] px-5 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <Menu className="w-4 h-4" />
            KYDS Admin Menu
          </button>
          <span className="text-xs text-[#57534E]">{user.email}</span>
        </header>

        <div className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
          {toast && (
            <div
              role="status"
              className="mb-6 rounded-sm border border-[#2F4838]/35 bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#2F4838]"
            >
              {toast}
            </div>
          )}

          {section === "OVERVIEW" && (
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230]">
                  Secretariat Overview
                </p>
                <h1 className="font-serif text-4xl font-medium text-[#1C1C1C] mt-1">
                  KYDS Control Desk
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  {
                    label: "Published Articles",
                    value: overview.publishedArticles,
                    sub: `${overview.totalArticles} total in CMS`,
                    action: () => setSection("ARTICLES"),
                  },
                  {
                    label: "Pending Submissions",
                    value: overview.pendingSubmissions,
                    sub: "Awaiting editorial decision",
                    action: () => setSection("SUBMISSIONS"),
                  },
                  {
                    label: "New Applications",
                    value: overview.newApplications,
                    sub: "Membership, volunteer & partner",
                    action: () => setSection("INBOX"),
                  },
                  {
                    label: "Event Registrations",
                    value: overview.eventRegistrations,
                    sub: `Across ${overview.initiativesCount} initiatives`,
                    action: () => setSection("INITIATIVES"),
                  },
                  {
                    label: "Unread Messages",
                    value: overview.unreadMessages,
                    sub: "Contact & media enquiries",
                    action: () => setSection("INBOX"),
                  },
                  {
                    label: "Active Subscribers",
                    value: overview.activeSubscribers,
                    sub: `${overview.teamCount} team profiles listed`,
                    action: () => setSection("CONTENT"),
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={card.action}
                    className="text-left rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-2 hover:border-[#8B4230] transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                      {card.label}
                    </p>
                    <p className="font-serif text-4xl font-medium text-[#1C1C1C]">
                      {card.value}
                    </p>
                    <p className="text-xs text-[#8B4230]">{card.sub}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {section === "SUBMISSIONS" && (
            <SubmissionsTab
              submissions={submissions}
              onRefresh={refreshAll}
              notify={notify}
            />
          )}

          {section === "ARTICLES" && (
            <ArticlesTab
              articles={articles}
              onRefresh={refreshAll}
              notify={notify}
            />
          )}

          {section === "INITIATIVES" && (
            <InitiativesTab
              initiatives={initiatives}
              registrations={registrations}
              onRefresh={refreshAll}
              notify={notify}
            />
          )}

          {section === "TEAM" && (
            <TeamTab members={team} onRefresh={refreshAll} notify={notify} />
          )}

          {section === "INBOX" && (
            <InboxTab
              applications={applications}
              messages={messages}
              onRefresh={refreshAll}
              notify={notify}
            />
          )}

          {section === "CONTENT" && (
            <ContentTab
              contents={contents}
              subscribers={subscribers}
              onRefresh={refreshAll}
              notify={notify}
            />
          )}
        </div>
      </div>
    </div>
  );
}
