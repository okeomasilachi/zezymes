import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      division: true,
      variants: true,
      images: { orderBy: { order: "asc" } },
      reviews: { where: { isApproved: true }, orderBy: { createdAt: "desc" } },
    },
  });

  if (!product) {
    return NextResponse.json(
      { error: `Product with slug ${slug} not found.` },
      { status: 404 },
    );
  }

  const related = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      isAvailable: true,
    },
    take: 4,
    include: { images: true, category: true },
  });

  return NextResponse.json({ product, related });
}
