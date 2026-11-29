import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import * as crypto from "crypto";
import { AuditService } from "../security/audit.service";

const prisma = new PrismaClient();

@Injectable()
export class PaymentsService {
  private readonly paystackSecretKey =
    process.env.PAYSTACK_SECRET_KEY || "sk_test_mock_paystack_key_zenith";

  constructor(private readonly audit: AuditService) {}

  async initializePayment(data: {
    orderId: string;
    email: string;
    callbackUrl?: string;
  }) {
    const order = await prisma.order.findUnique({
      where: { id: data.orderId },
    });

    if (!order) {
      throw new NotFoundException(`Order ${data.orderId} not found`);
    }

    if (order.paymentStatus === "PAID") {
      throw new BadRequestException("Order has already been paid.");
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

    const isMock =
      !process.env.PAYSTACK_SECRET_KEY ||
      process.env.PAYSTACK_SECRET_KEY.startsWith("sk_test_mock");

    if (isMock) {
      return {
        authorizationUrl: `/checkout/paystack-test?reference=${reference}&amount=${order.totalAmount}&orderId=${order.id}`,
        accessCode: `ACC_${Date.now()}`,
        reference,
        mode: "mock",
      };
    }

    try {
      const response = await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.paystackSecretKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          amount: amountInKobo,
          reference,
          callback_url:
            data.callbackUrl ||
            `${process.env.APP_URL || "http://localhost:3000"}/checkout/success?ref=${reference}`,
          metadata: {
            orderId: order.id,
            orderNumber: order.orderNumber,
          },
        }),
      });

      const resData = await response.json();
      if (!resData.status) {
        throw new BadRequestException(
          resData.message || "Failed to initialize Paystack transaction",
        );
      }

      return {
        authorizationUrl: resData.data.authorization_url,
        accessCode: resData.data.access_code,
        reference,
        mode: "live",
      };
    } catch {
      return {
        authorizationUrl: `/checkout/paystack-test?reference=${reference}&amount=${order.totalAmount}&orderId=${order.id}`,
        accessCode: `ACC_${Date.now()}`,
        reference,
        mode: "mock_fallback",
      };
    }
  }

  async verifyPayment(reference: string) {
    const payment = await prisma.payment.findUnique({
      where: { reference },
      include: {
        order: { include: { items: true } },
      },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with reference ${reference} not found.`);
    }

    if (payment.status === "SUCCESS") {
      return { status: "SUCCESS", order: payment.order };
    }

    const isMock =
      !process.env.PAYSTACK_SECRET_KEY ||
      process.env.PAYSTACK_SECRET_KEY.startsWith("sk_test_mock");
    let isSuccess = isMock;
    let rawData: string | null = null;

    if (!isMock) {
      try {
        const response = await fetch(
          `https://api.paystack.co/transaction/verify/${reference}`,
          {
            headers: { Authorization: `Bearer ${this.paystackSecretKey}` },
          },
        );
        const resData = await response.json();
        rawData = JSON.stringify(resData);
        isSuccess = resData.status && resData.data?.status === "success";
      } catch {
        isSuccess = false;
      }
    }

    if (isSuccess) {
      await prisma.$transaction(async (tx) => {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: "SUCCESS",
            paidAt: new Date(),
            rawData,
          },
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

        // Decrement stock atomically for every item in the order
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

        // Clear user's cart if logged in
        if (payment.order.userId) {
          const cart = await tx.cart.findUnique({
            where: { userId: payment.order.userId },
          });
          if (cart) {
            await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
          }
        }
      });

      await this.audit.log({
        userId: payment.order.userId,
        action: "PAYMENT_VERIFIED",
        entity: "Payment",
        entityId: payment.id,
        details: { reference, orderId: payment.orderId, amount: payment.amount },
      });

      const updatedOrder = await prisma.order.findUnique({
        where: { id: payment.orderId },
        include: {
          items: true,
          payments: true,
          events: { orderBy: { createdAt: "asc" } },
        },
      });

      return { status: "SUCCESS", order: updatedOrder };
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: { status: "FAILED", rawData },
    });

    return { status: "FAILED", order: payment.order };
  }

  async handleWebhook(rawBody: string, signature: string) {
    if (!signature) {
      throw new BadRequestException("Missing Paystack signature header.");
    }

    const hash = crypto
      .createHmac("sha512", this.paystackSecretKey)
      .update(rawBody)
      .digest("hex");

    if (hash !== signature) {
      throw new BadRequestException("Invalid Paystack webhook signature.");
    }

    const event = JSON.parse(rawBody);
    if (event.event === "charge.success" && event.data?.reference) {
      await this.verifyPayment(event.data.reference);
    }

    return { received: true };
  }
}
