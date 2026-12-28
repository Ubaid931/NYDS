import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { applicationCreateSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp, isHoneypotFilled } from "@/lib/security";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip, "applications", 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    if (isHoneypotFilled(body?.website)) {
      return NextResponse.json({ message: "Application received." }, { status: 201 });
    }

    const parsed = applicationCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please verify your details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const created = await prisma.application.create({
      data: {
        type: d.type,
        fullName: d.fullName,
        email: d.email,
        phone: d.phone || null,
        organisation: d.organisation || null,
        message: d.message,
        status: "NEW",
      },
      select: { id: true, type: true, status: true, createdAt: true },
    });

    return NextResponse.json(
      {
        message: "Thank you. Your application has been logged with the KYDS Secretariat.",
        application: created,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit application at this time." },
      { status: 500 }
    );
  }
}
