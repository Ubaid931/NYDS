import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { publicArticleWhere } from "@/lib/data";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [
    publishedArticles,
    totalArticles,
    pendingSubmissions,
    newApplications,
    eventRegistrations,
    unreadMessages,
    activeSubscribers,
    initiativesCount,
    teamCount,
  ] = await Promise.all([
    prisma.article.count({ where: publicArticleWhere() }),
    prisma.article.count(),
    prisma.articleSubmission.count({
      where: { status: { in: ["PENDING", "UNDER_REVIEW"] } },
    }),
    prisma.application.count({ where: { status: "NEW" } }),
    prisma.eventRegistration.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.newsletterSubscriber.count({ where: { active: true } }),
    prisma.initiative.count(),
    prisma.teamMember.count(),
  ]);

  return NextResponse.json({
    counts: {
      publishedArticles,
      totalArticles,
      pendingSubmissions,
      newApplications,
      eventRegistrations,
      unreadMessages,
      activeSubscribers,
      initiativesCount,
      teamCount,
    },
  });
}
