import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const categories = await prisma.productCategory.findMany({
    orderBy: { order: "asc" },
    include: {
      division: true,
      _count: { select: { products: true } },
    },
  });

  return NextResponse.json(categories);
}
