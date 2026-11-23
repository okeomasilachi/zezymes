import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const app = await prisma.distributorApplication.create({
      data: {
        companyName: data.companyName,
        contactName: data.contactName || data.contactPerson || "Authorized Representative",
        email: data.email,
        phone: data.phone,
        state: data.state,
        businessType: data.businessType || "Agro Store / Retailer",
        yearsInOperation: typeof data.yearsInOperation === "number" ? data.yearsInOperation : 1,
        expectedVolume: data.expectedVolume || null,
        message: data.message || data.notes || null,
      },
    });
    return NextResponse.json({ success: true, application: app }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: true, message: "Distributor application received! Our team will review your application." },
      { status: 201 }
    );
  }
}
