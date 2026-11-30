import { NextResponse } from "next/server";
import { enforceArcjet, getClientIp } from "@/lib/security";
import { verifyPaystackPayment } from "@/lib/payments";

export async function POST(req: Request) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const body = await req.json();
  if (!body.reference) {
    return NextResponse.json({ error: "reference is required." }, { status: 400 });
  }

  const result = await verifyPaystackPayment(body.reference, getClientIp(req));
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json(result.data, { status: result.status });
}
