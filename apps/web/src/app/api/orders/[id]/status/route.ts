import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import {
  enforceArcjet,
  requireRole,
  logAudit,
  getClientIp,
  ORDER_STATUS_TRANSITIONS,
} from "@/lib/security";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user: actor, error } = await requireRole(req, ["STAFF", "ADMIN"]);
  if (error) return error;

  const { id } = await params;
  const body = await req.json();
  const { status, trackingNumber, note } = body;

  const existing = await prisma.order.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: `Order ${id} not found.` }, { status: 404 });
  }

  const allowedNext = ORDER_STATUS_TRANSITIONS[existing.status] || [];
  if (status !== existing.status && !allowedNext.includes(status)) {
    return NextResponse.json(
      {
        error: `Invalid status transition from ${existing.status} to ${status}. Allowed: ${allowedNext.join(", ") || "none"}.`,
      },
      { status: 400 },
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
          actorId: actor.id,
        },
      },
    },
    include: {
      items: true,
      payments: true,
      events: { orderBy: { createdAt: "asc" } },
    },
  });

  await logAudit({
    userId: actor.id,
    action: "ORDER_STATUS_UPDATED",
    entity: "Order",
    entityId: id,
    details: { from: existing.status, to: status, trackingNumber },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(updated);
}
