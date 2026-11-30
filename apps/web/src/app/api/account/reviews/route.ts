import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth } from "@/lib/security";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const body = await req.json();
  const rating = Math.min(5, Math.max(1, Math.round(Number(body.rating || 5))));
  if (!body.productId || !body.comment?.trim()) {
    return NextResponse.json(
      { error: "productId and review comment are required." },
      { status: 400 },
    );
  }

  const review = await prisma.productReview.create({
    data: {
      productId: body.productId,
      userId: user.id,
      authorName: user.name,
      rating,
      title: body.title || null,
      comment: body.comment.trim(),
    },
  });

  const agg = await prisma.productReview.aggregate({
    where: { productId: body.productId, isApproved: true },
    _avg: { rating: true },
    _count: { rating: true },
  });

  await prisma.product.update({
    where: { id: body.productId },
    data: {
      rating: Number((agg._avg.rating || 5).toFixed(1)),
      reviewCount: agg._count.rating,
    },
  });

  return NextResponse.json(review, { status: 201 });
}
