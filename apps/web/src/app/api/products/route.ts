import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") || undefined;
  const division = searchParams.get("division") || undefined;
  const search = searchParams.get("search") || undefined;
  const sort = searchParams.get("sort") || undefined;
  const featuredParam = searchParams.get("featured");

  const where: any = { isAvailable: true };
  if (category) where.category = { slug: category };
  if (division) where.division = { slug: division };
  if (featuredParam === "true") where.isFeatured = true;
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { shortDescription: { contains: search, mode: "insensitive" } },
      { sku: { contains: search, mode: "insensitive" } },
    ];
  }

  let orderBy: any = { createdAt: "desc" };
  if (sort === "price-low") orderBy = { basePrice: "asc" };
  if (sort === "price-high") orderBy = { basePrice: "desc" };
  if (sort === "rating") orderBy = { rating: "desc" };

  const products = await prisma.product.findMany({
    where,
    orderBy,
    include: {
      category: true,
      division: true,
      variants: true,
      images: { orderBy: { order: "asc" } },
    },
  });

  return NextResponse.json(products);
}
