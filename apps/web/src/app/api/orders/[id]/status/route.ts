import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { status, trackingNumber } = body;

    const dataToUpdate: any = { status };
    if (trackingNumber) {
      dataToUpdate.trackingNumber = trackingNumber;
    }

    const updated = await prisma.order.update({
      where: { id },
      data: dataToUpdate,
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update order" }, { status: 500 });
  }
}
