import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import {
  enforceArcjet,
  getSessionUser,
  requireRole,
  logAudit,
  getClientIp,
} from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { error } = await requireRole(req, ["STAFF", "ADMIN"]);
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || undefined;

  const orders = await prisma.order.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    include: {
      items: true,
      payments: true,
      events: { orderBy: { createdAt: "asc" } },
    },
  });

  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  try {
    const user = await getSessionUser(req);
    const data = await req.json();

    if (!data.items || data.items.length === 0) {
      return NextResponse.json(
        { error: "Order must contain at least one item." },
        { status: 400 },
      );
    }

    if (!data.shippingAddress?.street || !data.shippingAddress?.state) {
      return NextResponse.json(
        { error: "Valid delivery address and state are required." },
        { status: 400 },
      );
    }

    let subtotal = 0;
    const orderItemsData: Array<{
      productId: string;
      variantId: string | null;
      productName: string;
      variantName: string | null;
      unitPrice: number;
      quantity: number;
      totalPrice: number;
    }> = [];

    for (const item of data.items) {
      const qty = Math.max(1, Math.floor(Number(item.quantity || 1)));
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { variants: true },
      });

      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.productId} not found.` },
          { status: 404 },
        );
      }

      let unitPrice = product.basePrice;
      let variantName: string | null = null;
      let availableStock = product.stockQuantity;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (variant) {
          unitPrice = variant.price;
          variantName = variant.name;
          availableStock = variant.stockQuantity;
        }
      }

      if (availableStock < qty) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}. Available: ${availableStock}.` },
          { status: 400 },
        );
      }

      const itemTotal = unitPrice * qty;
      subtotal += itemTotal;

      orderItemsData.push({
        productId: product.id,
        variantId: item.variantId || null,
        productName: product.name,
        variantName,
        unitPrice,
        quantity: qty,
        totalPrice: itemTotal,
      });
    }

    let discountAmount = 0;
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: String(data.couponCode).toUpperCase() },
      });

      if (
        coupon &&
        coupon.isActive &&
        coupon.usedCount < coupon.maxUses &&
        (!coupon.expiresAt || coupon.expiresAt > new Date()) &&
        subtotal >= coupon.minOrderValue
      ) {
        discountAmount =
          coupon.discountType === "PERCENTAGE"
            ? (subtotal * coupon.discountValue) / 100
            : coupon.discountValue;

        await prisma.coupon.update({
          where: { id: coupon.id },
          data: { usedCount: { increment: 1 } },
        });
      }
    }

    const isAbuja =
      data.shippingAddress.state.toLowerCase().includes("abuja") ||
      data.shippingAddress.state.toLowerCase().includes("fct");
    let deliveryFee = 3500;
    if (data.deliveryMethod === "PICKUP") {
      deliveryFee = 0;
    } else if (isAbuja) {
      deliveryFee = subtotal >= 30000 ? 0 : 2000;
    } else if (data.deliveryMethod === "EXPRESS") {
      deliveryFee = 6500;
    } else if (subtotal >= 50000) {
      deliveryFee = 0;
    }

    const totalAmount = Math.max(0, subtotal - discountAmount + deliveryFee);
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ZE-${Date.now().toString().slice(-4)}${randomSuffix}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user?.id || null,
        guestEmail: data.customerEmail || user?.email || null,
        customerName: data.customerName || user?.name || "Valued Customer",
        customerPhone: data.customerPhone || "",
        status: "PENDING_PAYMENT",
        paymentStatus: "UNPAID",
        deliveryMethod: data.deliveryMethod || "STANDARD",
        shippingAddress: JSON.stringify(data.shippingAddress),
        subtotal,
        deliveryFee,
        discountAmount,
        totalAmount,
        notes: data.notes || null,
        items: { create: orderItemsData },
        events: {
          create: {
            status: "PENDING_PAYMENT",
            note: "Order created and awaiting payment.",
            actorId: user?.id || null,
          },
        },
      },
      include: {
        items: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });

    await logAudit({
      userId: user?.id || null,
      action: "ORDER_CREATED",
      entity: "Order",
      entityId: order.id,
      details: { orderNumber: order.orderNumber, totalAmount },
      ipAddress: getClientIp(req),
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create order." },
      { status: 500 },
    );
  }
}
