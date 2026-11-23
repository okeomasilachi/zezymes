import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const consent = await prisma.cookieConsent.create({
      data: {
        necessary: data.necessary ?? true,
        analytics: data.analytics ?? false,
        marketing: data.marketing ?? false,
        functional: data.functional ?? false,
        version: data.version || "1.0",
        ipHash: req.headers.get("x-forwarded-for") || "127.0.0.1",
      },
    });
    return NextResponse.json({ success: true, consent }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to record cookie consent" }, { status: 500 });
  }
}
