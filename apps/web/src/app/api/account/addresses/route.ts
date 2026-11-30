import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const profile = await prisma.customerProfile.upsert({
    where: { userId: user.id },
    create: { userId: user.id },
    update: {},
    include: { addresses: { orderBy: { isDefault: "desc" } } },
  });

  return NextResponse.json(profile.addresses);
}

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const body = await req.json();
  if (!body.fullName || !body.phone || !body.street || !body.city || !body.state) {
    return NextResponse.json(
      { error: "fullName, phone, street, city, and state are required." },
      { status: 400 },
    );
  }

  const profile = await prisma.customerProfile.upsert({
    where: { userId: user.id },
    create: { userId: user.id },
    update: {},
  });

  if (body.isDefault) {
    await prisma.address.updateMany({
      where: { profileId: profile.id },
      data: { isDefault: false },
    });
  }

  const address = await prisma.address.create({
    data: {
      profileId: profile.id,
      type: body.type || "SHIPPING",
      fullName: body.fullName,
      phone: body.phone,
      street: body.street,
      city: body.city,
      state: body.state,
      lga: body.lga || null,
      postalCode: body.postalCode || null,
      isDefault: Boolean(body.isDefault),
    },
  });

  return NextResponse.json(address, { status: 201 });
}
