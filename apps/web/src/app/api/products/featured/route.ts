import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const products = await prisma.product.findMany({
    where: { isAvailable: true, isFeatured: true },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      division: true,
      variants: true,
      images: { orderBy: { order: "asc" } },
    },
  });

  return NextResponse.json(products);
}
