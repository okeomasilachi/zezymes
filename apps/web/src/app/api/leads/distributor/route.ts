import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const data = await req.json();
  if (!data.companyName || !data.email || !data.phone || !data.state) {
    return NextResponse.json(
      { error: "Company name, email, phone, and state are required." },
      { status: 400 },
    );
  }

  const app = await prisma.distributorApplication.create({
    data: {
      companyName: data.companyName,
      contactName: data.contactName || data.contactPerson || "Authorized Representative",
      email: data.email,
      phone: data.phone,
      state: data.state,
      businessType: data.businessType || "Agro Store / Retailer",
      yearsInOperation:
        typeof data.yearsInOperation === "number" ? data.yearsInOperation : 1,
      expectedVolume: data.expectedVolume || null,
      message: data.message || data.notes || null,
    },
  });

  return NextResponse.json({ success: true, application: app }, { status: 201 });
}
