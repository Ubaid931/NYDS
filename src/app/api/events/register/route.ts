import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { eventRegistrationSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp, isHoneypotFilled } from "@/lib/security";
import { generateReferenceCode } from "@/lib/constants";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip, "event-register", 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please try again shortly." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    if (isHoneypotFilled(body?.website)) {
      return NextResponse.json({ referenceCode: "KYDS-CONFIRMED" }, { status: 201 });
    }

    const parsed = eventRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const initiative = await prisma.initiative.findUnique({
      where: { id: d.initiativeId },
    });

    if (!initiative) {
      return NextResponse.json(
        { error: "Selected initiative could not be found." },
        { status: 404 }
      );
    }

    if (!initiative.registrationOpen) {
      return NextResponse.json(
        { error: "Registration for this programme is currently closed." },
        { status: 400 }
      );
    }

    let referenceCode = generateReferenceCode("KYDS");
    const existing = await prisma.eventRegistration.findUnique({
      where: { referenceCode },
    });
    if (existing) {
      referenceCode = `${referenceCode}-${Math.floor(10 + Math.random() * 89)}`;
    }

    const registration = await prisma.eventRegistration.create({
      data: {
        referenceCode,
        initiativeId: initiative.id,
        fullName: d.fullName,
        email: d.email,
        phone: d.phone || null,
        institution: d.institution || null,
        notes: d.notes || null,
        status: "CONFIRMED",
      },
      select: {
        id: true,
        referenceCode: true,
        status: true,
        fullName: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message: `Registration confirmed for ${initiative.title}. Please keep reference code ${registration.referenceCode}.`,
        registration,
        initiativeTitle: initiative.title,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to complete registration right now." },
      { status: 500 }
    );
  }
}
