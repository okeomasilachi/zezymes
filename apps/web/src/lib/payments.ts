import { prisma } from "@zenith/database";
import crypto from "crypto";
import { logAudit } from "./security";

function getPaystackKey() {
  return process.env.PAYSTACK_SECRET_KEY || "sk_test_mock_paystack_key_zenith";
}

function isMockMode() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  return !key || key.startsWith("sk_test_mock");
}

export async function initializePaystackPayment(data: {
  orderId: string;
  email: string;
  callbackUrl?: string;
}) {
  const order = await prisma.order.findUnique({ where: { id: data.orderId } });
  if (!order) {
    return { error: `Order ${data.orderId} not found.`, status: 404 as const };
  }
  if (order.paymentStatus === "PAID") {
    return { error: "Order has already been paid.", status: 400 as const };
  }

  const reference = `T_${order.orderNumber}_${Date.now()}`;
  const amountInKobo = Math.round(order.totalAmount * 100);

  await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: "PAYSTACK",
      reference,
      amount: order.totalAmount,
      currency: "NGN",
      status: "PENDING",
    },
  });

  if (isMockMode()) {
    return {
      data: {
        authorizationUrl: `/checkout/paystack-test?reference=${encodeURIComponent(reference)}&amount=${order.totalAmount}&orderId=${encodeURIComponent(order.id)}&orderNumber=${encodeURIComponent(order.orderNumber)}`,
        accessCode: `ACC_${Date.now()}`,
        reference,
        orderNumber: order.orderNumber,
        mode: "mock",
      },
      status: 200 as const,
    };
  }

  try {
    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.APP_URL ||
      "http://localhost:3000";

    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getPaystackKey()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: data.email,
        amount: amountInKobo,
        reference,
        callback_url:
          data.callbackUrl ||
          `${appUrl}/checkout/success?ref=${encodeURIComponent(reference)}&order=${encodeURIComponent(order.orderNumber)}`,
        metadata: { orderId: order.id, orderNumber: order.orderNumber },
      }),
    });

    const resData = await response.json();
    if (!resData.status) {
      return {
        error: resData.message || "Failed to initialize Paystack transaction.",
        status: 400 as const,
      };
    }

    return {
      data: {
        authorizationUrl: resData.data.authorization_url,
        accessCode: resData.data.access_code,
        reference,
        orderNumber: order.orderNumber,
        mode: "live",
      },
      status: 200 as const,
    };
  } catch {
    return {
      data: {
        authorizationUrl: `/checkout/paystack-test?reference=${encodeURIComponent(reference)}&amount=${order.totalAmount}&orderId=${encodeURIComponent(order.id)}&orderNumber=${encodeURIComponent(order.orderNumber)}`,
        accessCode: `ACC_${Date.now()}`,
        reference,
        orderNumber: order.orderNumber,
        mode: "mock_fallback",
      },
      status: 200 as const,
    };
  }
}

export async function verifyPaystackPayment(reference: string, ipAddress?: string | null) {
  const payment = await prisma.payment.findUnique({
    where: { reference },
    include: { order: { include: { items: true } } },
  });

  if (!payment) {
    return {
      error: `Payment with reference ${reference} not found.`,
      status: 404 as const,
    };
  }

  if (payment.status === "SUCCESS") {
    return { data: { status: "SUCCESS", order: payment.order }, status: 200 as const };
  }

  let isSuccess = isMockMode();
  let rawData: string | null = null;

  if (!isMockMode()) {
    try {
      const response = await fetch(
        `https://api.paystack.co/transaction/verify/${reference}`,
        { headers: { Authorization: `Bearer ${getPaystackKey()}` } },
      );
      const resData = await response.json();
      rawData = JSON.stringify(resData);
      isSuccess = Boolean(resData.status && resData.data?.status === "success");
    } catch {
      isSuccess = false;
    }
  }

  if (isSuccess) {
    await prisma.$transaction(async (tx) => {
      await tx.payment.update({
        where: { id: payment.id },
        data: { status: "SUCCESS", paidAt: new Date(), rawData },
      });

      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          paymentStatus: "PAID",
          status: "PAID",
          events: {
            create: {
              status: "PAID",
              note: `Payment verified via Paystack (ref: ${reference}).`,
              actorId: payment.order.userId,
            },
          },
        },
      });

      for (const item of payment.order.items) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stockQuantity: { decrement: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stockQuantity: { decrement: item.quantity } },
          });
        }
      }

      if (payment.order.userId) {
        const cart = await tx.cart.findUnique({
          where: { userId: payment.order.userId },
        });
        if (cart) {
          await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
        }
      }
    });

    await logAudit({
      userId: payment.order.userId,
      action: "PAYMENT_VERIFIED",
      entity: "Payment",
      entityId: payment.id,
      details: { reference, orderId: payment.orderId, amount: payment.amount },
      ipAddress: ipAddress || null,
    });

    const updatedOrder = await prisma.order.findUnique({
      where: { id: payment.orderId },
      include: {
        items: true,
        payments: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });

    return { data: { status: "SUCCESS", order: updatedOrder }, status: 200 as const };
  }

  await prisma.payment.update({
    where: { id: payment.id },
    data: { status: "FAILED", rawData },
  });

  return { data: { status: "FAILED", order: payment.order }, status: 400 as const };
}

export function verifyPaystackSignature(rawBody: string, signature: string | null): boolean {
  if (!signature) return false;
  const hash = crypto
    .createHmac("sha512", getPaystackKey())
    .update(rawBody)
    .digest("hex");
  return hash === signature;
}
