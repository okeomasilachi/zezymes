import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { AuditService } from "../security/audit.service";

const prisma = new PrismaClient();

export const ORDER_STATUS_TRANSITIONS: Record<string, string[]> = {
  PENDING_PAYMENT: ["PAID", "CANCELLED"],
  PAID: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "READY_FOR_DISPATCH", "CANCELLED"],
  READY_FOR_DISPATCH: ["SHIPPED", "OUT_FOR_DELIVERY", "CANCELLED"],
  SHIPPED: ["OUT_FOR_DELIVERY", "DELIVERED"],
  OUT_FOR_DELIVERY: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

@Injectable()
export class OrdersService {
  constructor(private readonly audit: AuditService) {}

  async createOrder(data: {
    userId?: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryMethod: string;
    shippingAddress: {
      fullName: string;
      phone: string;
      street: string;
      city: string;
      state: string;
      lga?: string;
      postalCode?: string;
    };
    items: Array<{
      productId: string;
      variantId?: string;
      quantity: number;
    }>;
    couponCode?: string;
    notes?: string;
  }) {
    if (!data.items || data.items.length === 0) {
      throw new BadRequestException("Order must contain at least one item.");
    }

    if (!data.shippingAddress?.street || !data.shippingAddress?.state) {
      throw new BadRequestException("Valid delivery address and state are required.");
    }

    // 1. Validate products, stock, and calculate server-authoritative prices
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
        throw new NotFoundException(`Product ${item.productId} not found`);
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
        throw new BadRequestException(
          `Insufficient stock for ${product.name}. Available: ${availableStock}.`,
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

    // 2. Validate Coupon
    let discountAmount = 0;
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: data.couponCode.toUpperCase() },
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

    // 3. Server-authoritative delivery fee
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
        userId: data.userId || null,
        guestEmail: data.customerEmail,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        status: "PENDING_PAYMENT",
        paymentStatus: "UNPAID",
        deliveryMethod: data.deliveryMethod || "STANDARD",
        shippingAddress: JSON.stringify(data.shippingAddress),
        subtotal,
        deliveryFee,
        discountAmount,
        totalAmount,
        notes: data.notes,
        items: { create: orderItemsData },
        events: {
          create: {
            status: "PENDING_PAYMENT",
            note: "Order created and awaiting payment.",
            actorId: data.userId || null,
          },
        },
      },
      include: {
        items: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });

    await this.audit.log({
      userId: data.userId || null,
      action: "ORDER_CREATED",
      entity: "Order",
      entityId: order.id,
      details: { orderNumber: order.orderNumber, totalAmount },
    });

    return order;
  }

  async trackOrder(orderNumber: string, identifier?: string) {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!order) {
      throw new NotFoundException(`Order with number ${orderNumber} not found.`);
    }

    if (identifier) {
      const cleanIdent = identifier.trim().toLowerCase();
      const matchesEmail = order.guestEmail?.toLowerCase() === cleanIdent;
      const matchesPhone = order.customerPhone.includes(cleanIdent);
      if (!matchesEmail && !matchesPhone) {
        throw new BadRequestException(
          "Verification failed: email or phone does not match this order.",
        );
      }
    }

    let parsedAddress = {};
    try {
      parsedAddress = JSON.parse(order.shippingAddress);
    } catch {
      parsedAddress = { raw: order.shippingAddress };
    }

    return {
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
    };
  }

  async getAllOrders(status?: string) {
    const where: Record<string, unknown> = {};
    if (status) where.status = status;

    return prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
        payments: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });
  }

  async updateOrderStatus(
    id: string,
    status: string,
    trackingNumber?: string,
    note?: string,
    actorId?: string,
  ) {
    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Order ${id} not found.`);
    }

    const allowedNext = ORDER_STATUS_TRANSITIONS[existing.status] || [];
    if (status !== existing.status && !allowedNext.includes(status)) {
      throw new BadRequestException(
        `Invalid status transition from ${existing.status} to ${status}. Allowed: ${allowedNext.join(", ") || "none"}.`,
      );
    }

    const updated = await prisma.order.update({
      where: { id },
      data: {
        status,
        ...(trackingNumber ? { trackingNumber } : {}),
        events: {
          create: {
            status,
            note: note || `Order status updated to ${status}.`,
            actorId: actorId || null,
          },
        },
      },
      include: {
        items: true,
        payments: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });

    await this.audit.log({
      userId: actorId || null,
      action: "ORDER_STATUS_UPDATED",
      entity: "Order",
      entityId: id,
      details: { from: existing.status, to: status, trackingNumber },
    });

    return updated;
  }
}
