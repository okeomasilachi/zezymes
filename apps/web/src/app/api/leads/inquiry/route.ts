import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";

export async function POST(req: Request) {
  try {
    const data = await req.json();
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
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to submit inquiry" }, { status: 500 });
  }
}
