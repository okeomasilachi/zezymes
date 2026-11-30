import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: {
      items: true,
      payments: true,
      events: { orderBy: { createdAt: "asc" } },
    },
  });

  return NextResponse.json(orders);
}
