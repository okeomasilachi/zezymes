import { NextResponse } from "next/server";
import { enforceArcjet, getClientIp } from "@/lib/security";
import { verifyPaystackPayment } from "@/lib/payments";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ reference: string }> },
) {
  const blocked = await enforceArcjet(req, "strict");
  if (blocked) return blocked;

  const { reference } = await params;
  const result = await verifyPaystackPayment(reference, getClientIp(req));
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json(result.data, { status: result.status });
}
