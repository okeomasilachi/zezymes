import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const data = await req.json();
  if (!data.name || !data.email || !data.phone || !data.productsInterest) {
    return NextResponse.json(
      { error: "Name, email, phone, and productsInterest are required." },
      { status: 400 },
    );
  }

  const quote = await prisma.quoteRequest.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      organization: data.organization || null,
      productsInterest: data.productsInterest,
      estimatedVolume: data.estimatedVolume || "Standard",
      notes: data.notes || null,
    },
  });

  return NextResponse.json({ success: true, quote }, { status: 201 });
}
