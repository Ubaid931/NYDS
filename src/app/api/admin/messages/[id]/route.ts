import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const isRead = typeof body?.isRead === "boolean" ? body.isRead : true;

  const message = await prisma.contactMessage.update({
    where: { id },
    data: { isRead },
  });
  return NextResponse.json({ message });
}
