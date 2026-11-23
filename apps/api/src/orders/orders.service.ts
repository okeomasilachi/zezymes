import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { prisma } from "@zenith/database";

@Injectable()
export class OrdersService {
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

    // 1. Calculate prices securely on server
    let subtotal = 0;
    const orderItemsData: any[] = [];

    for (const item of data.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { variants: true },
      });

      if (!product) {
        throw new NotFoundException(`Product ${item.productId} not found`);
      }

      let unitPrice = product.basePrice;
      let variantName: string | undefined = undefined;

      if (item.variantId) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (variant) {
          unitPrice = variant.price;
          variantName = variant.name;
        }
      }

      const itemTotal = unitPrice * item.quantity;
      subtotal += itemTotal;

      orderItemsData.push({
        productId: product.id,
        variantId: item.variantId || null,
        productName: product.name,
        variantName: variantName || null,
        unitPrice,
        quantity: item.quantity,
        totalPrice: itemTotal,
      });
    }

    // 2. Validate Coupon
    let discountAmount = 0;
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: data.couponCode.toUpperCase() },
      });

      if (coupon && coupon.isActive && (!coupon.expiresAt || coupon.expiresAt > new Date())) {
        if (subtotal >= coupon.minOrderValue) {
          if (coupon.discountType === "PERCENTAGE") {
            discountAmount = (subtotal * coupon.discountValue) / 100;
          } else {
            discountAmount = coupon.discountValue;
          }
          await prisma.coupon.update({
            where: { id: coupon.id },
            data: { usedCount: { increment: 1 } },
          });
        }
      }
    }

    // 3. Delivery Fee Calculation (Server-authoritative)
    const isAbuja = data.shippingAddress.state.toLowerCase().includes("abuja") || data.shippingAddress.state.toLowerCase().includes("fct");
    let deliveryFee = 3500; // Standard Nigerian courier
    if (isAbuja) {
      deliveryFee = subtotal >= 30000 ? 0 : 2000;
    } else if (data.deliveryMethod === "EXPRESS") {
      deliveryFee = 6500;
    } else if (subtotal >= 50000) {
      deliveryFee = 0; // Free delivery threshold
    }

    const totalAmount = Math.max(0, subtotal - discountAmount + deliveryFee);

    // 4. Generate unique order number (e.g. ZE-2024-XXXX)
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ZE-${Date.now().toString().slice(-4)}${randomSuffix}`;

    return prisma.order.create({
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
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: true,
      },
    });
  }

  async trackOrder(orderNumber: string, identifier?: string) {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: true,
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
        throw new BadRequestException("Verification failed: email or phone does not match this order.");
      }
    }

    let parsedAddress = {};
    try {
      parsedAddress = JSON.parse(order.shippingAddress);
    } catch {
      parsedAddress = { raw: order.shippingAddress };
    }

    return {
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      totalAmount: order.totalAmount,
      deliveryMethod: order.deliveryMethod,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
      items: order.items,
      shippingAddress: parsedAddress,
    };
  }

  async getAllOrders(status?: string) {
    const where: any = {};
    if (status) where.status = status;

    return prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
        payments: true,
      },
    });
  }

  async updateOrderStatus(id: string, status: string, trackingNumber?: string) {
    return prisma.order.update({
      where: { id },
      data: {
        status,
        ...(trackingNumber ? { trackingNumber } : {}),
      },
    });
  }
}
