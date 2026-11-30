import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireAuth } from "@/lib/security";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ itemId: string }> },
) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireAuth(req);
  if (error) return error;

  const { itemId } = await params;
  const body = await req.json();
  const quantity = Math.floor(Number(body.quantity ?? 0));

  const cart = await prisma.cart.findUnique({ where: { userId: user.id } });
  if (!cart) {
    return NextResponse.json({ error: "Cart not found." }, { status: 404 });
  }

  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cartId: cart.id },
  });
  if (!item) {
    return NextResponse.json({ error: "Cart item not found." }, { status: 404 });
  }

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: itemId } });
  } else {
    await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
    });
  }

  const updated = await prisma.cart.findUnique({
    where: { id: cart.id },
    include: {
      items: {
        include: { product: { include: { images: true } }, variant: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return NextResponse.json(updated);
}
