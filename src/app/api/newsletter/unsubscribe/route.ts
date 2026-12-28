import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const token = typeof body?.token === "string" ? body.token.trim() : "";
    if (!token) {
      return NextResponse.json({ error: "Missing unsubscribe token." }, { status: 400 });
    }

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { unsubscribeToken: token },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Subscription link not found or invalid." },
        { status: 404 }
      );
    }

    await prisma.newsletterSubscriber.update({
      where: { id: existing.id },
      data: { active: false },
    });

    return NextResponse.json({
      message: `${existing.email} has been unsubscribed from KYDS communications.`,
      email: existing.email,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process unsubscribe request." },
      { status: 500 }
    );
  }
}
