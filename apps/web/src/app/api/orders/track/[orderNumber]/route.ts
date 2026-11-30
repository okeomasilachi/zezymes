import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet } from "@/lib/security";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ orderNumber: string }> },
) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { orderNumber } = await params;
  const { searchParams } = new URL(req.url);
  const identifier = searchParams.get("identifier") || undefined;

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: {
      items: true,
      events: { orderBy: { createdAt: "asc" } },
    },
  });

  if (!order) {
    return NextResponse.json(
      { error: `Order with number ${orderNumber} not found.` },
      { status: 404 },
    );
  }

  if (identifier) {
    const cleanIdent = identifier.trim().toLowerCase();
    const matchesEmail = order.guestEmail?.toLowerCase() === cleanIdent;
    const matchesPhone = order.customerPhone.includes(cleanIdent);
    if (!matchesEmail && !matchesPhone) {
      return NextResponse.json(
        { error: "Verification failed: email or phone does not match this order." },
        { status: 400 },
      );
    }
  }

  let parsedAddress = {};
  try {
    parsedAddress = JSON.parse(order.shippingAddress);
  } catch {
    parsedAddress = { raw: order.shippingAddress };
  }

  return NextResponse.json({
    id: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    paymentStatus: order.paymentStatus,
    totalAmount: order.totalAmount,
    deliveryMethod: order.deliveryMethod,
    trackingNumber: order.trackingNumber,
    createdAt: order.createdAt,
    items: order.items,
    events: order.events,
    shippingAddress: parsedAddress,
  });
}
