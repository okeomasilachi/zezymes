import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, getClientIp } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const data = await req.json();
  const consent = await prisma.cookieConsent.create({
    data: {
      necessary: data.necessary ?? true,
      analytics: data.analytics ?? false,
      marketing: data.marketing ?? false,
      functional: data.functional ?? false,
      version: data.version || "1.0",
      ipHash: getClientIp(req) || "127.0.0.1",
    },
  });

  return NextResponse.json({ success: true, consent }, { status: 201 });
}
