import { NextResponse } from "next/server";
import { enforceArcjet } from "@/lib/security";
import { initializePaystackPayment } from "@/lib/payments";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const body = await req.json();
  if (!body.orderId || !body.email) {
    return NextResponse.json(
      { error: "orderId and email are required." },
      { status: 400 },
    );
  }

  const result = await initializePaystackPayment({
    orderId: body.orderId,
    email: body.email,
    callbackUrl: body.callbackUrl,
  });

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json(result.data, { status: result.status });
}
