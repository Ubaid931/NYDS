import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { prisma } from "@/lib/prisma";
import { newsletterSubscribeSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp, isHoneypotFilled } from "@/lib/security";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip, "newsletter", 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many subscription requests. Please wait a moment." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    if (isHoneypotFilled(body?.website)) {
      return NextResponse.json({ message: "Subscribed." }, { status: 201 });
    }

    const parsed = newsletterSubscribeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email or consent." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const token = crypto.randomBytes(24).toString("hex");

    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {
        consented: true,
        active: true,
      },
      create: {
        email,
        consented: true,
        active: true,
        unsubscribeToken: token,
      },
      select: {
        email: true,
        active: true,
        unsubscribeToken: true,
      },
    });

    return NextResponse.json(
      {
        message: "Subscribed to the KYDS Dispatch. You may unsubscribe at any time.",
        unsubscribePath: `/unsubscribe?token=${subscriber.unsubscribeToken}`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to complete subscription right now." },
      { status: 500 }
    );
  }
}
