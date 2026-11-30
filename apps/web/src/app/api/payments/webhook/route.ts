import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/security";
import { verifyPaystackPayment, verifyPaystackSignature } from "@/lib/payments";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  if (!verifyPaystackSignature(rawBody, signature)) {
    return NextResponse.json(
      { error: "Invalid Paystack webhook signature." },
      { status: 400 },
    );
  }

  const event = JSON.parse(rawBody);
  if (event.event === "charge.success" && event.data?.reference) {
    await verifyPaystackPayment(event.data.reference, getClientIp(req));
  }

  return NextResponse.json({ received: true });
}
