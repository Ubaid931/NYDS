import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const submissions = await prisma.articleSubmission.findMany({
    orderBy: [{ createdAt: "desc" }],
  });
  return NextResponse.json({ submissions });
}
