import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const fullUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      profile: { include: { addresses: { orderBy: { isDefault: "desc" } } } },
      _count: { select: { orders: true, reviews: true } },
    },
  });

  if (!fullUser) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json(fullUser);
}
