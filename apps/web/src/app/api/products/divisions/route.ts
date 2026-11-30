import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const divisions = await prisma.productDivision.findMany({
    orderBy: { order: "asc" },
    include: {
      categories: {
        include: { _count: { select: { products: true } } },
      },
    },
  });

  return NextResponse.json(divisions);
}
