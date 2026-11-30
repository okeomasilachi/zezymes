import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const data = await req.json();
  if (!data.name || !data.email || !data.message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  const inquiry = await prisma.contactEnquiry.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone || "Not provided",
      subject: data.subject || "General Consultation Inquiry",
      division: data.division || "General",
      message: data.message,
    },
  });

  return NextResponse.json({ success: true, inquiry }, { status: 201 });
}
