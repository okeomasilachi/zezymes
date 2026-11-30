import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const data = await req.json();
  if (!data.email || !String(data.email).includes("@")) {
    return NextResponse.json(
      { error: "Valid email address is required." },
      { status: 400 },
    );
  }

  const subscriber = await prisma.newsletterSubscriber.upsert({
    where: { email: String(data.email).trim().toLowerCase() },
    update: { isActive: true },
    create: { email: String(data.email).trim().toLowerCase() },
  });

  return NextResponse.json({ success: true, subscriber }, { status: 201 });
}
