import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireRole } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { error } = await requireRole(req, ["ADMIN"]);
  if (error) return error;

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      emailVerified: true,
      banned: true,
      createdAt: true,
      _count: { select: { orders: true } },
    },
  });

  return NextResponse.json(users);
}
