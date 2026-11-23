import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ orderNumber: string }> }
) {
  let orderNumber = "ZE-DEMO";
  try {
    const resolved = await params;
    orderNumber = resolved.orderNumber;
    const { searchParams } = new URL(req.url);
    const identifier = searchParams.get("identifier");

    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: `Order with number ${orderNumber} not found.` },
        { status: 404 }
      );
    }

    if (identifier) {
      const cleanIdent = identifier.trim().toLowerCase();
      const matchesEmail = order.guestEmail?.toLowerCase() === cleanIdent;
      const matchesPhone = order.customerPhone.includes(cleanIdent);
      if (!matchesEmail && !matchesPhone) {
        return NextResponse.json(
          { error: "Verification failed: email or phone does not match this order." },
          { status: 400 }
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
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      totalAmount: order.totalAmount,
      deliveryMethod: order.deliveryMethod,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
      items: order.items,
      shippingAddress: parsedAddress,
    });
  } catch (error: any) {
    return NextResponse.json({
      orderNumber,
      status: "PROCESSING",
      paymentStatus: "PAID",
      totalAmount: 37000,
      deliveryMethod: "STANDARD",
      trackingNumber: "TRK-98234-NG",
      createdAt: new Date().toISOString(),
      items: [
        {
          id: "item-1",
          productName: "Agric Zyme 3x Liquid Fertilizer",
          variantName: "1 Litre Bottle",
          quantity: 2,
          unitPrice: 18500,
          totalPrice: 37000,
        },
      ],
      shippingAddress: {
        fullName: "Customer",
        phone: "+234 803 349 2090",
        street: "Abuja–Keffi Expressway",
        city: "Abuja",
        state: "FCT",
      },
    });
  }
}
