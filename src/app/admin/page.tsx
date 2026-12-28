import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { publicArticleWhere } from "@/lib/data";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/admin/login");
  }

  const [
    publishedArticles,
    articles,
    submissions,
    initiatives,
    registrations,
    team,
    applications,
    messages,
    contents,
    subscribers,
  ] = await Promise.all([
    prisma.article.count({ where: publicArticleWhere() }),
    prisma.article.findMany({ orderBy: [{ updatedAt: "desc" }] }),
    prisma.articleSubmission.findMany({ orderBy: [{ createdAt: "desc" }] }),
    prisma.initiative.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
      include: { _count: { select: { registrations: true } } },
    }),
    prisma.eventRegistration.findMany({
      include: { initiative: { select: { title: true, slug: true } } },
      orderBy: [{ createdAt: "desc" }],
    }),
    prisma.teamMember.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    }),
    prisma.application.findMany({ orderBy: [{ createdAt: "desc" }] }),
    prisma.contactMessage.findMany({ orderBy: [{ createdAt: "desc" }] }),
    prisma.siteContent.findMany({ orderBy: [{ key: "asc" }] }),
    prisma.newsletterSubscriber.findMany({
      orderBy: [{ createdAt: "desc" }],
      select: {
        id: true,
        email: true,
        consented: true,
        active: true,
        createdAt: true,
      },
    }),
  ]);

  const overview = {
    publishedArticles,
    totalArticles: articles.length,
    pendingSubmissions: submissions.filter((s) =>
      ["PENDING", "UNDER_REVIEW"].includes(s.status)
    ).length,
    newApplications: applications.filter((a) => a.status === "NEW").length,
    eventRegistrations: registrations.length,
    unreadMessages: messages.filter((m) => !m.isRead).length,
    activeSubscribers: subscribers.filter((s) => s.active).length,
    initiativesCount: initiatives.length,
    teamCount: team.length,
  };

  return (
    <AdminDashboard
      user={user}
      initialOverview={overview}
      initialArticles={JSON.parse(JSON.stringify(articles))}
      initialSubmissions={JSON.parse(JSON.stringify(submissions))}
      initialInitiatives={JSON.parse(JSON.stringify(initiatives))}
      initialRegistrations={JSON.parse(JSON.stringify(registrations))}
      initialTeam={JSON.parse(JSON.stringify(team))}
      initialApplications={JSON.parse(JSON.stringify(applications))}
      initialMessages={JSON.parse(JSON.stringify(messages))}
      initialContents={JSON.parse(JSON.stringify(contents))}
      initialSubscribers={JSON.parse(JSON.stringify(subscribers))}
    />
  );
}
