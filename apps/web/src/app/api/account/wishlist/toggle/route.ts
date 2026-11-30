import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const body = await req.json();
  const productId = body.productId;
  if (!productId) {
    return NextResponse.json({ error: "productId is required." }, { status: 400 });
  }

  const wishlist = await prisma.wishlist.upsert({
    where: { userId: user.id },
    create: { userId: user.id },
    update: {},
  });

  const existing = await prisma.wishlistItem.findUnique({
    where: {
      wishlistId_productId: { wishlistId: wishlist.id, productId },
    },
  });

  let added = false;
  if (existing) {
    await prisma.wishlistItem.delete({ where: { id: existing.id } });
  } else {
    await prisma.wishlistItem.create({
      data: { wishlistId: wishlist.id, productId },
    });
    added = true;
  }

  const updated = await prisma.wishlist.findUnique({
    where: { id: wishlist.id },
    include: {
      items: {
        include: { product: { include: { images: true, variants: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return NextResponse.json({ added, wishlist: updated });
}
