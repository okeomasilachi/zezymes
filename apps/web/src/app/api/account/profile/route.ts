import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth, logAudit, getClientIp } from "@/lib/security";

export async function PATCH(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const body = await req.json();

  if (body.name !== undefined || body.image !== undefined) {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(body.name !== undefined ? { name: body.name } : {}),
        ...(body.image !== undefined ? { image: body.image } : {}),
      },
    });
  }

  await prisma.customerProfile.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      phone: body.phone || null,
      company: body.company || null,
    },
    update: {
      ...(body.phone !== undefined ? { phone: body.phone } : {}),
      ...(body.company !== undefined ? { company: body.company } : {}),
    },
  });

  await logAudit({
    userId: user.id,
    action: "PROFILE_UPDATED",
    entity: "User",
    entityId: user.id,
    ipAddress: getClientIp(req),
  });

  const updated = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      profile: { include: { addresses: { orderBy: { isDefault: "desc" } } } },
      _count: { select: { orders: true, reviews: true } },
    },
  });

  return NextResponse.json(updated);
}
